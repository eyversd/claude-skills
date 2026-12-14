# Autoría y cambios

Obra original: [reanimate](https://github.com/NiazMorshed2007/reanimate), de **Niaz Morshed**, licencia MIT ([LICENSE](LICENSE)), tomada en la versión `3f7a55a`.

Adaptación: **eyversd**, 2026, también MIT.

| De | Archivos |
|---|---|
| eyversd | `SKILL.md`, `aprendido.md`, `references/video.md`, `references/rea.md`, `scripts/video.ts`, `scripts/video.test.ts` |
| Niaz Morshed, con cambios de eyversd | `scripts/{lib,capture,frames,sheet,compare,easing,gl}.ts`, `scripts/package.json`, `references/{capture,analysis,webgl,verify}.md` |
| Niaz Morshed, sin cambios | `references/implementation.md`, `scripts/inpage/` |

Cambios en los scripts originales:

- Funcionan con Node en Windows, macOS y Linux, sin Bun y sin paso de compilación.
- Usan el Chrome y el ffmpeg ya instalados en vez de descargar unos 250 MB.
- `compare.ts` ya no desplaza el clon cuando el inicio está quieto: elegía -5 cuadros en un empate.
- Rutas de Windows en `--url`, y tiempos `h:mm:ss`.
- `setup.sh` y `bun.lock` se quitaron: ahora es `npm run preparar`.

REA (Reverse Engineer Anything) es de [morluto](https://github.com/morluto/rea), MIT. No se incluye su código: se ejecuta aparte.
