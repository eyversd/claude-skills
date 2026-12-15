import assert from 'node:assert'; import fs from 'node:fs'; import { html } from './cv.mjs';
const leer = f => JSON.parse(fs.readFileSync(new URL(`../ejemplo/${f}`, import.meta.url), 'utf8'));
const perfil = leer('perfil.json'), v = leer('Vacante/vacante.json'), h = html(perfil, v);
assert(h.includes('En formación (fundamentos):</b> Docker, FastAPI'), 'lo nuevo sale rotulado');
assert(h.indexOf('PROYECTOS') < h.indexOf('EXPERIENCIA'), 'proyectosAntes cambia el orden');
assert.throws(() => html(perfil, { ...v, proyectos: ['inventado'] }), /no está en proyectos/);
assert.throws(() => html(perfil, { ...v, experiencia: [['bodega', 'inventado']] }), /no está en bodega/);
assert(html(perfil, { ...v, titular: '<script>' }).includes('&lt;script>'), 'escapa HTML');
console.log('ok');
