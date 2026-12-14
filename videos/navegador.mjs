// Chrome sin ventana controlado por CDP con el WebSocket de Node 22+. Sin dependencias.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
].find(existsSync);

export function ffmpeg(nombre = 'ffmpeg') {
  const raiz = join(process.env.LOCALAPPDATA || '', 'Microsoft/WinGet/Packages');
  for (const p of existsSync(raiz) ? readdirSync(raiz).filter((n) => n.startsWith('Gyan.FFmpeg')) : [])
    for (const v of readdirSync(join(raiz, p))) {
      const exe = join(raiz, p, v, 'bin', nombre + '.exe');
      if (existsSync(exe)) return exe;
    }
  return nombre;
}

export async function abrir({ ancho = 1920, alto = 1080, escala = 1, oscuro = false, movil = false } = {}) {
  if (!CHROME) throw new Error('No encuentro Chrome: define la variable CHROME');
  const perfil = mkdtempSync(join(tmpdir(), 'motion-'));
  const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--hide-scrollbars',
    '--no-first-run', '--allow-file-access-from-files', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const url = await new Promise((ok, mal) => {
    let texto = '';
    const reloj = setTimeout(() => mal(new Error('Chrome no arrancó')), 20000);
    proc.stderr.on('data', (d) => {
      const m = (texto += d).match(/ws:\/\/\S+/);
      if (m) { clearTimeout(reloj); ok(m[0]); }
    });
    proc.on('error', mal);
  });
  const ws = new WebSocket(url);
  await new Promise((ok, mal) => { ws.onopen = ok; ws.onerror = () => mal(new Error('Sin conexión con Chrome')); });
  let id = 0;
  let sesion;
  const espera = new Map();
  const oyentes = new Map();
  const errores = [];
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) {
      const { ok, mal } = espera.get(m.id);
      espera.delete(m.id);
      return m.error ? mal(new Error(m.error.message)) : ok(m.result);
    }
    if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errores.push(`${m.params.entry.text} ${m.params.entry.url || ''}`);
    oyentes.get(m.method)?.();
  };
  const cdp = (method, params = {}) => new Promise((ok, mal) => {
    espera.set(++id, { ok, mal });
    ws.send(JSON.stringify({ id, method, params, sessionId: sesion }));
  });
  const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' });
  sesion = (await cdp('Target.attachToTarget', { targetId, flatten: true })).sessionId;
  await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable'].map((m) => cdp(m)));
  await cdp('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: escala, mobile: movil });
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: oscuro ? 'dark' : 'light' }] });

  return {
    cdp, errores,
    async ir(destino) {
      const carga = new Promise((ok) => oyentes.set('Page.loadEventFired', ok));
      const r = await cdp('Page.navigate', { url: destino });
      if (r.errorText) throw new Error(`${r.errorText}: ${destino}`);
      if (r.loaderId) await carga; // sin loaderId solo cambió el #ancla
    },
    async evaluar(expression) {
      const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    async foto(format = 'png', quality) {
      return Buffer.from((await cdp('Page.captureScreenshot', { format, quality })).data, 'base64');
    },
    async cerrar() {
      sesion = undefined;
      await cdp('Browser.close').catch(() => {});
      await new Promise((ok) => (proc.exitCode !== null ? ok() : proc.once('exit', ok)));
      try { rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Windows a veces retiene el perfil temporal */ }
    },
  };
}
