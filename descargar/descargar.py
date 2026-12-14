"""Descarga enlaces en paralelo. Uso: python descargar.py [--audio] [--carpeta RUTA] URL [URL ...]

Prueba por orden: yt-dlp (video y audio), gallery-dl (fotos y carruseles) y descarga directa (cualquier archivo).
"""
import argparse
import glob
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import unquote, urlsplit

PARTES = 8  # fragmentos a la vez por video


def ffmpeg():
    if ruta := shutil.which("ffmpeg"):
        return ruta
    winget = Path(os.environ.get("LOCALAPPDATA", "")) / "Microsoft/WinGet/Packages"
    return next(iter(glob.glob(str(winget / "Gyan.FFmpeg*/*/bin/ffmpeg.exe"))), None)


def correr(*orden):
    r = subprocess.run([sys.executable, "-m", *orden], capture_output=True, text=True, encoding="utf-8", errors="replace",
                       env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    rutas = [l.lstrip("# ").strip() for l in r.stdout.splitlines()]
    errores = [l for l in r.stderr.splitlines() if re.search("error", l, re.I)]
    return [p for p in rutas if os.path.isfile(p)], (errores or ["sin archivos"])[-1]


def directa(url, carpeta):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=30) as r:
        if r.headers.get_content_type() == "text/html":
            raise ValueError("es una página, no un archivo")
        nombre = r.headers.get_filename() or unquote(urlsplit(r.url).path)
        nombre = re.sub(r'[<>:"|?*\x00-\x1f]', "_", re.split(r"[\\/]", nombre)[-1]).strip(". ") or "archivo"
        destino = carpeta / nombre
        n = 1
        while destino.exists():
            destino, n = carpeta / f"{Path(nombre).stem} ({n}){Path(nombre).suffix}", n + 1
        parcial = destino.with_name(destino.name + ".part")
        with open(parcial, "wb") as f:
            shutil.copyfileobj(r, f, 1 << 20)
        if (total := r.headers.get("Content-Length")) and parcial.stat().st_size != int(total):
            parcial.unlink()
            raise ValueError("la descarga quedó incompleta")
        parcial.rename(destino)
        return [str(destino)]


def bajar(url, carpeta, audio):
    ff = ffmpeg()
    fallos = []
    orden = ["yt_dlp", "--no-warnings", "--no-playlist", "--match-filters", "ext!=unknown_video",  # un PDF o un zip no es un video: sigue al paso directo
             "-N", str(PARTES), "--js-runtimes", "node", "--no-simulate",
             "--print", "after_move:filepath", "-P", str(carpeta), "-o", "%(uploader,channel,extractor).40B - %(title).60B [%(id)s].%(ext)s",
             "--windows-filenames", *(["--ffmpeg-location", ff] if ff else []),
             *(["-x", "--audio-format", "mp3"] if audio else ["-S", "res,vcodec:h264,acodec:aac", "--merge-output-format", "mp4"])]
    archivos, error = correr(*orden, "--", url)
    if archivos:
        return archivos, None
    fallos.append("yt-dlp: " + error)
    if not audio:
        archivos, error = correr("gallery_dl", "-D", str(carpeta), "--", url)
        if archivos:
            return archivos, None
        fallos.append("gallery-dl: " + error)
        try:
            return directa(url, carpeta), None
        except Exception as e:
            fallos.append(f"directa: {e}")
    return [], " | ".join(fallos)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser()
    p.add_argument("urls", nargs="+")
    p.add_argument("--audio", action="store_true", help="solo el audio, en mp3")
    p.add_argument("--carpeta", type=Path, default=Path.home() / "Downloads")
    p.add_argument("--a-la-vez", type=int, default=6)
    a = p.parse_args()
    if malas := [u for u in a.urls if not re.match(r"https?://", u)]:
        p.error(f"no es un enlace: {malas[0]}")
    a.carpeta.mkdir(parents=True, exist_ok=True)
    inicio = time.time()
    urls = list(dict.fromkeys(a.urls))
    mal = 0
    with ThreadPoolExecutor(a.a_la_vez) as grupo:
        for url, (archivos, error) in zip(urls, grupo.map(lambda u: bajar(u, a.carpeta, a.audio), urls)):
            mal += not archivos
            for f in archivos:
                print(f"ok   {os.path.getsize(f) / 1e6:6.1f} MB  {f}")
            if error:
                print(f"MAL  {url}\n     {error}")
    print(f"{len(urls) - mal} de {len(urls)} enlaces en {time.time() - inicio:.0f} s")
    return 1 if mal else 0


if __name__ == "__main__":
    sys.exit(main())
