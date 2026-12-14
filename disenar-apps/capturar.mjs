// Captura cada referencias/<estilo>/ejemplo.html a 1280x800. Uso: node capturar.mjs [estilo]
import { readdirSync, writeFileSync } from 'node:fs';
import { abrir } from '../videos/navegador.mjs';

const raiz = new URL('referencias/', import.meta.url);
const n = await abrir({ ancho: 1280, alto: 800 });
for (const e of process.argv[2] ? [process.argv[2]] : readdirSync(raiz)) {
  await n.ir(new URL(`${e}/ejemplo.html`, raiz).href);
  // Solo se esperan las animaciones que terminan; las continuas siguen
  await n.evaluar(`document.fonts.ready.then(() => Promise.all(document.getAnimations().filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished))).then(() => 1)`);
  writeFileSync(new URL(`${e}/ejemplo.webp`, raiz), await n.foto('webp', 84));
}
if (n.errores.length) { console.error(n.errores); process.exitCode = 1; }
await n.cerrar();
