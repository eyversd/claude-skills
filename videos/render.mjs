// node render.mjs video.html salida.mp4 [--lang es] [--poster p.webp --at 2] [--audio pista.mp3] [--fps 30] [--size 1920x1080] [--crf 20]
// node render.mjs video.html hoja.jpg --hoja            → hoja de contactos (20 cuadros) sin codificar el video
// node render.mjs video.html hoja.jpg --hoja 3.1,3.2,3.3 → hoja de esos instantes, para revisar una transición
// node render.mjs video.html cuadro.png --cuadro 12.5   → un solo instante
// node render.mjs video.html eventos.json --eventos     → window.EVENTS, para sincronizar el sonido
// --escala 2 → 4K desde una página de 1920x1080.  --alfa → .mov ProRes 4444 con fondo transparente
// La página expone window.DUR (segundos), window.render(t) y window.listo (promesa, opcional).
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { abrir, ffmpeg } from './navegador.mjs';

const [html, salida] = process.argv.slice(2);
const opt = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] ?? true : d; };
if (!html || !salida) { console.error('uso: node render.mjs video.html salida.mp4 [--lang es] [--poster p.webp --at s] [--audio a.mp3] | --hoja | --cuadro s'); process.exit(1); }
const [ancho, alto] = opt('size', '1920x1080').split('x').map(Number);
const fps = Number(opt('fps', 30));

const escala = Number(opt('escala', 1));
const alfa = process.argv.includes('--alfa');

const b = await abrir({ ancho, alto, escala });
let ff;
try {
  await b.ir(`${pathToFileURL(resolve(html))}?lang=${opt('lang', 'es')}&t=0&scale=${escala}`);
  if (alfa) await b.cdp('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await b.evaluar('window.listo');
  const dur = await b.evaluar('window.DUR');
  const cuadro = async (t, f, q) => { await b.evaluar(`window.render(${t})`); return b.foto(f, q); };
  if (opt('cuadro') !== undefined) writeFileSync(salida, await cuadro(Number(opt('cuadro')), 'png'));
  else if (process.argv.includes('--eventos')) writeFileSync(salida, JSON.stringify(await b.evaluar('window.EVENTS || []')));
  else {
    const hoja = process.argv.includes('--hoja');
    const instantes = /^[\d.,]+$/.test(opt('hoja')) ? opt('hoja').split(',').map(Number) : null;
    const n = instantes ? instantes.length : hoja ? 20 : Math.round(dur * fps);
    const audio = opt('audio');
    const fin = hoja ? ['-vf', `scale=480:-1,tile=4x${Math.ceil(n / 4)}:padding=6:color=red`, '-frames:v', '1']
      : [...(audio ? ['-i', audio, '-c:a', 'aac', '-b:a', '160k', '-shortest'] : []), ...(alfa ? ['-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le'] : ['-c:v', 'libx264', '-preset', 'slow', '-crf', String(opt('crf', 20)), '-pix_fmt', 'yuv420p', '-movflags', '+faststart'])];
    ff = spawn(ffmpeg(), ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', alfa ? 'png' : 'mjpeg', '-framerate', String(fps), '-i', '-', ...fin, salida], { stdio: ['pipe', 'inherit', 'inherit'] });
    const termino = once(ff, 'close');
    for (let i = 0; i < n; i++) if (!ff.stdin.write(await cuadro(instantes ? instantes[i] : hoja ? ((i + .5) / n) * dur : i / fps, ...(alfa ? ['png'] : ['jpeg', 94])))) await once(ff.stdin, 'drain');
    ff.stdin.end();
    if ((await termino)[0]) throw new Error('ffmpeg falló');
    if (opt('poster')) execFileSync(ffmpeg(), ['-v', 'error', '-y', '-ss', opt('at', '2'), '-i', salida, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '88', opt('poster')]);
  }
  if (b.errores.length) throw new Error('Errores en la página:\n' + b.errores.join('\n'));
  console.log('ok', salida, `${dur}s`);
} finally {
  ff?.kill();
  await b.cerrar();
}
