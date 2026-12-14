#!/usr/bin/env python3
"""Full brand manual from one JSON file: python manual.py brand.json OUTDIR

Writes logo/ (logotipo, isotipo, imagotipo, isologo), paleta/, iconos/, ilustraciones/, patrones/,
foto/, aplicaciones/, imagenes/ and manual/manual-{es,en,zh}.pdf. See references/full-manual.md.
"""
import io, json, shutil, subprocess, sys, tempfile
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

sys.path.insert(0, str(Path(__file__).parent))
from colorlib import contrast_ratio  # noqa: E402

LANGS = ("es", "en", "zh")
CHROME = next((p for p in (shutil.which("chrome"), r"C:\Program Files\Google\Chrome\Application\chrome.exe",
                           "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
                           shutil.which("google-chrome")) if p and Path(p).exists()), None)

# 24×24 line icons, drawn with the brand stroke
ICONS = {
    "home": "M3 11l9-8 9 8M5 10v10h14V10", "search": "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM15 15l6 6",
    "download": "M12 3v12M7 10l5 5 5-5M4 20h16", "user": "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 4-6 8-6s8 2 8 6",
    "camera": "M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",
    "lock": "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4", "check": "M4 12l5 5L20 6", "alert": "M12 3l10 18H2zM12 10v5M12 18v.5",
    "image": "M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M15 8h.5", "video": "M3 6h12v12H3zM15 10l6-4v12l-6-4",
    "chart": "M4 20V10M10 20V4M16 20v-7M21 20H3", "card": "M3 6h18v12H3zM3 10h18M6 15h4",
    "settings": "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4", "mail": "M3 5h18v14H3zM3 6l9 7 9-7",
    "link": "M10 14l4-4M8 11l-3 3a4 4 0 0 0 6 6l3-3M16 13l3-3a4 4 0 0 0-6-6l-3 3",
    "calendar": "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4",
}

T = {
    "es": dict(manual="Manual de marca", esencia="Esencia", voz="Voz", logotipo="Logotipo", isotipo="Isotipo",
               imagotipo="Imagotipo", isologo="Isologo", d_logotipo="Solo el nombre. Para espacios horizontales donde la marca ya se reconoce.",
               d_isotipo="Solo el símbolo. Avatares, favicon, icono de app.", d_imagotipo="Símbolo y nombre separables. Es la firma principal.",
               d_isologo="Símbolo y nombre integrados en una sola pieza que no se separa. Sellos, merchandising y señalética.",
               construccion="Área de respeto y tamaño mínimo", respeto="Deja libre alrededor al menos 1/4 de la altura del símbolo.",
               minimo="Mínimo: isotipo 16 px / 6 mm; imagotipo 96 px / 25 mm.", usos="Usos incorrectos",
               mal=["No deformar", "No rotar", "No cambiar colores", "No usar sin contraste"],
               color="Paleta de colores", contraste="Contraste medido (WCAG 2.1)", tipo="Tipografías", titulos="Títulos",
               texto="Texto", datos="Datos y código", iconos="Iconografía", d_iconos="Rejilla 24 px, trazo 1.8 px, sin relleno, un color.",
               ilus="Ilustraciones", d_ilus="Geométricas y planas, construidas con el símbolo y la paleta. Sin degradados decorativos.",
               patrones="Patrones y texturas", d_patrones="Repeticiones del símbolo para fondos, empaques y cierres. Nunca detrás de texto pequeño.",
               foto="Estilo fotográfico", apps="Aplicaciones de marca", paleta="Paleta", fin="Una marca, una voz."),
    "en": dict(manual="Brand guidelines", esencia="Essence", voz="Voice", logotipo="Wordmark", isotipo="Symbol",
               imagotipo="Combination mark", isologo="Emblem", d_logotipo="The name alone. For horizontal spaces where the brand is already known.",
               d_isotipo="The symbol alone. Avatars, favicon, app icon.", d_imagotipo="Symbol and name, separable. The primary signature.",
               d_isologo="Symbol and name locked into one piece that is never split. Seals, merchandise, signage.",
               construccion="Clear space and minimum size", respeto="Keep at least 1/4 of the symbol height free on every side.",
               minimo="Minimum: symbol 16 px / 6 mm; combination mark 96 px / 25 mm.", usos="Misuse",
               mal=["Do not stretch", "Do not rotate", "Do not recolour", "Do not drop contrast"],
               color="Colour palette", contraste="Measured contrast (WCAG 2.1)", tipo="Typography", titulos="Headings",
               texto="Body", datos="Data and code", iconos="Iconography", d_iconos="24 px grid, 1.8 px stroke, no fill, one colour.",
               ilus="Illustrations", d_ilus="Flat and geometric, built from the symbol and palette. No decorative gradients.",
               patrones="Patterns and textures", d_patrones="Repeats of the symbol for backgrounds, packaging and end frames. Never behind small text.",
               foto="Photography style", apps="Brand applications", paleta="Palette", fin="One brand, one voice."),
    "zh": dict(manual="品牌手册", esencia="品牌内核", voz="语气", logotipo="字标", isotipo="图形标",
               imagotipo="组合标", isologo="徽章标", d_logotipo="仅名称。用于品牌已被认知的横向空间。",
               d_isotipo="仅图形。头像、网站图标、应用图标。", d_imagotipo="图形与名称可分开使用，是主要签名。",
               d_isologo="图形与名称融为一体、不可拆分。用于印章、周边与标识系统。",
               construccion="安全空间与最小尺寸", respeto="四周至少保留图形高度四分之一的空白。",
               minimo="最小尺寸：图形标 16 px / 6 mm；组合标 96 px / 25 mm。", usos="错误用法",
               mal=["请勿拉伸", "请勿旋转", "请勿改色", "请勿降低对比"],
               color="色彩", contraste="实测对比度（WCAG 2.1）", tipo="字体", titulos="标题",
               texto="正文", datos="数据与代码", iconos="图标系统", d_iconos="24 px 网格，1.8 px 线宽，无填充，单色。",
               ilus="插画", d_ilus="扁平几何，由图形标与品牌色构成。不使用装饰性渐变。",
               patrones="图案与纹理", d_patrones="图形标的重复排列，用于背景、包装与片尾。不置于小字之后。",
               foto="摄影风格", apps="品牌应用", paleta="色板", fin="一个品牌，一种声音。"),
}


