# Editorial

**Referencia:** Media Downloader 1.x (`media-downloader`, etiqueta `v1.5.0`: `ui.css`, `panel.css`, `marca/`). Desde la 2.0.0 se llama Grabo y usa el estilo grabo.

**Idea:** la interfaz es una página impresa: titulares enormes, pies en mono y nada que no sea contenido o acción.

| Token | Valor | Uso |
|---|---|---|
| Papel | `#F5F5F5` | Fondo |
| Tinta | `#1D1D1F` | Texto y botón principal |
| Noche | `#14161F` | Bloques oscuros, ícono |
| Turquesa | `#19B3A6` | Acento sobre oscuro |
| Turquesa hondo | `#08766E` | Acento sobre claro y bloques |

- **Tipo:** Archivo 800 ancha, mayúsculas, interlineado .9-1; etiquetas en Chivo Mono 700, 11-13 px.
- **Forma:** esquinas rectas o casi, reglas de 1 px, botones rectangulares en mayúsculas.
- **Composición:** titular de dos tiempos («Un vídeo abierto. / Un botón.»), el segundo en acento; el contenido manda en tamaño.
- **Firma:** un ícono con un gesto (el ojo que parpadea).

**Movimiento:** rápido y seco. Entradas de 200-500 ms, filas que llegan desde la derecha cada 60 ms, sin desenfoques.

**No:** párrafos en mayúsculas, sombras suaves, radios grandes, numerar lo que no es una secuencia.

## Piezas

Titular de dos tiempos. El ancho es del eje `wdth` de la fuente, no un `scaleX`.

```html
<h1>Doce partidos.<span>Una agenda.</span></h1>
```

```css
h1 { font: 800 76px/.94 Archivo; font-stretch: 125%; text-transform: uppercase; letter-spacing: -.03em; }
h1 span { display: block; color: #08766e; }
```

Filas que llegan desde la derecha, 60 ms entre ellas.

```css
.fila { animation: llega 300ms ease-out backwards; animation-delay: calc(var(--i) * 60ms); }
@keyframes llega { from { opacity: 0; transform: translateX(40px); } }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores. Ábrela, cópiala y cambia el contenido |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| ![Proyecto](proyecto.webp) | Media Downloader, el proyecto de donde sale |

El video de este estilo está en la skill `videos`, `estilos/editorial.md`.
