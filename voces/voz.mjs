// Valida, genera, mide, verifica y monta la voz de un guion.json. Sin dependencias: Node 22+ y ffmpeg.
//   node voz.mjs revisar   guion.json                       gratis: errores, avisos, tiempos y caracteres
//   node voz.mjs generar   guion.json voz/ [--tomas 2] [--escena e2] [--gasta]
//   node voz.mjs medir     guion.json voz/                  gratis: si cada toma cabe, LUFS y pico
//   node voz.mjs verificar guion.json voz/ [--escena e2] [--gasta]   transcribe y compara con el guion
//   node voz.mjs montar    guion.json voz/                  gratis: voz/voz.wav y voz/voz.srt
// Sin --gasta no sale nada a la red. La clave se lee de ELEVENLABS_API_KEY; nunca se guarda ni se muestra.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const API = 'https://api.elevenlabs.io/v1';
const MODOS = ['off', 'dialogo', 'mixto', 'sin_voz'];
const AJUSTES = ['stability', 'similarity', 'clone_strength'];
const LIMITE = 2000;                // caracteres por petición de diálogo, según la documentación
const COMODO = 2.5, TOPE = 3.3;     // palabras por segundo; criterio propio, no es un límite de ElevenLabs

const escapa = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const limite = s => `(?<![\\p{L}\\p{N}])(?:${s})(?![\\p{L}\\p{N}])`;
const sinEtiquetas = s => s.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
const palabras = s => sinEtiquetas(s).split(' ').filter(p => /[\p{L}\p{N}]/u.test(p));

// Lo que se envía: cambia cada palabra de `pronuncia` por cómo se dice y antepone la dirección como etiqueta.
export function dicho(g, l) {
  const p = g.pronuncia ?? {}, claves = Object.keys(p).sort((a, b) => b.length - a.length);
  const texto = claves.length ? l.texto.replace(new RegExp(limite(claves.map(escapa).join('|')), 'gu'), k => p[k]) : l.texto;
  return (l.direccion ? `[${l.direccion}] ` : '') + texto;
}

const modoDe = (g, e) => g.voz.modo === 'mixto' ? e.modo : g.voz.modo;
const conVoz = g => g.escenas.filter(e => e.lineas?.length);
const inicio = e => e.t[0] + (e.entrada ?? 0);
const formato = g => g.voz?.formato ?? 'mp3_44100_128';

