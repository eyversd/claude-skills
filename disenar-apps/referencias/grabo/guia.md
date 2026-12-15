# Grabo

**Referencia:** Grabo, la extensión de descargas (repo `media-downloader`: `ui.css`, `panel.css`, `marca/`, `docs/`). Elegida en diciembre de 2026; antes se llamaba Media Downloader.

**Idea:** el punto de grabar con una ranura. Un círculo naranja macizo, cortado por una línea, es el logo, el acento de la palabra y el único color fuerte de la pantalla.

| Token | Valor | Uso |
|---|---|---|
| Fondo | `#FFFFFF`, oscuro `#140E0C` | |
| Tinta | `#1B1A17` | Texto y botones secundarios |
| Punto | `#F94A16` | El botón principal (con texto en tinta), barras de avance, el punto. Como texto sobre blanco no llega a 4,5:1 |
| Enlace | `#D03908` | El naranja cuando es texto sobre claro: segunda línea del titular, enlaces |
| Papel | `#F5F2F2` | Controles segmentados, miniaturas vacías |
| Línea | `#E8E5E5` | Separadores de 1 px |
| Apagado | `#5B5351`; en oscuro `#A6A09E` | Datos secundarios |

- **Tipo:** Bricolage Grotesque 800 (opsz 96) para la marca y los titulares, en minúsculas y con −0,02 a −0,03 em; Hanken Grotesk 400 y 600 para texto y cifras tabulares.
- **Composición:** titular en dos golpes («Lo que suena. / Guardado.»), la segunda línea en naranja. Esquinas redondas: 12 px en tarjetas, píldora en botones.
- **Firma:** el punto con ranura. Aparece una vez por pantalla, junto a la palabra; el resto del naranja es el botón que actúa.

**Movimiento**
- Al pulsar el botón principal el punto late una vez (escala 1 → 1,12 → 1, 300 ms, `--mv-sale`) y la barra empieza a llenarse.
- Barras de avance: `transform: scaleX()` con origen a la izquierda, nunca `width`.
- Movimiento reducido: sin latido; la barra salta a su valor.

**No:** flechas hacia abajo, degradados, más de un naranja por bloque, naranja como texto pequeño sobre blanco.

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M7.67 62A44 44 0 1 1 92.33 62Z" fill="#F94A16"/><path d="M12.49 73L87.51 73A44 44 0 0 1 12.49 73Z" fill="#F94A16"/></svg>
```

```css
.principal { min-height: 56px; border: 0; border-radius: 28px; background: #f94a16; color: #1b1a17; font: 800 20px 'Bricolage Grotesque'; }
.barra { height: 6px; border-radius: 3px; background: #f5f2f2; overflow: hidden; } .barra i { display: block; height: 100%; background: #f94a16; transform-origin: left; }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Los paneles de la extensión con esta marca: https://claude.ai/artifact/HygyJnzLdoeZLb3GFaBeNk |
