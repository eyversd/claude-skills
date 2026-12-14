// Mide un video de cualquier duración: escenas, gestos, curvas y hojas con los cuadros donde algo cambia.
// Una sola pasada en 64x36 gris, leída en flujo: la memoria no crece con la duración.
// Autor: eyversd.
import { spawn } from "node:child_process";
import { existsSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { abs, ensureDir, ffmpeg, ffmpegPath, num, pad, parseArgs, parseTime, probeVideo, usage, writeJson } from "./lib.ts";

const HELP = `
node video.ts --in <video> --out <carpeta> [opciones]

  --start T --end T   solo ese tramo ("0:12", "83.5")
  --cuadros N         presupuesto total de cuadros en las hojas (240)
  --tramos N          máximo de tramos (24). Un video largo se agrupa; mira de cerca con --start y --end
  --ancho W           ancho de cada cuadro en la hoja (320)

Deja informe.md (léelo primero), datos.json y hojas/NN.jpg, una por tramo.
`;

export type Gesto = { inicio: number; dur: number; pico: number; curva: string; fuerza: number };
export type Tramo = { a: number; b: number; corte: boolean; gestos: Gesto[] };

const mediana = (v: number[]) => { const s = [...v].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };

// Cambio entre cuadros vecinos (0..255) → cortes secos. Un corte es un salto aislado, no parte de un movimiento.
export function cortes(act: number[], fps: number): number[] {
  const out: number[] = [];
  const r = Math.max(2, Math.round(fps * .15));
  for (let i = 1; i < act.length; i++) {
    const cerca = [...act.slice(Math.max(1, i - r), i), ...act.slice(i + 1, i + 1 + r)];
    if (act[i] > 10 && act[i] > 4 * (mediana(cerca) + .5) && act[i] >= Math.max(...cerca)) if (!out.length || i - out[out.length - 1] > fps * .3) out.push(i);
  }
  return out;
}

// Ráfagas de actividad. El pico dentro de la ráfaga dice qué curva usó quien animó.
export function gestos(act: number[], fps: number, desde: number): Gesto[] {
  const piso = Math.max(.12, mediana(act) * 1.6), une = Math.max(1, Math.round(fps * .1));
  const out: Gesto[] = [];
  let a = -1, ultimo = -1;
  const cierra = () => {
    if (a < 0) return;
    const r = act.slice(a, ultimo + 1), max = Math.max(...r), pico = r.length > 1 ? r.indexOf(max) / (r.length - 1) : .5;
    if (r.length / fps >= .08) out.push({ inicio: desde + a / fps, dur: r.length / fps, pico, fuerza: max, curva: pico < .3 ? "frena" : pico > .7 ? "acelera" : "acelera y frena" });
    a = -1;
  };
  act.forEach((v, i) => { if (v > piso) { if (a < 0) a = i; ultimo = i; } else if (a >= 0 && i - ultimo > une) cierra(); });
  cierra();
  return out;
}

// Parte en tramos manejables: por cortes; lo muy largo, por su punto más quieto; lo que sobra del máximo, se une al vecino.
export function tramos(act: number[], fps: number, max: number): { i: number; j: number; corte: boolean }[] {
  const n = act.length, tope = Math.max(8 * fps, (n / max) * 1.5);
  let t = [0, ...cortes(act, fps)].map((i, k, v) => ({ i, j: v[k + 1] ?? n, corte: k > 0 }));
  for (let k = 0; k < t.length; k++) {
    const { i, j } = t[k];
    if (j - i <= tope) continue;
    const ini = Math.round(i + (j - i) * .3), fin = Math.round(i + (j - i) * .7), v = Math.max(1, Math.round(fps * .3));
    let mejor = (i + j) >> 1, min = Infinity, suma = 0;
    for (let x = ini; x < fin; x++) { suma += act[x]; if (x >= ini + v) suma -= act[x - v]; if (x >= ini + v && suma < min) { min = suma; mejor = x - (v >> 1); } }
    t.splice(k, 1, { i, j: mejor, corte: t[k].corte }, { i: mejor, j, corte: false }); k--;
  }
  while (t.length > max) {
    let c = 1;
    for (let k = 1; k < t.length; k++) if (t[k].j - t[k - 1].i < t[c].j - t[c - 1].i) c = k;
    t.splice(c - 1, 2, { i: t[c - 1].i, j: t[c].j, corte: t[c - 1].corte });
  }
  return t;
}

// Reparte N instantes: la mitad parejos, la mitad donde hay movimiento.
export function instantes(act: number[], n: number): number[] {
  const media = act.reduce((s, v) => s + Math.min(v, 20), 0) / act.length || 1;
  const peso = act.map((v) => .5 + (.5 * Math.min(v, 20)) / media), total = peso.reduce((s, v) => s + v, 0);
  const out: number[] = [];
  let suma = 0;
  peso.forEach((p, i) => { suma += p; while (out.length < n && suma >= ((out.length + .5) / n) * total) out.push(i); });
  return [...new Set(out)];
}

async function actividad(input: string, fps: number, ini: number, dur: number, soloClave: boolean): Promise<number[]> {
  const W = 64, H = 36, N = W * H;
  const p = spawn(ffmpegPath(), ["-v", "error", ...(soloClave ? ["-skip_frame", "nokey"] : []), "-ss", String(ini), "-t", String(dur), "-i", input, "-an", "-vf", `fps=${fps},scale=${W}:${H}:flags=area,format=gray`, "-f", "rawvideo", "-"], { stdio: ["ignore", "pipe", "pipe"] });
  let err = "", resto = Buffer.alloc(0), antes: Buffer | null = null;
  const act: number[] = [];
  p.stderr.on("data", (d) => { err = (err + d).slice(-2000); });
  const fin = new Promise<number>((ok, mal) => { p.on("close", (c) => ok(c ?? 1)); p.on("error", mal); });
  for await (const d of p.stdout) {
    resto = resto.length ? Buffer.concat([resto, d]) : d;
    let o = 0;
    for (; resto.length - o >= N; o += N) {
      const f = resto.subarray(o, o + N);
      let s = 0;
      if (antes) for (let k = 0; k < N; k++) s += Math.abs(f[k] - antes[k]);
      act.push(s / N);
      antes = Buffer.from(f);
    }
    resto = Buffer.from(resto.subarray(o));
  }
  if ((await fin) !== 0 || !act.length) throw new Error(`ffmpeg no pudo leer el video: ${err || "sin cuadros"}`);
  return act;
}

const hms = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, "0")}`;

async function main() {
  const a = parseArgs(process.argv.slice(2));
  if (a.help || !a.in || !a.out) usage(HELP);
  const input = abs(String(a.in));
  if (!existsSync(input)) throw new Error(`No existe ${input}. Si es un enlace, bájalo antes con la skill descargar.`);
  const info = probeVideo(input), ini = parseTime(a.start) ?? 0, fin = Math.min(parseTime(a.end) ?? Infinity, info.durationS), dur = fin - ini;
  if (!(dur > 0)) throw new Error("El tramo pedido está vacío");
  // shortcut: pasados 20 min solo lee cuadros clave (2 por segundo): da escenas, no curvas. Para curvas, --start y --end.
  const largo = dur > 1200, fps = largo ? 2 : Math.min(info.sourceFps || 30, dur > 180 ? 15 : 60);
  const act = await actividad(input, fps, ini, dur, largo);
  const partes = tramos(act, fps, num(a.tramos, 24));
  const presupuesto = num(a.cuadros, 240), ancho = num(a.ancho, 320), raiz = partes.reduce((s, p) => s + Math.sqrt(p.j - p.i), 0);
  const out = ensureDir(abs(String(a.out))), hojas = ensureDir(join(out, "hojas"));
  for (const f of readdirSync(hojas)) if (/^\d+\.jpg$/.test(f)) unlinkSync(join(hojas, f));
  const fuente = ["C:/Windows/Fonts/arialbd.ttf", "/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"].find(existsSync);
  const lista: (Tramo & { hoja: string; cuadros: number[] })[] = [];
  partes.forEach(({ i, j, corte }, k) => {
    const n = Math.max(4, Math.min(40, Math.round((presupuesto * Math.sqrt(j - i)) / raiz))), A = ini + i / fps;
    const trozo = act.slice(i, j); if (corte) trozo[0] = 0; // el corte no es un gesto
    const ts = instantes(trozo, n).map((x) => x / fps), hoja = `hojas/${pad(k + 1, 2)}.jpg`;
    const elige = ts.map((x) => `gte(t,${x.toFixed(3)})*(isnan(prev_t)+lt(prev_t,${x.toFixed(3)}))`).join("+");
    const cols = info.height! > info.width! ? 8 : 5;
    const sello = fuente ? `,drawtext=fontfile='${fuente.replace(":", "\\:")}':text='%{pts\\:hms\\:${A.toFixed(3)}}':x=6:y=6:fontsize=${Math.round(ancho / 16)}:fontcolor=white:box=1:boxcolor=black@0.7:boxborderw=4` : "";
    ffmpeg(["-y", "-ss", String(A), "-t", String((j - i) / fps + .05), "-i", input, "-vf", `select='${elige}',scale=${ancho}:-2${sello},tile=${cols}x${Math.ceil(ts.length / cols)}:padding=4:color=red`, "-frames:v", "1", "-fps_mode", "passthrough", "-q:v", "4", join(out, hoja)], { quiet: true });
    lista.push({ a: A, b: ini + j / fps, corte, gestos: largo ? [] : gestos(trozo, fps, A), hoja, cuadros: ts.map((x) => +(A + x).toFixed(2)) });
  });
  writeJson(join(out, "datos.json"), { archivo: input, duracion: info.durationS, ancho: info.width, alto: info.height, fps: info.sourceFps, medidoA: fps, tramo: [ini, fin], tramos: lista });
  const md = [`# Informe de video`, "", `${info.width}x${info.height}, ${info.sourceFps} fps, ${hms(dur)} medidos a ${fps} por segundo, ${lista.length} tramos.`, largo ? "\nVideo largo: solo escenas. Para medir curvas, repite con `--start` y `--end` sobre el tramo que importa." : "", "", "La curva es una pista sacada de cuánto cambia la imagen: confírmala en la hoja. Varios objetos a la vez se suman en un solo gesto.", ""];
  lista.forEach((t, k) => {
    md.push(`## ${k + 1}. ${hms(t.a)} a ${hms(t.b)} (${(t.b - t.a).toFixed(2)} s)${t.corte ? ", entra con corte seco" : ""}`, "", `![](${t.hoja})`, "");
    if (t.gestos.length) {
      const top = [...t.gestos].sort((x, y) => y.fuerza - x.fuerza).slice(0, 12).sort((x, y) => x.inicio - y.inicio);
      md.push("| Empieza | Dura | Curva | Pico | Fuerza |", "|---|---|---|---|---|", ...top.map((g) => `| ${hms(g.inicio)} | ${Math.round(g.dur * 1000)} ms | ${g.curva} | ${Math.round(g.pico * 100)} % | ${g.fuerza.toFixed(1)} |`), "");
    }
  });
  writeFileSync(join(out, "informe.md"), md.join("\n"));
  console.log(`${join(out, "informe.md")}\n${lista.length} tramos, ${lista.reduce((s, t) => s + t.gestos.length, 0)} gestos`);
}
if (import.meta.main) await main();