def outline(font_path, text, wght=None, tracking=0.0):
    """Name as SVG path data, cap height = 100. Returns (svg_group, width)."""
    font = TTFont(font_path)
    if "fvar" in font:
        axes = {a.axisTag: a.defaultValue for a in font["fvar"].axes}
        if "wght" in axes and wght:
            axes["wght"] = wght
        font = instancer.instantiateVariableFont(font, axes)
    glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
    cap = BoundsPen(glyphs)
    glyphs[cmap[ord("H")]].draw(cap)
    s = 100 / cap.bounds[3]
    x, paths = 0, []
    for ch in text:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(pen)
        if pen.getCommands():
            paths.append(f'<path transform="translate({x:.1f} 100) scale({s:.5f} {-s:.5f})" d="{pen.getCommands()}"/>')
        x += glyphs[name].width * s + tracking * 100
    return "".join(paths), x - tracking * 100


class Brand:
    def __init__(self, cfg, base):
        self.c = cfg
        self.base = base
        col = {k["role"]: k["hex"] for k in cfg["colors"]}
        self.ink, self.paper, self.accent, self.dark = col["ink"], col["paper"], col["accent"], col["dark"]
        self.name = cfg["name"]
        self.fonts = {k: (base / v).resolve() for k, v in cfg["fonts"].items() if k in ("display", "text", "mono")}
        self.word, self.ww = outline(self.fonts["display"], cfg.get("wordmark", self.name), cfg.get("wordmark_weight"),
                                     cfg.get("tracking", 0))

    def sym(self, x, y, size, ink=None, accent=None, ground=None):
        """Symbol drawn on a 128 grid; {ink} {accent} {ground} are swapped per variant."""
        s = self.c["symbol"].format(ink=ink or "#ffffff", accent=accent or self.accent, ground=ground or self.dark)
        return f'<g transform="translate({x} {y}) scale({size / 128})">{s}</g>'

    def wordmark(self, x, y, h, fill):
        return f'<g transform="translate({x} {y}) scale({h / 100})" fill="{fill}">{self.word}</g>'

    @staticmethod
    def svg(w, h, body, bg=None):
        rect = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">{rect}{body}</svg>'

    # --- the four logo forms ---------------------------------------------------------------
    def logos(self):
        out = {}
        for suf, ink, sym_kw in (("", self.ink, {}), ("-negativo", self.paper, {}),
                                 ("-mono", self.ink, dict(ink=self.paper, accent=self.paper, ground=self.ink))):
            ww = self.ww * 0.6
            out["logotipo" + suf] = self.svg(ww + 24, 84, self.wordmark(12, 12, 60, ink))
            out["isotipo" + suf] = self.svg(128, 128, self.sym(0, 0, 128, **sym_kw))
            out["imagotipo" + suf] = self.svg(96 + 28 + ww + 16, 96, self.sym(0, 0, 96, **sym_kw) + self.wordmark(124, 26, 44, ink))
            vw = max(ww * 0.8, 160) + 24
            out["imagotipo-vertical" + suf] = self.svg(vw, 200, self.sym((vw - 128) / 2, 0, 128, **sym_kw)
                                                       + self.wordmark((vw - ww * 0.8) / 2, 150, 35.2, ink))
        # isologo: a badge, symbol and name never separate
        h = min(36.0, 300 / self.ww * 100)
        w = self.ww * h / 100
        for suf, ground, ink in (("", self.dark, "#ffffff"), ("-negativo", self.paper, self.ink)):
            body = (f'<circle cx="200" cy="200" r="198" fill="{ground}"/><circle cx="200" cy="200" r="182" fill="none" stroke="{self.accent}" stroke-width="4"/>'
                    + self.sym(128, 72, 144, ground=ground, ink=ink)
                    + self.wordmark(200 - w / 2, 250, h, ink)
                    + f'<path d="M140 320H260" stroke="{self.accent}" stroke-width="6" stroke-linecap="round"/>')
            out["isologo" + suf] = self.svg(400, 400, body)
        return out

    def icons(self, color):
        return {n: self.svg(24, 24, f'<path d="{d}" fill="none" stroke="{color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')
                for n, d in ICONS.items()}

    def patterns(self):
        def tile(bg, sym_kw, op):
            body = self.sym(16, 16, 64, **sym_kw) + self.sym(112, 112, 64, **sym_kw)
            defs = f'<defs><pattern id="p" width="192" height="192" patternUnits="userSpaceOnUse"><g opacity="{op}">{body}</g></pattern></defs>'
            return self.svg(1152, 576, defs + '<rect width="1152" height="576" fill="url(#p)"/>', bg)
        lines = "".join(f'<circle cx="0" cy="576" r="{r}" fill="none" stroke="{self.accent}" stroke-width="2" opacity=".45"/>' for r in range(60, 1300, 46))
        return {"patron-oscuro": tile(self.dark, {}, .35), "patron-claro": tile(self.paper, {}, .22),
                "textura-ondas": self.svg(1152, 576, lines, self.dark)}

    def illustrations(self):
        a, d, p = self.accent, self.dark, self.paper
        card = lambda x, y, w, h, f: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="20" fill="{f}"/>'
        bar = lambda x, y, w, f, o=1: f'<rect x="{x}" y="{y}" width="{w}" height="14" rx="7" fill="{f}" opacity="{o}"/>'
        one = (card(70, 60, 460, 300, d) + self.sym(236, 90, 128) + bar(180, 260, 240, p, .9) + bar(220, 292, 160, p, .4)
               + f'<circle cx="530" cy="70" r="36" fill="{a}"/><path d="M514 70l12 12 20-22" stroke="{d}" stroke-width="7" fill="none" stroke-linecap="round"/>')
        two = "".join(card(60 + i * 170, 110 - i * 25, 150, 210 + i * 25, d if i == 1 else "#ffffff")
                      + f'<circle cx="{135 + i * 170}" cy="{180 - i * 25}" r="34" fill="{a}" opacity="{.45 + .27 * i}"/>'
                      + bar(85 + i * 170, 240 - i * 10, 100, p if i == 1 else d, .5) for i in range(3))
        three = (f'<circle cx="300" cy="210" r="170" fill="{a}" opacity=".18"/><circle cx="300" cy="210" r="112" fill="{a}" opacity=".3"/>'
                 + self.sym(212, 122, 176) + "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{d}"/>' for x, y, r in ((96, 90, 12), (512, 130, 18), (480, 340, 10), (120, 320, 16))))
        return {n: self.svg(600, 420, body, p) for n, body in (("exito", one), ("progreso", two), ("foco", three))}

    def applications(self, lang):
        d, p, a, ink = self.dark, self.paper, self.accent, self.ink
        tag, site = self.c["tagline"][lang], self.c["url"]
        ww = self.ww
        word = lambda x, y, h, f: self.wordmark(x, y, h, f)
        txt = lambda x, y, s, size, f, anchor="start": f'<text x="{x}" y="{y}" font-family="BrandText, Microsoft YaHei" font-size="{size}" fill="{f}" text-anchor="{anchor}">{s}</text>'
        fit = lambda h, maxw: min(h, maxw / ww * 100)
        out = {}
        h = fit(38, 320)
        out["tarjeta"] = self.svg(1050, 600, self.sym(70, 70, 120) + word(70, 260, h, "#fff") + txt(72, 350, tag, 30, "#ffffffcc")
                                  + txt(72, 530, site, 26, a) + f'<rect x="1020" width="30" height="600" fill="{a}"/>', d)
        out["avatar"] = self.svg(600, 600, f'<circle cx="300" cy="300" r="300" fill="{d}"/>' + self.sym(150, 150, 300))
        out["icono-app"] = self.svg(512, 512, f'<rect width="512" height="512" rx="112" fill="{d}"/>' + self.sym(96, 96, 320))
        h = fit(84, 760)
        out["portada-social"] = self.svg(1500, 500, self.sym(90, 130, 240) + word(390, 160, h, ink) + txt(392, 320, tag, 36, ink)
                                         + f'<rect y="480" width="1500" height="20" fill="{a}"/>', p)
        shirt = "M200 60L90 110 40 230 120 265 140 215V560H460V215L480 265 560 230 510 110 400 60C380 110 220 110 200 60Z"
        out["camiseta"] = self.svg(600, 600, f'<path d="{shirt}" fill="{d}"/>' + self.sym(240, 180, 120)
                                   + word(300 - ww * fit(28, 220) / 200, 330, fit(28, 220), "#fff"), p)
        h = fit(56, 520)
        out["senaletica"] = self.svg(900, 600, f'<rect x="80" y="60" width="740" height="480" rx="24" fill="{d}"/>' + self.sym(370, 110, 160)
                                     + word(450 - ww * h / 200, 320, h, "#fff") + txt(450, 470, tag, min(30, int(660 / (len(tag) * 0.62))), "#ffffffcc", "middle"), "#c9cbd0")
        return out


def shoot(html, out, w, h, pdf=False):
    """Render an HTML string with headless Chrome."""
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        src = Path(tmp) / "p.html"
        src.write_text(html, encoding="utf-8")
        flag = [f"--print-to-pdf={out}", "--no-pdf-header-footer"] if pdf else [f"--screenshot={out}", f"--window-size={w},{h}", "--hide-scrollbars",
                                                                                "--default-background-color=00000000"]
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", f"--user-data-dir={tmp}/u", "--allow-file-access-from-files",
                        "--virtual-time-budget=4000", *flag, src.as_uri()], check=True, capture_output=True, timeout=180)
    assert Path(out).stat().st_size > 1000, out


