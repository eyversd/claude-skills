// node video.test.ts — comprueba cortes, curvas y límites con un video fabricado aquí mismo.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ffmpeg } from "./lib.ts";
import { gestos, instantes, tramos } from "./video.ts";

const fps = 60, quieto = (n: number) => Array(n).fill(.02);
// un gesto que frena, 0,6 s
const g = gestos([...quieto(30), ...Array.from({ length: 36 }, (_, i) => 8 * Math.exp(-i / 10)), ...quieto(60)], fps, 0);
assert.equal(g.length, 1); assert.equal(g[0].curva, "frena"); assert.ok(Math.abs(g[0].inicio - .5) < .05);
// nunca más tramos que el máximo, y sin huecos
const ruido = Array.from({ length: 60 * 600 }, (_, i) => (i % 120 === 60 ? 90 : 1)), t = tramos(ruido, fps, 24);
assert.ok(t.length <= 24); assert.equal(t[0].i, 0); assert.equal(t.at(-1)!.j, ruido.length); t.forEach((x, k) => k && assert.equal(x.i, t[k - 1].j));
assert.ok(instantes(quieto(3), 8).length <= 3);

const dir = mkdtempSync(join(tmpdir(), "reanimate-"));
try {
  const v = join(dir, "v.mp4");
  // tres planos de 2 s; en el segundo, un cuadro cruza entre 0,5 y 1 s
  ffmpeg(["-y", "-f", "lavfi", "-i", "color=c=navy:s=320x180:r=30:d=2", "-f", "lavfi", "-i", "color=c=white:s=320x180:r=30:d=2", "-f", "lavfi", "-i", "color=c=red:s=80x80:r=30:d=2", "-f", "lavfi", "-i", "color=c=black:s=320x180:r=30:d=2",
    "-filter_complex", "[1][2]overlay=x='clip((t-0.5)*480,0,240)':y=50[m];[0][m][3]concat=n=3", "-pix_fmt", "yuv420p", v], { quiet: true });
  execFileSync(process.execPath, [join(import.meta.dirname, "video.ts"), "--in", v, "--out", join(dir, "o")]);
  const d = JSON.parse(readFileSync(join(dir, "o/datos.json"), "utf8"));
  assert.deepEqual(d.tramos.map((x: any) => Math.round(x.a * 10) / 10), [0, 2, 4]);
  assert.ok(Math.abs(d.tramos[1].gestos[0].inicio - 2.5) < .1 && Math.abs(d.tramos[1].gestos[0].dur - .5) < .12);
} finally { rmSync(dir, { recursive: true, force: true }); }
console.log("ok");