export function revisar(g) {
  const errores = [], avisos = [], filas = [], v = g.voz ?? {}, reparto = g.reparto ?? {}, vistos = new Set();
  if (!MODOS.includes(v.modo) || !v.confirmado?.trim())
    errores.push('Falta confirmar la voz. Pregunta: ¿voz en off, diálogo creado por IA o una combinación? Luego llena voz.modo y voz.confirmado');
  if (v.modo !== 'sin_voz') {
    if (!['eleven_v4', 'eleven_v3'].includes(v.modelo)) errores.push(`voz.modelo: este script usa eleven_v4 o eleven_v3, no "${v.modelo}"`);
    if (!/^[a-z]{2}$/.test(v.idioma ?? '')) errores.push('voz.idioma: dos letras (es, en, pt)');
    if (!/^(mp3|wav)_[\d_]+$/.test(formato(g))) errores.push(`voz.formato: mp3_… o wav_…, no "${formato(g)}"`);
    for (const [k, n] of Object.entries(v.ajustes ?? {}))
      if (!AJUSTES.includes(k)) errores.push(`voz.ajustes.${k}: el diálogo solo acepta ${AJUSTES.join(', ')}. El ritmo se pide con texto y etiquetas`);
      else if (!(n >= 0 && n <= 1)) errores.push(`voz.ajustes.${k}: va de 0 a 1`);
  }
  for (const [n, r] of Object.entries(reparto)) {
    if (r.origen === 'clon' && !r.consentimiento?.trim()) errores.push(`${n}: un clon necesita el permiso escrito de la persona en "consentimiento"`);
    if (!r.voice_id) avisos.push(`${n}: sin voice_id, falta el casting`);
  }
  if (!g.escenas?.length) errores.push('No hay escenas');
  let antes = 0;
  for (const e of g.escenas ?? []) {
    const di = m => `${e.id}: ${m}`, lineas = e.lineas ?? [];
    if (!/^[\w-]+$/.test(e.id ?? '') || vistos.has(e.id)) errores.push(di('id repetido o con espacios'));
    vistos.add(e.id);
    if (!(e.t?.[1] > e.t?.[0] && e.t[0] >= antes && inicio(e) >= 0)) { errores.push(di('t debe ser [inicio, fin] y no pisar la escena anterior')); continue; }
    antes = e.t[1];
    if (v.modo === 'mixto' && !(MODOS.includes(e.modo) && e.modo !== 'mixto' && e.por_que?.trim())) errores.push(di('en modo mixto cada escena lleva "modo" y "por_que"'));
    if (v.modo !== 'mixto' && e.modo && e.modo !== v.modo) errores.push(di(`dice "${e.modo}" pero el video es "${v.modo}"; usa mixto`));
    if (modoDe({ voz: v }, e) === 'sin_voz' && lineas.length) errores.push(di('es sin voz y tiene líneas'));
    if (!lineas.length) continue;
    for (const l of lineas) {
      if (!Object.hasOwn(reparto, l.quien)) errores.push(di(`"${l.quien}" no está en el reparto`));
      if (!palabras(l.texto ?? '').length) { errores.push(di('línea vacía')); continue; }
      if (/<[^>]+>/.test(l.texto)) errores.push(di('v4 y v3 no leen SSML; usa puntuación o [pause]'));
      const raro = sinEtiquetas(dicho(g, l)).match(/\S*(?:\d|[%$€@&+=]|www\.|\.com)\S*/);
      if (raro) avisos.push(di(`"${raro[0]}" puede leerse mal; pon en "pronuncia" cómo se dice`));
    }
    const texto = lineas.filter(l => l.texto).map(l => dicho(g, l)), car = texto.join('').length, n = palabras(texto.join(' ')).length, hueco = e.t[1] - inicio(e);
    if (car > LIMITE) errores.push(di(`${car} caracteres; el máximo por escena es ${LIMITE}`));
    if (new Set(lineas.map(l => l.quien)).size > 10) errores.push(di('máximo 10 voces por escena'));
    if (n / hueco > TOPE) errores.push(di(`${n} palabras no caben en ${hueco.toFixed(1)} s; deja ${Math.floor(hueco * COMODO)} o alarga la escena`));
    else if (n / hueco > COMODO) avisos.push(di(`va justa: ${n} palabras en ${hueco.toFixed(1)} s; cómodo son ${Math.floor(hueco * COMODO)}`));
    filas.push({ escena: e.id, modo: modoDe({ voz: v }, e), hueco_s: +hueco.toFixed(2), palabras: n, caracteres: car });
  }
  if (['off', 'dialogo', 'mixto'].includes(v.modo) && !filas.length) errores.push('El video lleva voz pero ninguna escena tiene líneas');
  return { errores, avisos, filas, caracteres: filas.reduce((s, f) => s + f.caracteres, 0) };
}

const cuerpo = (g, e) => ({
  model_id: g.voz.modelo, language_code: g.voz.idioma, settings: g.voz.ajustes ?? {},
  inputs: e.lineas.map(l => ({ text: dicho(g, l), voice_id: g.reparto[l.quien].voice_id })),
});
// El nombre lleva la huella de lo enviado: cambiar el texto crea otra toma y nunca pisa una ya pagada.
const base = (g, e, toma) => {
  const h = createHash('sha256').update(JSON.stringify([cuerpo(g, e), formato(g)])).digest('hex').slice(0, 8);
  return `${e.id}-${h}-t${toma}`;
};
const audio = (g, dir, b) => join(dir, `${b}.${formato(g).slice(0, 3)}`);
const elegida = (g, e, dir) => {
  const b = base(g, e, e.toma ?? 1), j = join(dir, `${b}.json`);
  if (!existsSync(j)) throw new Error(`${e.id}: no hay toma ${e.toma ?? 1} con el texto actual. Corre generar`);
  return { archivo: audio(g, dir, b), datos: JSON.parse(readFileSync(j, 'utf8')) };
};