def faces(b):
    name = {"display": "BrandDisplay", "text": "BrandText", "mono": "BrandMono"}
    return "".join(f"@font-face{{font-family:{name[k]};src:url('{v.as_uri()}');font-weight:100 900}}" for k, v in b.fonts.items())


def manual_html(b, lang, files):
    t, c = T[lang], b.c
    img = lambda p, style="": f'<img src="{(files / p).as_uri()}" style="{style}">'
    pages = []

    def page(title, body, dark=False, lead=""):
        n = len(pages) + 1
        pages.append(f'<section class="{"dk" if dark else ""}"><header><h2>{title}</h2><p>{lead}</p></header>{body}'
                     f'<footer><span>{b.name} · {t["manual"]}</span><span>{n:02d}</span></footer></section>')

    pages.append(f'<section class="dk cover">{img("logo/isotipo.svg", "width:230px")}<h1>{b.name}</h1><p>{c["tagline"][lang]}</p>'
                 f'<small>{t["manual"]} · 2026</small></section>')
    page(t["esencia"], f'<div class="two"><div><h3>{c["essence"][lang]}</h3></div><div><h4>{t["voz"]}</h4><ul>'
         + "".join(f"<li>{v}</li>" for v in c["voice"][lang]) + "</ul></div></div>")
    for key, src in (("logotipo", "logo/logotipo"), ("isotipo", "logo/isotipo"), ("imagotipo", "logo/imagotipo"), ("isologo", "logo/isologo")):
        size = "max-height:420px;max-width:600px;width:100%" if key != "isotipo" else "width:300px"
        page(t[key], f'<div class="two"><figure class="light">{img(src + ".svg", size)}</figure>'
             f'<figure class="night">{img(src + "-negativo.svg", size)}</figure></div>', lead=t["d_" + key])
    page(t["construccion"], f'<div class="two"><figure class="light"><div style="padding:64px;outline:2px dashed {b.accent};outline-offset:0">'
         f'<div style="outline:1px solid {b.accent}">{img("logo/isotipo.svg", "width:256px;display:block")}</div></div></figure>'
         f'<figure class="light" style="gap:48px">{img("logo/isotipo.svg", "width:16px")}{img("logo/isotipo.svg", "width:32px")}{img("logo/imagotipo.svg", "width:96px")}</figure></div>',
         lead=f'{t["respeto"]} {t["minimo"]}')
    bad = ["transform:scaleX(1.6) scaleX(.9)", "transform:rotate(-18deg)", "filter:hue-rotate(140deg) saturate(3)", "opacity:.14"]
    page(t["usos"], '<div class="four">' + "".join(
        f'<div><figure class="light">{img("logo/imagotipo.svg", "width:220px;" + s)}<i>✕</i></figure><p>{m}</p></div>' for s, m in zip(bad, t["mal"])) + "</div>")
    chips = "".join(f'<div style="background:{k["hex"]};color:{"#fff" if contrast_ratio(k["hex"], "#ffffff") > contrast_ratio(k["hex"], "#000000") else "#000"}">'
                    f'<b>{k["name"]}</b><span>{k["hex"].upper()}<br>RGB {" ".join(str(int(k["hex"][i:i + 2], 16)) for i in (1, 3, 5))}</span></div>' for k in c["colors"])
    rows = "".join(f'<span style="background:{bg};color:{fg}">Aa {contrast_ratio(fg, bg):.2f}:1 {"AA" if contrast_ratio(fg, bg) >= 4.5 else ("AA ≥24px" if contrast_ratio(fg, bg) >= 3 else "✕")}</span>'
                   for fg, bg in ((b.ink, b.paper), ("#ffffff", b.dark), (b.accent, b.dark), (b.accent, b.paper)))
    page(t["color"], f'<div class="chips">{chips}</div><h4>{t["contraste"]}</h4><div class="contrast">{rows}</div>')
    abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789"
    page(t["tipo"], '<div class="three">' + "".join(
        f'<div><h4>{t[lab]} · {c["fonts"]["names"][key]}</h4><div style="font-family:{fam}"><div class="aa">Aa</div><p>{abc}</p></div></div>'
        for key, fam, lab in (("display", "BrandDisplay", "titulos"), ("text", "BrandText", "texto"), ("mono", "BrandMono", "datos")) if key in b.fonts) + "</div>")
    page(t["iconos"], '<div class="icons">' + "".join(f'<div>{img(f"iconos/{n}.svg")}<span>{n}</span></div>' for n in ICONS) + "</div>", lead=t["d_iconos"])
    page(t["ilus"], '<div class="three">' + "".join(img(f"ilustraciones/{n}.svg", "width:100%;border-radius:14px;box-shadow:0 0 0 1px #0002") for n in ("exito", "progreso", "foco")) + "</div>", lead=t["d_ilus"])
    page(t["patrones"], '<div class="three">' + "".join(img(f"patrones/{n}.svg", "width:100%;border-radius:14px;box-shadow:0 0 0 1px #0002") for n in ("patron-oscuro", "patron-claro", "textura-ondas")) + "</div>", lead=t["d_patrones"])
    ph = c["photo"][lang]
    samples = "".join(f'<figure class="photo"><img src="{(b.base / s).resolve().as_uri()}" style="{f}"></figure>'
                      for s, f in zip(c["photo"]["samples"], ["", "filter:grayscale(1) contrast(1.1)", ""]))
    page(t["foto"], f'<ul class="rules">{"".join(f"<li>{r}</li>" for r in ph)}</ul><div class="three">{samples}</div>')
    shots = lambda names: "".join(img(f"aplicaciones/{n}-{lang}.png", "max-width:100%;max-height:100%;border-radius:12px;box-shadow:0 14px 40px #0003") for n in names)
    page(t["apps"], f'<div class="apps">{shots(["tarjeta", "avatar", "icono-app", "portada-social"])}</div>')
    page(t["apps"], f'<div class="apps">{shots(["camiseta", "senaletica"])}</div>')
    pages.append(f'<section class="dk cover">{img("logo/isologo-negativo.svg", "width:360px")}<p>{t["fin"]}</p><small>{c["url"]}</small></section>')
    css = f"""{faces(b)}
@page{{size:1600px 1000px;margin:0}} *{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:BrandText,'Microsoft YaHei',sans-serif;color:{b.ink};-webkit-print-color-adjust:exact;print-color-adjust:exact}}
section{{width:1600px;height:999px;overflow:hidden;background:{b.paper};padding:80px 90px;position:relative;page-break-after:always;display:flex;flex-direction:column;gap:36px}}
.dk{{background:{b.dark};color:#fff}} .cover{{align-items:flex-start;justify-content:center}}
h1,h2,h3,.aa,.chips b{{font-family:BrandDisplay,'Microsoft YaHei';font-weight:{c.get("wordmark_weight") or 800}}}
h1{{font-size:150px;line-height:1}} .cover p{{font-size:40px;opacity:.85}} .cover small{{font-size:20px;letter-spacing:.2em;color:{b.accent}}}
h2{{font-size:62px}} header p{{font-size:24px;margin-top:12px;opacity:.75}} h3{{font-size:52px;line-height:1.2}}
h4{{font-size:17px;letter-spacing:.18em;text-transform:uppercase;margin-bottom:20px;opacity:.7}}
ul{{font-size:28px;line-height:1.9;padding-left:28px}} footer{{position:absolute;left:90px;right:90px;bottom:36px;display:flex;justify-content:space-between;font-size:15px;opacity:.55}}
.two,.three,.four{{display:grid;grid-template-columns:repeat(2,1fr);gap:32px;flex:1;min-height:0;padding-bottom:30px;align-content:start}}
.three{{grid-template-columns:repeat(3,1fr)}} .four{{grid-template-columns:repeat(4,1fr)}}
figure{{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:18px;height:620px;position:relative}}
.four figure{{height:380px;overflow:hidden}} .four p{{font-size:24px;margin-top:18px}} .four i{{position:absolute;right:20px;top:14px;font:400 36px sans-serif;color:#d63b2f}}
.light{{background:#fff;box-shadow:inset 0 0 0 1px #0000001a}} .night{{background:{b.dark}}}
.chips{{display:grid;grid-template-columns:repeat({len(c["colors"])},1fr);height:440px;border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px #0002}}
.chips div{{display:flex;flex-direction:column;justify-content:flex-end;padding:28px;gap:12px}} .chips b{{font-size:30px}} .chips span{{font:18px/1.6 BrandMono,monospace}}
.contrast{{display:flex;gap:20px}} .contrast span{{padding:28px 34px;border-radius:14px;font-size:26px;box-shadow:0 0 0 1px #0002}}
.aa{{font-size:200px;line-height:1.1}} .three p{{font-size:26px;line-height:1.7;word-break:break-all}}
.icons{{display:grid;grid-template-columns:repeat(8,1fr);gap:24px}} .icons div{{background:#fff;border-radius:16px;height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;box-shadow:inset 0 0 0 1px #0000001a}}
.icons img{{width:72px;height:72px}} .icons span{{font:14px BrandMono,monospace;opacity:.6}}
.rules{{font-size:24px;line-height:1.7}} .photo{{height:420px;overflow:hidden;background:{b.dark}}} .photo img{{width:100%;height:100%;object-fit:cover;object-position:center}}
.apps{{display:flex;flex-wrap:wrap;gap:30px;align-content:center;justify-content:center;align-items:center;flex:1;min-height:0;padding-bottom:40px}} .apps img{{height:280px}}
"""
    return f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><style>{css}</style><body>{"".join(pages)}</body></html>'


