// Uso: node cv.mjs <perfil.json> <vacante.json> [...más vacantes]   → un PDF junto a cada vacante.json
// Lo que ya se sabe se elige por clave del perfil (una clave mal escrita detiene la generación).
// Lo nuevo que pide la vacante va en texto libre en `aprendiendo` y sale rotulado «En formación».
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';

const ROT = {
  es: { apr: 'En formación (fundamentos)', hab: 'COMPETENCIAS', pro: 'PROYECTOS', exp: 'EXPERIENCIA PROFESIONAL', edu: 'EDUCACIÓN', cer: 'CERTIFICACIONES Y FORMACIÓN COMPLEMENTARIA', dis: 'IDIOMAS Y DISPONIBILIDAD' },
  en: { apr: 'Currently learning (fundamentals)', hab: 'SKILLS', pro: 'PROJECTS', exp: 'PROFESSIONAL EXPERIENCE', edu: 'EDUCATION', cer: 'CERTIFICATIONS & TRAINING', dis: 'LANGUAGES & AVAILABILITY' },
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

export function html(perfil, v, foto) {
  const p = perfil[v.idioma], r = ROT[v.idioma];
  if (!p) throw Error(`idioma "${v.idioma}" no está en el perfil`);
  const toma = (tipo, k) => p[tipo]?.[k] ?? (() => { throw Error(`"${k}" no está en ${tipo} del perfil (${v.idioma})`); })();
  const li = x => `<li>${x}</li>`, sec = (t, c) => c ? `<h2>${t}</h2>${c}` : '', ul = a => a.length ? `<ul>${a.join('')}</ul>` : '';
  const hab = ul(v.competencias.map(([t, ...ks]) => li(`<b>${esc(t)}:</b> ${ks.map(k => esc(toma('habilidades', k))).join('; ')}.`)).concat(v.aprendiendo ? li(`<b>${r.apr}:</b> ${esc(v.aprendiendo)}.`) : []));
  const pro = ul((v.proyectos ?? []).map(k => li(esc(toma('proyectos', k)))));
  const exp = v.experiencia.map(([k, ...bs]) => {
    const e = toma('experiencia', k);
    return `<section><div class=f><b>${esc(e.empresa)}</b><span>${esc(e.lugar)}</span></div><div class=f><span>${esc(e.cargo)}</span><span>${esc(e.fechas)}</span></div>` +
      ul(bs.map(b => { if (!e.logros[b]) throw Error(`"${b}" no está en ${k}`); return li(esc(e.logros[b])); })) + '</section>';
  }).join('');
  const lista = (tipo, ks) => ul((ks ?? []).map(k => li(esc(toma(tipo, k)))));
  return `<!doctype html><html lang=${v.idioma}><meta charset=utf-8><title>${esc(perfil.nombre)} - CV</title><style>
@page{size:Letter;margin:12mm 14mm}body{font:10.6pt/1.27 "Times New Roman",serif;margin:0}
header{display:flex;gap:14px;align-items:center;border-bottom:1px solid;padding-bottom:7px}header>div{flex:1;text-align:center}
h1{font-size:23pt;margin:0}header i{display:block;font-size:11.8pt;margin:3px 0}header img{width:86px;height:113px;object-fit:cover}
p{margin:7px 0 0;text-align:justify}h2{font-size:12.6pt;margin:10px 0 4px;border-bottom:1px solid;break-after:avoid}
ul{margin:2px 0 4px;padding-left:17px}li{margin:1.5px 0;break-inside:avoid}.f{display:flex;justify-content:space-between;gap:12px;break-after:avoid}section{break-inside:avoid;margin-bottom:5px}
</style><header><div><h1>${esc(perfil.nombre)}</h1><i>${esc(v.titular)}</i>${p.contacto.map(esc).join('<br>')}${v.contactoExtra ? ' · ' + esc(v.contactoExtra) : ''}</div>${foto && v.foto !== false ? `<img src="${foto}" alt="">` : ''}</header>
<p>${esc(v.resumen)}</p>${sec(r.hab, hab)}${v.proyectosAntes ? sec(r.pro, pro) : ''}${sec(r.exp, exp)}${v.proyectosAntes ? '' : sec(r.pro, pro)}${sec(r.edu, lista('educacion', v.educacion))}${sec(r.cer, lista('certificados', v.certificados))}${sec(r.dis, lista('condiciones', v.condiciones))}</html>`;
}

const chrome = () => [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(f => f && fs.existsSync(f));

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [fp, ...fvs] = process.argv.slice(2), leer = f => JSON.parse(fs.readFileSync(f, 'utf8'));
  if (!fvs.length) { console.error('Uso: node cv.mjs <perfil.json> <vacante.json>...'); process.exit(1); }
  const perfil = leer(fp), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-'));
  const foto = perfil.foto && `data:image/jpeg;base64,${fs.readFileSync(path.join(path.dirname(fp), perfil.foto)).toString('base64')}`;
  for (const f of fvs) {
    const v = leer(f), h = path.join(tmp, 'cv.html'), pdf = path.resolve(path.dirname(f), v.archivo);
    fs.writeFileSync(h, html(perfil, v, foto));
    execFileSync(chrome(), ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${tmp}/u`, `--print-to-pdf=${pdf}`, pathToFileURL(h).href], { stdio: 'ignore' });
    const n = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g) ?? []).length;
    console.log(`${n} pág.  ${pdf}`);
  }
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
