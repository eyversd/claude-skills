# Banner animado de README

PNG animado (APNG) de 1280×400 que abre cada README, uno por idioma. Es una tarjeta con fondo propio y esquinas redondeadas, así que se lee igual en GitHub claro u oscuro. Pesa entre 0,4 y 2,8 MB.

1. Añade el proyecto a `proyectos.json`:
   - `estilo`: monolito, obsidiana, editorial, abisal, suizo, tira, noche o grabo (este pide también `fotos`, rutas dentro de RAIZ).
   - `escena` (opcional): para usar otro decorado, por ejemplo `ondas`.
   - `logo`: ruta dentro de RAIZ. Si no hay logo, pon `marca` con el nombre en texto.
   - `textos`: por idioma, `[lema, subtítulo]`.
2. `python gen.py RAIZ TRABAJO` escribe un `<repo>.html` por proyecto. RAIZ es la carpeta que contiene los repos.
3. Revisa cuadros sueltos antes del lote: `node ../render.mjs TRABAJO/<repo>.html cuadro.png --size 1280x400 --cuadro 4 --lang es`.
4. `bash lote.sh TRABAJO [repo]` genera `TRABAJO/salida/<repo>/banner-<idioma>.png`, de 3 en 3. Si falla alguno, repítelo con `[repo]`.
5. `python readmes.py RAIZ TRABAJO [repo]` copia los PNG a `.github/` y pone el banner en lugar del logo o el título del inicio de cada `README*.md`. Respeta los saltos de línea del archivo y no repite un banner que ya está.

Al cerrar el ciclo, el contenido se va a los 7,2 s, así que la animación vuelve a empezar limpia. En chino, la puntuación se queda pegada al carácter anterior. Para crear un decorado nuevo, añade su función a `escenas` en `banner.js`.
