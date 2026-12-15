// Banner animado de README: tarjeta 1280x400 con fondo propio (se ve igual en GitHub claro u oscuro).
// Contrato de render.mjs: window.DUR, window.render(t), window.listo. CFG lo pone cada <repo>.html.
const W = 1280, H = 400, DUR = 8, SALIDA = 7.2; // a los 7,2 s el contenido se va y el ciclo empieza limpio
const lang = new URLSearchParams(location.search).get('lang') || 'en';
const [lema, sub] = CFG.textos[lang] || CFG.textos.en;
const F = CFG.raiz; // file:///<carpeta de proyectos>/, la pone gen.py
const fuentes = {
  geist: F + 'monad/dist/fuentes/geist.woff2', inter: F + 'al-contado/app/fuentes/inter.woff2',
  chivo: 'fuentes/chivo-mono.woff2', archivo: 'fuentes/archivo-800.woff2', // copiadas por gen.py
  bricolage: 'fuentes/bricolage-800.woff2', hanken: 'fuentes/hanken.woff2',
  bodoni: F + 'monad/dist/fuentes/bodoni-moda-italic.woff2', general: F + 'monad/dist/fuentes/general-sans-600.woff2',
};
const E = {
  monolito: { fondo: '#0a0b0d', tinta: '#f5f6f8', gris: '#9aa0ab', acento: '#8ea2ff', letra: 'geist', titulo: 'geist' },
  obsidiana: { fondo: '#0b1512', tinta: '#f1f5f2', gris: '#9fb3ab', acento: '#45c49b', letra: 'inter', titulo: 'general' },
  editorial: { fondo: '#f5f5f5', tinta: '#1d1d1f', gris: '#55575c', acento: '#08766e', letra: 'chivo', titulo: 'archivo', borde: 1 },
  grabo: { fondo: '#f5f2f2', tinta: '#1b1a17', gris: '#5b5351', acento: '#f94a16', letra: 'hanken', titulo: 'bricolage', borde: 1 },
  noche: { fondo: '#14161f', tinta: '#f5f5f5', gris: '#a3a7b3', acento: '#19b3a6', letra: 'chivo', titulo: 'archivo' },
  abisal: { fondo: '#00131f', tinta: '#f1f8fc', gris: '#9fbccd', acento: '#a6d7f0', letra: 'inter', titulo: 'bodoni' },
  suizo: { fondo: '#ffffff', tinta: '#2e2e30', gris: '#6e6e73', acento: '#ff2400', letra: 'chivo', titulo: 'chivo', borde: 1 },
  tira: { fondo: '#f5f5f7', tinta: '#1d1d1f', gris: '#6e6e73', acento: '#2997ff', letra: 'inter', titulo: 'inter', borde: 1 },
}[CFG.estilo];

const css = `
${Object.entries(fuentes).map(([n, u]) => `@font-face{font-family:${n};src:url(${u})}`).join('')}
*{margin:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;background:transparent;overflow:hidden}
.c{position:absolute;inset:0;border-radius:28px;overflow:hidden;background:${E.fondo};color:${E.tinta};
  font-family:${E.letra},"Microsoft YaHei","PingFang SC",sans-serif;${E.borde ? 'box-shadow:inset 0 0 0 1px rgba(0,0,0,.09);' : ''}}
.d{position:absolute;inset:0}
.t{position:absolute;left:72px;top:0;bottom:0;width:${CFG.ancho || 620}px;display:flex;flex-direction:column;justify-content:center;gap:22px}
.logo{height:${CFG.alto || 56}px;width:auto;align-self:flex-start}
.marca{font-family:${E.titulo};font-weight:800;font-size:44px;letter-spacing:-.02em;line-height:1}
.l{font-family:${E.titulo},"Microsoft YaHei",sans-serif;font-size:${CFG.estilo === 'suizo' ? 30 : 40}px;line-height:1.18;letter-spacing:-.015em;font-weight:${E.titulo === 'bodoni' ? 400 : 600}}
.s{font-size:20px;line-height:1.45;color:${E.gris};max-width:600px}
.up .l,.up .marca{text-transform:uppercase;font-stretch:125%;letter-spacing:-.03em;font-weight:800}
.gr .l{font-size:52px;font-weight:800;letter-spacing:-.03em;line-height:1.05}
.ab .l{font-style:italic}
.w{display:inline-block;white-space:pre}`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

