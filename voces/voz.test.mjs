// node --test voz.test.mjs   (sin red ni créditos: ElevenLabs se simula con la forma de respuesta de su documentación)
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { dicho, diferencias, generar, medir, montar, revisar, sonoridad, subtitulos, verificar } from './voz.mjs';

const ejemplo = () => JSON.parse(readFileSync(new URL('guion.ejemplo.json', import.meta.url), 'utf8'));
const listo = () => { const g = ejemplo(); for (const r of Object.values(g.reparto)) r.voice_id = 'v1'; return g; };
const falla = (cambia, patron) => { const g = listo(); cambia(g); assert.match(revisar(g).errores.join('\n'), patron); };
const dir = mkdtempSync(join(tmpdir(), 'voz-')), red = globalThis.fetch;
after(() => { rmSync(dir, { recursive: true }); globalThis.fetch = red; });

// Un segundo de tono por línea y los caracteres repartidos por igual dentro de su segundo.
const tono = s => spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', `sine=f=300:d=${s}`, '-f', 'mp3', '-'], { maxBuffer: 1 << 26 }).stdout;
let llamadas = [];
const simula = (url, o) => {
  llamadas.push({ url, ...o });
  if (url.includes('speech-to-text')) return new Response(JSON.stringify({ text: '¿Ya abrieron? Desde las siete. Como siempre siempre.' }));
  const { inputs } = JSON.parse(o.body), c = [], ini = [], fin = [], seg = [];
  inputs.forEach((x, n) => {
    const t = [...x.text];
    seg.push({ voice_id: x.voice_id, start_time_seconds: n, end_time_seconds: n + 1, character_start_index: c.length, character_end_index: c.length + t.length, dialogue_input_index: n });
    t.forEach((k, i) => { c.push(k); ini.push(n + i / t.length); fin.push(n + (i + 1) / t.length); });
  });
  return new Response(JSON.stringify({ audio_base64: tono(inputs.length).toString('base64'), voice_segments: seg,
    alignment: { characters: c, character_start_times_seconds: ini, character_end_times_seconds: fin } }), { headers: { 'request-id': 'r1' } });
};

test('el ejemplo es válido', () => assert.deepEqual(revisar(listo()).errores, []));

test('sin confirmar la voz no se avanza', () => {
  falla(g => delete g.voz.modo, /voz en off, diálogo creado por IA/);
  falla(g => { g.voz.confirmado = ' '; }, /Falta confirmar/);
  falla(g => delete g.escenas[0].por_que, /"modo" y "por_que"/);
  falla(g => delete g.voz, /Falta confirmar/);
});

test('rechaza lo que la API no acepta o no es ético', () => {
  falla(g => { g.voz.ajustes.style = 0.4; }, /style/);
  falla(g => { g.voz.modelo = 'eleven_flash_v2_5'; }, /eleven_v4 o eleven_v3/);
  falla(g => { g.escenas[0].lineas[0].texto = 'Hola <break time="1s"/> mundo'; }, /SSML/);
  falla(g => { g.escenas[0].lineas[0].quien = 'NADIE'; }, /reparto/);
  falla(g => { g.escenas[1].lineas[0].texto = 'a'.repeat(2001); }, /2000/);
  falla(g => { g.reparto.CLIENTE.origen = 'clon'; }, /permiso escrito/);
  falla(g => { g.escenas[0].id = '../fuera'; }, /id repetido/);
  falla(g => { g.escenas[1].t = [3, 11]; }, /no pisar/);
  falla(g => { g.escenas[1].lineas[0].texto = 'una palabra '.repeat(20); }, /no caben/);
});

test('un video sin voz solo necesita decirlo y sus tiempos', () =>
  assert.deepEqual(revisar({ voz: { modo: 'sin_voz', confirmado: 'sin voz' }, escenas: [{ id: 'a', t: [0, 3] }] }).errores, []));

test('avisa de cifras sin pronunciación', () => {
  const g = listo(); delete g.pronuncia;
  assert.match(revisar(g).avisos.join('\n'), /"7:00\."/);
});

test('la pronunciación respeta palabras completas', () =>
  assert.equal(dicho({ pronuncia: { IA: 'inteligencia artificial' } }, { texto: 'La IA del DIARIO' }), 'La inteligencia artificial del DIARIO'));

