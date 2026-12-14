// node analizar.mjs referencia.mp4 carpeta   → mide un video para aprender su estilo
// Deja: hoja.jpg (todo el video), cortes.jpg (un cuadro por escena), entrada.jpg (primeros 3 s a 8 fps) y datos.json.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ffmpeg } from './navegador.mjs';

const [video, carpeta] = process.argv.slice(2);
if (!video || !carpeta) { console.error('uso: node analizar.mjs referencia.mp4 carpeta'); process.exit(1); }
mkdirSync(carpeta, { recursive: true });
const ff = (...a) => execFileSync(ffmpeg(), ['-v', 'error', '-y', ...a], { maxBuffer: 1 << 28 });

const info = JSON.parse(execFileSync(ffmpeg('ffprobe'), ['-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:format=duration', '-of', 'json', video]));
const pista = info.streams.find((s) => s.codec_type === 'video');
const dur = Number(info.format.duration);

const cuadros = Math.max(20, Math.min(40, Math.ceil(dur)));
ff('-i', video, '-vf', `fps=${cuadros / dur},scale=480:-1,tile=4x${Math.ceil(cuadros / 4)}:padding=6:color=red`, '-frames:v', '1', join(carpeta, 'hoja.jpg'));
ff('-t', '3', '-i', video, '-vf', 'fps=8,scale=480:-1,tile=4x6:padding=6:color=red', '-frames:v', '1', join(carpeta, 'entrada.jpg'));

// Cortes duros. Los fundidos suaves no los detecta: se leen en la hoja.
const reg = spawnSync(ffmpeg(), ['-i', video, '-vf', "select='gt(scene,0.12)',showinfo", '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 28 }).stderr;
const cortes = [...reg.matchAll(/pts_time:([\d.]+)/g)].map((m) => +Number(m[1]).toFixed(2)).filter((t, i, a) => !i || t - a[i - 1] > .5);
const tiempos = [0, ...cortes].slice(0, 20);
ff('-i', video, '-vf', `select='${tiempos.map((t) => `between(t,${t + .4},${t + .4 + 1 / 20})`).join('+')}',scale=480:-1,tile=4x5:padding=6:color=red`, '-frames:v', '1', '-fps_mode', 'vfr', join(carpeta, 'cortes.jpg'));

// Paleta: colores dominantes de 24 cuadros, agrupados por cercanía.
const px = ff('-i', video, '-vf', `fps=${24 / dur},scale=64:36`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-');
const grupos = new Map();
for (let i = 0; i + 2 < px.length; i += 3) {
  const k = [0, 1, 2].map((c) => px[i + c] >> 4).join();
  const g = grupos.get(k) || grupos.set(k, [0, 0, 0, 0]).get(k);
  g[0] += px[i]; g[1] += px[i + 1]; g[2] += px[i + 2]; g[3]++;
}
const total = px.length / 3;
const todos = [...grupos.values()].map(([r, g, b, n]) => ({ c: [r, g, b].map((v) => Math.round(v / n)), n }));
const hex = ({ c, n }) => ({ hex: '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''), parte: +(n / total).toFixed(4) });
const sat = ({ c }) => (Math.max(...c) - Math.min(...c)) / (Math.max(...c) || 1);
const datos = {
  ancho: pista.width, alto: pista.height, fps: pista.r_frame_rate, duracion: dur, audio: info.streams.some((s) => s.codec_type === 'audio'), cortes,
  dominantes: [...todos].sort((a, b) => b.n - a.n).slice(0, 6).map(hex),
  acentos: todos.filter((g) => sat(g) > .45 && Math.max(...g.c) > 90).sort((a, b) => b.n * sat(b) - a.n * sat(a)).slice(0, 5).map(hex),
};
writeFileSync(join(carpeta, 'datos.json'), JSON.stringify(datos, null, 2));
console.log(JSON.stringify(datos, null, 2));