const el = (tag, attrs = {}, padre) => { const n = document.createElementNS(tag.startsWith('svg:') ? 'http://www.w3.org/2000/svg' : 'http://www.w3.org/1999/xhtml', tag.replace('svg:', '')); for (const [k, v] of Object.entries(attrs)) k === 'text' ? (n.textContent = v) : n.setAttribute(k, v); padre?.append(n); return n; };
const card = el('div', { class: 'c' }, document.body);
const decor = el('div', { class: 'd' }, card);
const txt = el('div', { class: 't ' + ({ editorial: 'up', noche: 'up', abisal: 'ab', grabo: 'gr' }[CFG.estilo] || '') }, card);
const logo = CFG.logo ? el('img', { class: 'logo', src: F + CFG.logo }, txt) : el('div', { class: 'marca', text: CFG.marca }, txt);
const linea = el('div', { class: 'l' }, txt);
// Palabras sueltas para entrar escalonadas; en chino, cada carácter.
const piezas = (/[\u3400-\u9fff]/.test(lema) ? lema.match(/[A-Za-z0-9]+[\s\u3000-\u303f\uff00-\uffef]*|.[\u3000-\u303f\uff00-\uffef]*/gu) : lema.split(/(?<= )/)).map((p) => el('span', { class: 'w', text: p }, linea));
const subt = el('div', { class: 's', text: sub || '' }, txt);

// Tiempo
const cl = (x) => Math.min(1, Math.max(0, x));
const p = (t, a, d) => cl((t - a) / d);
const sale = (x) => 1 - Math.pow(1 - x, 4); // como cubic-bezier(.32,.72,0,1)
const io = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const muelle = (x) => (x >= 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(9 * x)); // un rebote corto
const fuera = (t) => 1 - io(p(t, SALIDA, .6));

function entrarTexto(t, a = .5, modo = 'sube') {
  const k = sale(p(t, a, .9)), o = fuera(t);
  logo.style.cssText = `opacity:${k * o};transform:translateY(${(1 - k) * 14}px);filter:blur(${(1 - k) * 6}px)`;
  piezas.forEach((n, i) => {
    const q = sale(p(t, a + .35 + i * (piezas.length > 20 ? .025 : .06), .7));
    n.style.cssText = modo === 'mascara' ? `opacity:${o};clip-path:inset(0 0 ${(1 - q) * 100}% 0);transform:translateY(${(1 - q) * 22}px)`
      : modo === 'tecla' ? `opacity:${(q > .02 ? 1 : 0) * o}` : `opacity:${q * o};transform:translateY(${(1 - q) * 18}px)`;
  });
  const s = sale(p(t, a + 1.1, .8));
  subt.style.cssText = `opacity:${s * o};transform:translateY(${(1 - s) * 10}px)`;
}

