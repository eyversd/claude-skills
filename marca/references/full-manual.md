# Full manual (local adaptation)

Use when the user wants the whole documentation, not only logo, type and palette: logotipo, isotipo, imagotipo,
isologo, colour, type, iconography, illustrations, patterns, photography style, applications and the manual (es/en/zh).

    python scripts/manual.py brand.json OUTDIR      # needs fontTools and Chrome

`brand.json`: `name`, `wordmark`, `wordmark_weight`, `tracking`, `url`, `symbol` (SVG on a 128 grid with `{ink}`
`{accent}` `{ground}` placeholders), `colors` (`name`, `hex`, `role`: dark, ink, accent, accent2, paper), `fonts`
(`display`, `text`, optional `mono`: file paths relative to the JSON; `names`), and per language es/en/zh:
`tagline`, `essence`, `voice[]`, `photo[]`; `photo.samples` is a list of 3 image paths the user may use.

For a new mark, run the normal flow first (SKILL.md §2) and feed the picked set into `brand.json`.
Contrast is measured; the photography rules are judgement, say so. Open a manual PDF and look before delivering.
