// Mezcla voz, música, ambiente y efectos, baja la música bajo la voz y comprueba el resultado. Node 22+ y ffmpeg.
//   node mezclar.mjs final.wav --dura 15 --voz voz.wav --musica tema.mp3 [--ambiente sala.wav] [--efectos sfx.wav]
//        [--lufs=-14] [--pico=-1.5] [--video corto.mp4]   con --video deja además corto-con-audio.mp4
// Sale con error si la sonoridad, el pico, la duración o la distancia entre voz y fondo quedan fuera.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

// Nivel de cada pista antes de sumar, en LUFS. Punto de partida por oído, no una norma: ajusta aquí si la pieza lo pide.
const NIVEL = { voz: -16, musica: -27, ambiente: -38, efectos: -22 };
const SEPARA = 15;   // LU mínimos entre voz y fondo mientras alguien habla; 20 es lo que pide WCAG 1.4.7 (AAA)

const { values: o, positionals: [salida] } = parseArgs({ allowPositionals: true, options: Object.fromEntries(
  ['dura', 'voz', 'musica', 'ambiente', 'efectos', 'lufs', 'pico', 'video'].map(k => [k, { type: 'string' }])) });
const pistas = Object.keys(NIVEL).filter(k => o[k]), dura = Number(o.dura), lufs = Number(o.lufs ?? -14), pico = Number(o.pico ?? -1.5);
if (!salida || !pistas.length || !(dura > 0)) { console.error('uso: node mezclar.mjs final.wav --dura 15 [--voz v.wav] [--musica m.mp3] [--ambiente a.wav] [--efectos e.wav]'); process.exit(1); }

const ff = (...a) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-nostdin', '-y', ...a], { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 600000 });
  if (r.error || r.status) { console.error(`ffmpeg: ${r.error?.message ?? r.stderr.slice(-600)}`); process.exit(1); }
  return r.stderr;
};
const mide = (entradas, filtro) => {
  const s = ff(...entradas, '-filter_complex', `${filtro}ebur128=peak=true[x]`, '-map', '[x]', '-f', 'null', '-').split('Summary:').at(-1);
  const n = re => Number(s.match(re)[1].replace('-inf', '-Infinity'));
  return { i: n(/I:\s+(-?[\d.]+|-inf)/), tp: n(/Peak:\s+(-?[\d.]+|-inf)/) };
};
const dir = mkdtempSync(join(tmpdir(), 'mezcla-')), en = n => join(dir, n);
process.on('exit', () => rmSync(dir, { recursive: true, force: true }));

const PCM = ['-c:a', 'pcm_s24le'];
// Cada pista se lleva a su nivel y a la duración del video; el medio segundo extra evita que el compresor corte la cola.
for (const k of pistas) {
  const { i } = mide(['-i', o[k]], '[0]');
  if (!Number.isFinite(i) || i <= -70) { console.error(`${k}: la pista está en silencio`); process.exit(1); }
  const voz = k === 'voz' ? 'highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=10:release=120,' : '';
  ff('-i', o[k], '-filter_complex', `anullsrc=r=48000:cl=stereo:d=${dura + 0.5}[b];[0]volume=${NIVEL[k] - i}dB,${voz}aformat=sample_rates=48000:channel_layouts=stereo[p];[b][p]amix=inputs=2:normalize=0:duration=first[s]`, '-map', '[s]', ...PCM, en(`${k}.wav`));
}
const fondo = pistas.filter(k => k !== 'voz'), suma = n => `amix=inputs=${n}:normalize=0:duration=first`;
if (fondo.length) {
  // Solo la música cede ante la voz: si el ambiente también baja, se oye "respirar" el lugar.
  const agacha = o.voz && o.musica;
  ff(...fondo.flatMap(k => ['-i', en(`${k}.wav`)]), ...(agacha ? ['-i', en('voz.wav')] : []), '-filter_complex',
    (agacha ? `[${fondo.indexOf('musica')}][${fondo.length}]sidechaincompress=threshold=0.015:ratio=6:attack=25:release=450[m];` : '')
    + fondo.map((k, i) => k === 'musica' && agacha ? '[m]' : `[${i}]`).join('') + `${suma(fondo.length)},afade=t=out:st=${dura - 0.15}:d=0.15[s]`, '-map', '[s]', '-t', `${dura}`, ...PCM, en('fondo.wav'));
}
const partes = [o.voz && 'voz.wav', fondo.length && 'fondo.wav'].filter(Boolean);
ff(...partes.flatMap(p => ['-i', en(p)]), '-filter_complex', `${partes.map((_, i) => `[${i}]`).join('')}${suma(partes.length)}[s]`, '-map', '[s]', '-t', `${dura}`, ...PCM, en('suma.wav'));

// Ganancia fija y limitador a 192 kHz (caza los picos entre muestras); loudnorm cambia la dinámica y se desvía del objetivo.
const { i: antes } = mide(['-i', en('suma.wav')], '[0]');
ff('-i', en('suma.wav'), '-af', `volume=${lufs - antes}dB,aresample=192000,alimiter=limit=${10 ** (pico / 20)}:level=false,aresample=48000`, ...PCM, salida);

const fin = mide(['-i', salida], '[0]'), fallos = [];
const largo = Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', salida], { encoding: 'utf8' }).stdout);
console.log(`sonoridad ${fin.i} LUFS   pico ${fin.tp} dBTP   duración ${largo.toFixed(2)} s`);
if (Math.abs(fin.i - lufs) > 1) fallos.push(`la sonoridad debía quedar en ${lufs} ±1`);
if (fin.tp > pico + 0.5) fallos.push(`el pico pasa de ${pico}`);
if (Math.abs(largo - dura) > 0.05) fallos.push(`debía durar ${dura} s`);
if (o.voz && fondo.length) {
  // El fondo se mide solo mientras suena la voz: la puerta lo abre con ella.
  const bajo = mide(['-i', en('fondo.wav'), '-i', en('voz.wav')], '[0][1]sidechaingate=threshold=0.02:range=0:ratio=9000:attack=5:release=60,');
  const hay = mide(['-i', en('voz.wav')], '[0]').i - bajo.i;
  console.log(`la voz queda ${hay.toFixed(1)} LU sobre el fondo${hay < 20 ? ' (20 es lo más accesible)' : ''}`);
  if (hay < SEPARA) fallos.push(`la voz necesita al menos ${SEPARA} LU sobre el fondo: baja música, ambiente o efectos`);
}
if (o.video && !fallos.length) {
  const con = o.video.replace(/\.\w+$/, '') + '-con-audio.mp4';
  ff('-i', o.video, '-i', salida, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', con);
  console.log(con);
}
if (fallos.length) { console.error(fallos.map(f => 'FALLA  ' + f).join('\n')); process.exitCode = 1; }