test('sin --gasta no toca la red; con él no paga dos veces', async () => {
  globalThis.fetch = simula; process.env.ELEVENLABS_API_KEY = 'secreta';
  const g = listo();
  assert.equal((await generar(g, dir, { tomas: 2 })).pendientes, 4);
  assert.equal(llamadas.length, 0);
  assert.equal((await generar(g, dir, { tomas: 2, gasta: true })).hechas, 4);
  assert.equal((await generar(g, dir, { tomas: 2, gasta: true })).hechas, 0);
  assert.equal(llamadas.length, 4);
  const c = JSON.parse(llamadas[0].body);
  assert.deepEqual([c.model_id, c.language_code, c.inputs[0].text], ['eleven_v4', 'es', '[sleepy, low voice] ¿Ya abrieron?']);
  assert.ok(!readdirSync(dir).some(f => f.endsWith('.json') && readFileSync(join(dir, f), 'utf8').includes('secreta')));
  const antes = readdirSync(dir).length;
  g.escenas[0].lineas[0].texto = '¿Ya abren?';
  await generar(g, dir, { tomas: 1, escena: 'e1', gasta: true });
  assert.equal(readdirSync(dir).length, antes + 2);   // toma nueva, ninguna borrada
});

test('mide, monta en su segundo y subtitula', () => {
  const g = listo(), filas = medir(g, dir);
  assert.deepEqual(filas.map(f => [f.escena, f.toma, f.dura_s, f.cabe]), [['e1', 1, 2, true], ['e1', 2, 2, true], ['e2', 1, 1, true], ['e2', 2, 1, true]]);
  assert.ok(filas.every(f => f.lufs < -10 && f.lufs > -40 && f.pico < 0));
  const { wav, srt, avisos } = montar(g, dir);
  assert.deepEqual(avisos, []);
  const dur = +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav], { encoding: 'utf8' }).stdout;
  assert.ok(Math.abs(dur - 15) < 0.01, `dura ${dur}`);
  const nivel = (desde, s) => +spawnSync('ffmpeg', ['-hide_banner', '-ss', desde, '-t', s, '-i', wav, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.match(/max_volume: (-?[\d.]+|-inf)/)[1].replace('-inf', '-Infinity');
  assert.ok(nivel(2.5, 1) < -60 && nivel(3.8, 0.5) > -30, 'e2 entra 0,3 s antes del corte');
  const s = readFileSync(srt, 'utf8');
  assert.match(s, /1\n00:00:00,\d{3} --> .*\n¿Ya abrieron\?\n/);
  assert.match(s, /Desde las 7:00\.\n/);
  assert.ok(!/\[|siete/.test(s));
  g.escenas[1].entrada = -3;
  assert.match(medir(g, dir).length && montar(g, dir).avisos.join(), /empieza antes/);
});

test('subtítulos: signos pegados a una pronunciación de varias palabras', () => {
  const g = { pronuncia: { $20: 'veinte dólares' } }, t = [...'[calm] ¿veinte dólares? Sí.'];
  const seg = [{ character_start_index: 0, character_end_index: t.length }];
  const c = subtitulos(g, { voice_segments: seg, alignment: { characters: t, character_start_times_seconds: t.map((_, i) => i), character_end_times_seconds: t.map((_, i) => i + 1) } }, 10);
  assert.deepEqual(c, [{ ini: 17, texto: '¿$20?', fin: 33 }, { ini: 34, texto: 'Sí.', fin: 37 }]);
});

test('verificar encuentra palabras perdidas y repetidas', async () => {
  const g = listo();
  assert.equal((await verificar(g, dir, { escena: 'e1' })).pendientes, 1);
  const { filas: [f] } = await verificar(g, dir, { escena: 'e1', gasta: true });
  assert.deepEqual([f.faltan, f.sobran], [['en', 'punto'], ['siempre']]);
  assert.deepEqual(diferencias('[laughs] ¡Más rápido!', 'mas rapido'), { faltan: [], sobran: [] });
});

test('un error de la API se muestra sin la clave', async () => {
  globalThis.fetch = async () => new Response('{"detail":"cuota"}', { status: 401 });
  const g = listo(); g.escenas[1].lineas[0].texto = 'Otra frase.';
  await assert.rejects(generar(g, dir, { tomas: 1, escena: 'e2', gasta: true }), e => /401/.test(e.message) && !e.message.includes('secreta'));
  assert.ok(Number.isFinite(sonoridad(join(dir, readdirSync(dir).find(f => f.endsWith('.mp3')))).lufs));
});
