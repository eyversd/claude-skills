"""Escribe un <repo>.html por proyecto de proyectos.json en TRABAJO, listo para render.mjs.
Uso: python gen.py RAIZ TRABAJO   (RAIZ = carpeta que contiene los repos; los logos y fuentes se leen de ahí)"""
import json, os, shutil, sys
from pathlib import Path
aqui = Path(__file__).parent
raiz, trabajo = Path(sys.argv[1]).resolve(), Path(sys.argv[2])
trabajo.mkdir(parents=True, exist_ok=True)
shutil.copyfile(aqui / 'banner.js', trabajo / 'banner.js')
shutil.copytree(aqui / 'fuentes', trabajo / 'fuentes', dirs_exist_ok=True)
R = json.load(open(aqui / 'proyectos.json', encoding='utf-8'))
for r, c in R.items():
    c = dict(c, raiz=raiz.as_uri() + '/')
    (trabajo / f'{r}.html').write_text(f'<!doctype html><meta charset="utf-8"><body><script>const CFG = {json.dumps(c, ensure_ascii=False)};</script><script src="banner.js"></script>', encoding='utf-8')
(trabajo / 'idiomas.json').write_text(json.dumps({r: list(c['textos']) for r, c in R.items()}))
print(len(R), 'banners')