def readme_images(b, out):
    for lang in LANGS:
        t, c = T[lang], b.c
        head = f'<!doctype html><meta charset="utf-8"><style>{faces(b)}*{{margin:0;padding:0;box-sizing:border-box}}body{{font-family:BrandText,"Microsoft YaHei";overflow:hidden}}b,h1,h2{{font-family:BrandDisplay,"Microsoft YaHei";font-weight:{c.get("wordmark_weight") or 800}}}</style>'
        logo = (out / "logo/imagotipo-negativo.svg").as_uri()
        pat = (out / "patrones/patron-oscuro.svg").as_uri()
        cover = (head + f'<body style="width:1800px;height:900px;background:{b.dark};color:#fff;position:relative">'
                 f'<div style="position:absolute;right:0;top:0;width:760px;height:900px;background:url({pat});background-size:1152px"></div>'
                 f'<div style="position:absolute;left:110px;top:170px"><img src="{logo}" style="height:130px;max-width:900px;object-position:left">'
                 f'<h1 style="font-size:84px;line-height:1.15;margin-top:80px;max-width:1000px">{c["tagline"][lang]}</h1>'
                 f'<p style="font-size:30px;line-height:1.5;margin-top:40px;max-width:900px;opacity:.75">{c["essence"][lang]}</p></div>'
                 f'<div style="position:absolute;left:0;bottom:0;width:1800px;height:14px;background:{b.accent}"></div>')
        shoot(cover, out / f"imagenes/marca-portada-{lang}.png", 1800, 900)
        w = 1600 // len(c["colors"])
        cells = "".join(f'<div style="position:absolute;left:{i * w}px;top:0;width:{w}px;height:640px;background:{k["hex"]};color:{"#fff" if contrast_ratio(k["hex"], "#ffffff") > 4 else "#000"};padding:36px">'
                        f'<p style="font-size:18px;letter-spacing:.18em;opacity:.7">{t["paleta"].upper()}</p><b style="position:absolute;left:36px;bottom:86px;font-size:34px">{k["name"]}</b>'
                        f'<p style="position:absolute;left:36px;bottom:40px;font:22px BrandMono,monospace">{k["hex"].upper()}</p></div>' for i, k in enumerate(c["colors"]))
        shoot(head + f'<body style="width:1600px;height:640px">{cells}', out / f"imagenes/marca-paleta-{lang}.png", 1600, 640)


