# Toma

**Referencia:** propuesta de marca B para Media Downloader (diciembre de 2026). No elegida: ganó Grabo.

**Idea:** el encuadre de cine. Una franja panorámica recorta el símbolo, ensancha la letra y oscurece el fondo como una sala; el lima marca solo lo que ya está hecho.

| Token | Valor | Uso |
|---|---|---|
| Sala | `#0E1015` | Fondo. Es una marca oscura: en claro pierde el lima |
| Butaca | `#1A1C21` | Superficies, botones secundarios, miniaturas |
| Línea | `#2A2D35` | Separadores de 1 px |
| Pantalla | `#F2F3F5` | Texto y botón secundario relleno |
| Lima | `#C8F03C` | Acción principal (texto en `#0E1015`), avance, «hecho». Nunca sobre claro; ahí, `#455509` |
| Apagado | `#A3A8B3` | Datos secundarios |

- **Tipo:** Unbounded 700, muy ancha, para la marca (mayúsculas, +0,04 em) y los titulares; Geist 400 y 600 para texto y cifras tabulares.
- **Composición:** esquinas rectas en todo. Imágenes en 16:9 o 2,39:1 con franjas negras arriba y abajo. Pestañas subrayadas con 3 px de lima.
- **Firma:** el marco panorámico con la barra de lima dentro, que crece como la toma que se guarda.

**Movimiento**
- Las franjas negras se cierran 8 px al empezar una descarga (250 ms) y se abren al terminar.
- Barra de avance con `scaleX`; al llegar a 100 % el bloque se vuelve lima con ✓.
- Movimiento reducido: sin franjas móviles.

**No:** esquinas redondas, el lima en fondo claro, dorado o un segundo acento (se confunde con el lima para el daltonismo).

## Piezas

```html
<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M4 26h92v48H4zM14 36v28h72V36z" fill="#F2F3F5" fill-rule="evenodd"/><rect x="22" y="50" width="36" height="8" fill="#C8F03C"/></svg>
```

```css
.principal { min-height: 56px; border: 0; background: #c8f03c; color: #0e1015; font: 700 16px Unbounded; letter-spacing: .04em; text-transform: uppercase; }
.pestana[aria-current] { box-shadow: inset 0 -3px 0 #c8f03c; }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| Lienzo | Los paneles de la extensión con esta marca: https://claude.ai/artifact/HygyJnzLdoeZLb3GFaBeNk |