// Escenas: cada una arma su decorado y devuelve una función de t.
const escenas = {
  monolito() { // Monad: rejilla fría, disco que se dibuja y las tres luces de los jueces
    const g = el('svg:svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, decor);
    const lineas = [...Array(16)].map((_, i) => el('svg:line', { x1: 640 + i * 44, y1: 0, x2: 640 + i * 44, y2: H, stroke: '#23262c' }, g));
    const brillo = el('svg:circle', { cx: 1010, cy: 200, r: 260, fill: 'url(#b)' }, g);
    g.insertAdjacentHTML('afterbegin', `<defs><radialGradient id="b"><stop offset="0" stop-color="${E.acento}" stop-opacity=".22"/><stop offset="1" stop-color="${E.acento}" stop-opacity="0"/></radialGradient></defs>`);
    const aros = [120, 92, 64].map((r, i) => el('svg:circle', { cx: 1010, cy: 200, r, fill: 'none', stroke: i ? '#2a2f3a' : E.acento, 'stroke-width': i ? 10 : 3, 'stroke-dasharray': 2 * Math.PI * r, transform: 'rotate(-90 1010 200)' }, g));
    const luces = [-46, 0, 46].map((dx) => el('svg:circle', { cx: 1010 + dx, cy: 200, r: 13, fill: '#1b1e24' }, g));
    return (t) => {
      const o = fuera(t);
      lineas.forEach((l, i) => { const k = sale(p(t, .1 + i * .04, .8)); l.setAttribute('y2', H * k); l.style.opacity = o; });
      brillo.style.opacity = sale(p(t, .3, 1.4)) * o;
      aros.forEach((a, i) => { const k = io(p(t, .4 + i * .18, 1.3)); a.setAttribute('stroke-dashoffset', 2 * Math.PI * a.getAttribute('r') * (1 - k)); a.style.opacity = o; });
      luces.forEach((l, i) => { const k = p(t, 2.2 + i * .22, .15); l.setAttribute('fill', k > .5 ? '#ffffff' : '#1b1e24'); l.style.filter = k > .5 ? `drop-shadow(0 0 ${8 * k}px #fff)` : ''; l.style.opacity = o; });
      entrarTexto(t, .45);
    };
  },
  obsidiana() { // Rostra Pro: marco de reconocimiento facial que se cierra, barrido y visto bueno
    const g = el('svg:svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, decor);
    g.insertAdjacentHTML('afterbegin', `<defs><radialGradient id="v" cx=".78" cy=".5" r=".6"><stop offset="0" stop-color="#17302a"/><stop offset="1" stop-color="${E.fondo}"/></radialGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${E.acento}" stop-opacity="0"/><stop offset="1" stop-color="${E.acento}" stop-opacity=".55"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#v)"/>`);
    const cx = 1000, cy = 200, m = 110;
    const esquinas = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => el('svg:path', { fill: 'none', stroke: E.gris, 'stroke-width': 4, 'stroke-linecap': 'round', d: '' }, g));
    const cara = el('svg:ellipse', { cx, cy: cy - 6, rx: 52, ry: 66, fill: 'none', stroke: '#2b4a41', 'stroke-width': 2 }, g);
    const barrido = el('svg:rect', { x: cx - m + 8, width: 2 * m - 16, height: 46, fill: 'url(#s)' }, g);
    const visto = el('svg:path', { d: `M${cx - 26} ${cy + 2} l18 18 l36 -40`, fill: 'none', stroke: E.acento, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': 90 }, g);
    return (t) => {
      const o = fuera(t), k = muelle(p(t, .3, 1.2)), d = m + (1 - k) * 60, ok = p(t, 2.35, .3);
      esquinas.forEach((e, i) => { const [sx, sy] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i]; const x = cx + sx * d, y = cy + sy * d; e.setAttribute('d', `M${x} ${y - sy * 34} L${x} ${y} L${x - sx * 34} ${y}`); e.setAttribute('stroke', ok > .5 ? E.acento : E.gris); e.style.opacity = sale(p(t, .2, .5)) * o; });
      cara.style.opacity = sale(p(t, .6, .6)) * o * (1 - .6 * ok);
      const b = p(t, 1.0, 1.25); barrido.setAttribute('y', cy - m + io(b) * (2 * m - 46)); barrido.style.opacity = (b > 0 && b < 1 ? 1 : 0) * o;
      visto.setAttribute('stroke-dashoffset', 90 * (1 - sale(p(t, 2.4, .5)))); visto.style.opacity = o;
      entrarTexto(t, .5);
    };
  },
  editorial() { // bloques planos que entran y una flecha que cae en la bandeja
    const colores = ['#14161f', '#19b3a6', '#08766e'];
    const bloques = colores.map((c, i) => el('div', { style: `position:absolute;right:0;top:${70 + i * 92}px;height:72px;background:${c}` }, decor));
    const g = el('svg:svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: 'position:absolute;inset:0' }, decor);
    const flecha = el('svg:path', { d: 'M0 -70 V20 M-34 -14 L0 20 L34 -14', fill: 'none', stroke: '#f5f5f5', 'stroke-width': 14, 'stroke-linecap': 'square' }, g);
    return (t) => {
      const o = fuera(t);
      bloques.forEach((b, i) => { const k = io(p(t, .15 + i * .14, .9)); b.style.width = `${(380 - i * 70) * k}px`; b.style.opacity = o; });
      const k = muelle(p(t, 1.2, 1)); flecha.setAttribute('transform', `translate(${1150} ${110 + k * 50})`); flecha.style.opacity = p(t, 1.2, .2) * o;
      entrarTexto(t, .4, 'mascara');
    };
  },
  grabo() { // Grabo: cae un punto, se abre su ranura y las fotos bajan por ella al disco
    const d = 320, x = 850, y = 40, u = d / 88, ranura = y + 56 * u, alto = 11 * u; // misma proporción que el símbolo
    const punto = el('div', { style: `position:absolute;left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:${E.acento}` }, decor);
    const corte = el('div', { style: `position:absolute;left:${x - 4}px;width:${d + 8}px;background:${E.fondo}` }, decor);
    const caja = el('div', { style: `position:absolute;left:${x - 40}px;top:0;width:${d + 80}px;height:${ranura}px;overflow:hidden` }, decor);
    const fotos = CFG.fotos.map((f) => el('img', { src: F + f, style: 'position:absolute;left:64px;width:272px;height:153px;object-fit:cover;border-radius:14px;box-shadow:0 10px 26px rgba(27,26,23,.3)' }, caja));
    return (t) => {
      const o = fuera(t), k = muelle(p(t, .1, 1.1)), a = alto * sale(p(t, .8, .5));
      punto.style.transform = `translateY(${(1 - k) * -400}px)`; punto.style.opacity = o;
      corte.style.top = `${ranura}px`; corte.style.height = `${a}px`;
      fotos.forEach((f, i) => { const b = 1.4 + i * 1.9; f.style.top = `${-190 + 240 * sale(p(t, b, .7)) + 200 * io(p(t, b + 1.15, .6))}px`; f.style.opacity = o; });
      entrarTexto(t, .4);
    };
  },
  noche() { // claude-skills: abanico de tarjetas con los nombres de las skills
    const nombres = CFG.cartas;
    const cartas = nombres.map((n, i) => { const c = el('div', { style: `position:absolute;left:${750 + i * 72}px;top:90px;width:200px;height:220px;border-radius:16px;background:${i % 2 ? '#1d2030' : '#232738'};box-shadow:-14px 18px 40px rgba(0,0,0,.4),inset 0 0 0 1px rgba(255,255,255,.07);font:800 20px/1 archivo;font-stretch:125%;letter-spacing:-.01em;text-transform:uppercase;transform-origin:50% 120%;color:${i === nombres.length - 1 ? E.acento : '#f5f5f5'}` }, decor);
      el('span', { text: n, style: 'position:absolute;left:18px;bottom:18px;writing-mode:vertical-rl;transform:rotate(180deg)' }, c); return c; });
    return (t) => {
      const o = fuera(t);
      cartas.forEach((c, i) => { const k = muelle(p(t, .3 + i * .12, 1.1)), a = (i - (cartas.length - 1) / 2) * 5 * k; c.style.transform = `translateY(${(1 - sale(p(t, .3 + i * .12, .6))) * 60}px) rotate(${a}deg)`; c.style.opacity = sale(p(t, .3 + i * .12, .4)) * o; });
      entrarTexto(t, .4, 'mascara');
    };
  },
  abisal() { // YouTube2MD: profundidad azul, panel de vidrio donde se escribe el Markdown y partículas que suben
    el('div', { style: `position:absolute;inset:0;background:radial-gradient(ellipse 60% 90% at 80% 40%,#003d63 0%,${E.fondo} 70%)` }, decor);
    const puntos = [...Array(22)].map((_, i) => el('div', { style: `position:absolute;width:${2 + (i % 3)}px;height:${2 + (i % 3)}px;border-radius:50%;background:${E.acento}` }, decor));
    const panel = el('div', { style: 'position:absolute;left:820px;top:70px;width:380px;height:260px;border-radius:20px;background:rgba(0,36,58,.45);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);backdrop-filter:blur(14px);padding:28px 30px;font:500 15px/1 "geist",monospace' }, decor);
    const filas = [['# ', 150], ['', 290], ['', 250], ['- ', 210], ['- ', 240], ['- ', 180]].map(([m, w], i) => { const f = el('div', { style: 'display:flex;align-items:center;gap:8px;height:26px;margin-bottom:8px' }, panel); el('span', { text: m, style: `color:${E.acento};width:${m ? 16 : 0}px` }, f); return [el('div', { style: `height:${i ? 9 : 14}px;border-radius:5px;background:${i ? 'rgba(241,248,252,.32)' : E.tinta}` }, f), w]; });
    return (t) => {
      const o = fuera(t), k = sale(p(t, .3, 1.1));
      panel.style.cssText += `;opacity:${k * o};transform:translateY(${(1 - k) * 24}px) scale(${.97 + .03 * k})`;
      filas.forEach(([b, w], i) => { b.style.width = `${w * io(p(t, .9 + i * .22, .55))}px`; });
      // shortcut: las partículas se quedan quietas en la pausa para que el APNG pese poco
      puntos.forEach((d, i) => { const v = Math.min(t, 4); d.style.cssText += `;left:${(i * 173) % 1240 + 20}px;top:${(380 - ((i * 97 + v * (14 + i % 5 * 6)) % 400))}px;opacity:${.25 * sale(p(t, i * .05, 1)) * o}`; });
      entrarTexto(t, .5);
    };
  },
  suizo() { // Portafolio: retícula que se traza, índices en mono y un único cuadrado rojo que encaja
    const cols = [...Array(13)].map((_, i) => el('div', { style: `position:absolute;left:${72 + i * 94.7}px;top:0;width:1px;background:#e6e6e6` }, decor));
    const idx = ['01', '02', '03', '04'].map((n, i) => el('div', { text: n, style: `position:absolute;top:28px;left:${830 + i * 94.7}px;font:400 12px chivo;color:${E.gris}` }, decor));
    const rojo = el('div', { style: `position:absolute;width:94px;height:94px;background:${E.acento}` }, decor);
    return (t) => {
      const o = fuera(t);
      cols.forEach((c, i) => { c.style.height = `${H * io(p(t, i * .045, .9))}px`; c.style.opacity = o; });
      idx.forEach((n, i) => (n.style.opacity = (p(t, 1 + i * .12, .1) > 0 ? 1 : 0) * o));
      const k = io(p(t, 1.1, 1.1)); rojo.style.left = `${1300 - (1300 - 1020) * k}px`; rojo.style.top = `${153}px`; rojo.style.opacity = o;
      entrarTexto(t, .5, 'tecla');
    };
  },
  tira() { // Apple Rebuilt: calma, un teléfono que sube con muelle y un brillo que cruza
    el('div', { style: 'position:absolute;inset:0;background:radial-gradient(ellipse 50% 80% at 82% 60%,rgba(41,151,255,.18),transparent 70%)' }, decor);
    const tel = el('div', { style: 'position:absolute;left:930px;top:60px;width:180px;height:370px;border-radius:38px;background:linear-gradient(160deg,#ffffff,#e8e8ed);box-shadow:0 30px 60px rgba(0,0,0,.14),inset 0 0 0 1px rgba(0,0,0,.08);overflow:hidden' }, decor);
    const pant = el('div', { style: 'position:absolute;inset:10px;border-radius:30px;background:linear-gradient(170deg,#2997ff,#0a3d8f 70%,#1d1d1f)' }, tel);
    const luz = el('div', { style: 'position:absolute;top:-40%;width:60px;height:180%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:rotate(18deg)' }, tel);
    return (t) => {
      const o = fuera(t), k = muelle(p(t, .3, 1.4));
      tel.style.transform = `translateY(${(1 - k) * 120}px)`; tel.style.opacity = sale(p(t, .3, .5)) * o;
      pant.style.opacity = sale(p(t, .8, .9));
      luz.style.left = `${-80 + 340 * io(p(t, 1.6, 1.1))}px`;
      entrarTexto(t, .55);
    };
  },
  ondas() { // Sonidos privados: forma de onda en cobalto que sube por bandas
    const n = 44, barras = [...Array(n)].map((_, i) => el('div', { style: `position:absolute;left:${760 + i * 10.5}px;width:6px;border-radius:3px;background:${E.acento}` }, decor));
    return (t) => {
      const o = fuera(t), u = Math.min(t, 3.4);
      barras.forEach((b, i) => { const k = sale(p(t, .2 + i * .02, .8)); const h = (40 + 120 * Math.abs(Math.sin(i * .55 + u * 2.2) * Math.cos(i * .21 - u))) * k + 4; b.style.cssText += `;height:${h}px;top:${200 - h / 2}px;opacity:${(.35 + .65 * k) * o}`; });
      entrarTexto(t, .45);
    };
  },
};
const paso = escenas[CFG.escena || CFG.estilo]();
window.DUR = DUR;
window.render = (t) => paso(Math.min(t, DUR));
window.listo = Promise.all([document.fonts.ready, logo.decode?.().catch(() => {})]).then(() => window.render(0));
