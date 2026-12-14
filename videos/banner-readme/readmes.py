"""Pone el banner animado al inicio de cada README, en su idioma, y copia los PNG a .github/ de cada repo.
Uso: python readmes.py RAIZ TRABAJO [repo]  (lee TRABAJO/salida/<repo>/banner-<lang>.png)"""
import json, os, re, shutil

import sys
RAIZ, D = sys.argv[1], sys.argv[2]
SOLO = sys.argv[3] if len(sys.argv) > 3 else None
NOMBRES = {  # nombre visible (alt) de cada repo; si falta, se usa el del repo
 'monad': 'Monad', 'rostra-pro': 'Rostra Pro', 'media-downloader': 'Media Downloader', 'YouTube2MD': 'YouTube2MD',
           'eyversd.github.io': 'eyver.my', 'eyversd': 'eyversd', 'apple-rebuilt': 'Apple Rebuilt', 'skills': 'claude-skills',
           'sonidos-privados': 'Sonidos privados'}
ARCHIVO = {'en': 'README.md', 'es': 'README-ES.md', 'zh': 'README-ZH.md', 'fr': 'README-FR.md'}
# Lo que el banner reemplaza: el párrafo del logo (con su h1 si sigue), un h1 centrado o un título markdown.
CABEZA = re.compile(r'\A(?:<p align="center">\s*(?:<a [^>]*>)?<img [^>]*>(?:</a>)?\s*</p>\s*(?:<h1 align="center">[^<]*</h1>\s*)?'
                    r'|<h1 align="center">[^<]*</h1>\s*|# [^\n]*\n\s*)')

idiomas = json.load(open(f'{D}/idiomas.json'))
for repo, langs in idiomas.items():
    if SOLO and repo != SOLO:
        continue
    os.makedirs(f'{RAIZ}/{repo}/.github', exist_ok=True)
    for l in langs:
        shutil.copyfile(f'{D}/salida/{repo}/banner-{l}.png', f'{RAIZ}/{repo}/.github/banner-{l}.png')
        p = f'{RAIZ}/{repo}/{ARCHIVO[l]}'
        s = open(p, encoding='utf-8').read()
        if s.startswith('<p align="center">\n  <img src="./.github/banner-'):
            continue  # ya lo tiene
        m = CABEZA.match(s)
        assert m, f'no reconozco el inicio de {p}'
        banner = f'<p align="center">\n  <img src="./.github/banner-{l}.png" alt="{NOMBRES.get(repo, repo)}" width="100%">\n</p>\n\n'
        nl = '\r\n' if b'\r\n' in open(p, 'rb').read() else '\n'  # se respeta el salto de línea del archivo
        open(p, 'w', encoding='utf-8', newline=nl).write(banner + s[m.end():])
        print(p, '<-', repr(m.group(0)[:70]))