def build(cfg_path, out):
    cfg_path, out = Path(cfg_path).resolve(), Path(out).resolve()
    b = Brand(json.loads(cfg_path.read_text(encoding="utf-8")), cfg_path.parent)
    assert CHROME, "Chrome not found"
    for d in ("logo", "iconos", "ilustraciones", "patrones", "aplicaciones", "imagenes", "manual"):
        (out / d).mkdir(parents=True, exist_ok=True)
    for folder, items in (("logo", b.logos()), ("iconos", b.icons(b.ink)), ("ilustraciones", b.illustrations()), ("patrones", b.patterns())):
        for n, s in items.items():
            (out / folder / f"{n}.svg").write_text(s, encoding="utf-8")
    for n in ("logotipo", "isotipo", "imagotipo", "isologo"):
        svg = (out / "logo" / f"{n}.svg").read_text(encoding="utf-8")
        w, h = (int(svg.split(f'{k}="')[1].split('"')[0]) for k in ("width", "height"))
        scale = 4
        shoot(f'<style>body{{margin:0}}</style>' + svg.replace(f'width="{w}" height="{h}"', f'width="{w * scale}" height="{h * scale}"'),
              out / "logo" / f"{n}.png", w * scale, h * scale)
    for lang in LANGS:
        for n, svg in b.applications(lang).items():
            w, h = (int(svg.split(f'{k}="')[1].split('"')[0]) for k in ("width", "height"))
            shoot(f'<style>{faces(b)}body{{margin:0}}</style>{svg}', out / "aplicaciones" / f"{n}-{lang}.png", w, h)
    readme_images(b, out)
    for lang in LANGS:
        shoot(manual_html(b, lang, out), out / "manual" / f"manual-{lang}.pdf", 1600, 1000, pdf=True)
    tokens = "".join(f"  --{k['role']}: {k['hex']};\n" for k in b.c["colors"])
    (out / "tokens.css").write_text(":root {\n" + tokens + "}\n", encoding="utf-8")
    print("ok", out)


if __name__ == "__main__":
    build(sys.argv[1], sys.argv[2])
