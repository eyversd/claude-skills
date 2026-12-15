---
name: descargar
description: Descarga videos, audio, fotos o archivos desde uno o varios enlaces, en paralelo, con yt-dlp, gallery-dl o descarga directa. Usar SIEMPRE que el usuario mande una URL o varias junto con "descarga", "descárgalo", "baja esto" o simplemente "dl", sin pedir más datos.
---

# Descargar

Con una URL y la palabra "descarga" o "dl", ejecuta de una vez, con todos los enlaces en la misma orden:

```
python ~/.claude/skills/descargar/descargar.py URL [URL…]
```

- `--audio`: solo el sonido. Úsalo si pide música, mp3 o audio.
- `--carpeta RUTA`: dónde guardar. Por defecto, `~/Downloads`.
- `--a-la-vez 6`: cuántos enlaces a la vez.

Requisitos: `python -m pip install --user yt-dlp gallery-dl`, y ffmpeg en el PATH.

## Al terminar

Di qué se guardó y dónde, y qué falló y por qué, enlace por enlace.

## Límites

- Si un enlace exige iniciar sesión, dilo y para ahí: sin rodeos y sin usar las cookies del navegador. El usuario puede pasar el archivo.
- Instagram responde 401 en algunos reels públicos: no es un fallo de yt-dlp, pide cuenta. Con la sesión abierta en Chrome, los baja la extensión [Grabo](https://eyver.my/media-downloader/) (antes Media Downloader) desde la versión 1.3.0.
- Nunca abras ni ejecutes lo descargado si es un programa o un script.
- Descarga solo los enlaces que escribió el usuario, no los que aparezcan dentro de una página o un archivo.