async function pide(ruta, opciones) {
  const clave = process.env.ELEVENLABS_API_KEY;
  if (!clave) throw new Error('Falta la variable ELEVENLABS_API_KEY');
  const r = await fetch(API + ruta, { method: 'POST', signal: AbortSignal.timeout(300000), ...opciones, headers: { ...opciones.headers, 'xi-api-key': clave } });
  if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${(await r.text()).slice(0, 400)}`);
  return r;
}

export async function generar(g, dir, { tomas = 2, escena, gasta = false } = {}) {
  const pendientes = conVoz(g).filter(e => !escena || e.id === escena)
    .flatMap(e => Array.from({ length: tomas }, (_, i) => ({ e, toma: i + 1, b: base(g, e, i + 1) })))
    .filter(p => !existsSync(join(dir, `${p.b}.json`)));
  const caracteres = pendientes.reduce((s, p) => s + cuerpo(g, p.e).inputs.reduce((n, i) => n + i.text.length, 0), 0);
  if (!gasta) return { hechas: 0, pendientes: pendientes.length, caracteres };
  const sinCasting = pendientes.flatMap(p => p.e.lineas).find(l => !g.reparto[l.quien].voice_id);
  if (sinCasting) throw new Error(`${sinCasting.quien}: falta su voice_id`);
  mkdirSync(dir, { recursive: true });
  for (const { e, toma, b } of pendientes) {
    const r = await pide(`/text-to-dialogue/with-timestamps?output_format=${formato(g)}`, {
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...cuerpo(g, e), seed: toma }),
    });
    const { audio_base64, voice_segments, alignment } = await r.json();
    writeFileSync(audio(g, dir, b), Buffer.from(audio_base64, 'base64'));
    writeFileSync(join(dir, `${b}.json`), JSON.stringify({   // al final: su presencia marca la toma como completa
      fecha: new Date().toISOString(), peticion: r.headers.get('request-id'), semilla: toma, enviado: cuerpo(g, e), voice_segments, alignment }));
    console.log(`  ${b}`);
  }
  return { hechas: pendientes.length, pendientes: 0, caracteres };
}

const ffmpeg = args => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-nostdin', ...args], { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 300000 });
  if (r.error || r.status) throw new Error(`ffmpeg: ${r.error?.message ?? r.stderr.slice(-400)}`);
  return r.stderr;
};
export function sonoridad(archivo) {
  const s = ffmpeg(['-i', archivo, '-af', 'ebur128=peak=true', '-f', 'null', '-']).split('Summary:').at(-1);
  return { lufs: +s.match(/I:\s+(-?[\d.]+|-inf)/)?.[1].replace('-inf', '-Infinity'), pico: +s.match(/Peak:\s+(-?[\d.]+|-inf)/)?.[1].replace('-inf', '-Infinity') };
}
const finDeVoz = d => Math.max(...d.voice_segments.map(s => s.end_time_seconds));

export function medir(g, dir) {
  const filas = [];
  for (const e of conVoz(g)) for (let toma = 1; existsSync(join(dir, `${base(g, e, toma)}.json`)); toma++) {
    const { archivo, datos } = elegida(g, { ...e, toma }, dir), dura = finDeVoz(datos), hueco = e.t[1] - inicio(e);
    filas.push({ escena: e.id, toma, elegida: toma === (e.toma ?? 1), dura_s: +dura.toFixed(2), hueco_s: +hueco.toFixed(2), cabe: dura <= hueco, ...sonoridad(archivo) });
  }
  return filas;
}

const normal = s => palabras(s).map(p => p.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase());
// shortcut: compara cuántas veces sale cada palabra, no su orden; pasar a un diff por posición si una toma las desordena
export function diferencias(guion, oido) {
  const resta = (a, b) => { const r = [...b]; return a.filter(p => { const i = r.indexOf(p); if (i < 0) return true; r.splice(i, 1); }); };
  const a = normal(guion), b = normal(oido);
  return { faltan: resta(a, b), sobran: resta(b, a) };
}

export async function verificar(g, dir, { escena, gasta = false } = {}) {
  const lista = conVoz(g).filter(e => !escena || e.id === escena).map(e => ({ e, ...elegida(g, e, dir) }));
  if (!gasta) return { pendientes: lista.length, segundos: lista.reduce((s, x) => s + finDeVoz(x.datos), 0) };
  const filas = [];
  for (const { e, archivo } of lista) {
    const f = new FormData();
    f.set('model_id', 'scribe_v3'); f.set('language_code', g.voz.idioma); f.set('numbers_format', 'words'); f.set('tag_audio_events', 'false');
    f.set('file', new Blob([readFileSync(archivo)]), basename(archivo));
    const { text } = await (await pide('/speech-to-text', { body: f })).json();
    filas.push({ escena: e.id, oido: text, ...diferencias(e.lineas.map(l => dicho(g, l)).join(' '), text) });
  }
  return { pendientes: 0, filas };
}

// Subtítulos con el texto del guion, no con la pronunciación: "$20" se oye "veinte dólares" y se lee "$20".
export function subtitulos(g, { voice_segments, alignment: a }, desde) {
  const p = Object.entries(g.pronuncia ?? {}).sort((x, y) => y[1].length - x[1].length), pos = [], cues = [];
  a.characters.forEach((c, i) => { for (let k = 0; k < c.length; k++) pos.push(i); });
  const junto = a.characters.join(''), vuelve = Object.fromEntries(p.map(([k, v]) => [v, k]));
  const busca = new RegExp(`\\[[^\\]]*\\]|${p.length ? `([^\\s\\[]*?)(${limite(p.map(x => escapa(x[1])).join('|'))})([^\\s\\[]*)|` : ''}[^\\s\\[]+`, 'gu');
  for (const s of voice_segments) {
    let cue = null;
    const d = pos.indexOf(s.character_start_index), h = pos.lastIndexOf(s.character_end_index - 1) + 1;
    for (const m of junto.slice(d, h).matchAll(busca)) {
      if (m[0].startsWith('[')) continue;
      const texto = m[2] ? m[1] + vuelve[m[2]] + m[3] : m[0], i = d + m.index;
      if (!cue || cue.texto.length + texto.length > 83 || /[.?!…]["»”]?$/.test(cue.texto)) cues.push(cue = { ini: desde + a.character_start_times_seconds[pos[i]], texto: '' });
      cue.texto += (cue.texto && ' ') + texto;
      cue.fin = desde + a.character_end_times_seconds[pos[i + m[0].length - 1]];
    }
  }
  return cues.map((c, i) => ({ ...c, fin: Math.max(c.fin, Math.min(c.ini + 1, cues[i + 1]?.ini ?? Infinity)) }));   // 1 s mínimo para leer
}
const reloj = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
const dosLineas = t => { if (t.length <= 42) return t; const m = t.length / 2, i = [...t.matchAll(/ /g)].map(x => x.index).sort((a, b) => Math.abs(a - m) - Math.abs(b - m))[0]; return i ? t.slice(0, i) + '\n' + t.slice(i + 1) : t; };

export function montar(g, dir) {
  const partes = conVoz(g).map(e => ({ e, desde: inicio(e), ...elegida(g, e, dir) })), avisos = [];
  partes.forEach((p, i) => { const q = partes[i - 1]; if (q && q.desde + finDeVoz(q.datos) > p.desde) avisos.push(`${p.e.id} empieza antes de que termine la voz de ${q.e.id}`); });
  const largo = g.escenas.at(-1).t[1], ultima = partes.at(-1);
  if (ultima.desde + finDeVoz(ultima.datos) > largo) avisos.push(`la voz de ${ultima.e.id} se corta: termina después del video`);
  ffmpeg(['-y', ...partes.flatMap(p => ['-i', p.archivo]), '-filter_complex',
    // Base de silencio en vez de apad: con voces que se pisan, amix+apad se cuelga o corta el audio (ffmpeg 9.1).
    `anullsrc=r=48000:cl=stereo:d=${largo}[b];` + partes.map((p, i) => `[${i}]aformat=sample_rates=48000:channel_layouts=stereo,adelay=${Math.round(p.desde * 1000)}:all=1[a${i}]`).join(';')
    + `;[b]${partes.map((_, i) => `[a${i}]`).join('')}amix=inputs=${partes.length + 1}:normalize=0:duration=first[s]`,
    '-map', '[s]', '-c:a', 'pcm_s24le', join(dir, 'voz.wav')]);
  const cues = partes.flatMap(p => {
    if (p.datos.alignment) return subtitulos(g, p.datos, p.desde);
    avisos.push(`${p.e.id}: ElevenLabs no devolvió tiempos; sus subtítulos van a mano`);
    return [];
  });
  writeFileSync(join(dir, 'voz.srt'), cues.map((c, i) => `${i + 1}\n${reloj(c.ini)} --> ${reloj(c.fin)}\n${dosLineas(c.texto)}\n`).join('\n'));
  return { wav: join(dir, 'voz.wav'), srt: join(dir, 'voz.srt'), avisos };
}

async function main() {
  const { values: o, positionals: [orden, archivo, dir = 'voz'] } = parseArgs({ allowPositionals: true, options: { tomas: { type: 'string', default: '2' }, escena: { type: 'string' }, gasta: { type: 'boolean' } } });
  if (!['revisar', 'generar', 'medir', 'verificar', 'montar'].includes(orden) || !archivo) throw new Error('uso: node voz.mjs revisar|generar|medir|verificar|montar guion.json [carpeta] [--tomas 2] [--escena id] [--gasta]');
  const g = JSON.parse(readFileSync(archivo, 'utf8')), r = revisar(g), tomas = Number(o.tomas);
  if (!(Number.isInteger(tomas) && tomas > 0)) throw new Error('--tomas: un número entero desde 1');
  if (o.escena && !conVoz(g).some(e => e.id === o.escena)) throw new Error(`--escena ${o.escena}: no existe o no tiene voz`);
  if (orden === 'revisar' && r.filas.length) console.table(r.filas);
  if (orden === 'revisar') r.avisos.forEach(a => console.log('aviso  ' + a));
  if (r.errores.length) throw new Error('el guion no está listo\n' + r.errores.map(e => '  - ' + e).join('\n'));
  if (orden === 'revisar') return console.log(`Listo. ${r.caracteres} caracteres por toma.`);
  if (!conVoz(g).length) return console.log('Video sin voz: nada que hacer.');
  if (orden === 'generar') {
    if (!o.gasta) for (const e of conVoz(g)) if (!o.escena || e.id === o.escena) console.log(`\n# ${e.id}\n` + e.lineas.map(l => `${l.quien}: ${dicho(g, l)}`).join('\n'));
    const x = await generar(g, dir, { ...o, tomas });
    console.log(o.gasta ? `${x.hechas} tomas nuevas, ${x.caracteres} caracteres.` : `\nEnsayo, no se gastó nada. Con --gasta: ${x.pendientes} tomas, ${x.caracteres} caracteres.`);
  } else if (orden === 'medir') {
    const filas = medir(g, dir), niveles = filas.filter(f => f.elegida && Number.isFinite(f.lufs)).map(f => f.lufs);
    console.table(filas);
    if (Math.max(...niveles) - Math.min(...niveles) > 2) console.log('aviso  más de 2 LU entre escenas: iguala el nivel antes de mezclar');
  } else if (orden === 'verificar') {
    const x = await verificar(g, dir, o);
    if (!o.gasta) return console.log(`Ensayo. Con --gasta: transcribe ${x.pendientes} tomas, ${x.segundos.toFixed(1)} s.`);
    for (const f of x.filas) console.log(`${f.faltan.length + f.sobran.length ? 'REVISAR' : 'igual  '} ${f.escena}  faltan: ${f.faltan.join(' ') || '-'}  sobran: ${f.sobran.join(' ') || '-'}`);
  } else {
    const x = montar(g, dir);
    x.avisos.forEach(a => console.log('aviso  ' + a));
    console.log(`${x.wav}\n${x.srt}`);
  }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main().catch(e => { console.error(e.message); process.exit(1); });
