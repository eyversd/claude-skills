# Suizo

**Referencia:** portfolio (`marca-personal\eyversd.github.io\index.html`).

**Idea:** un índice. La página es una lista y todo el contenido vive dentro de sus filas.

| Token | Valor | Uso |
|---|---|---|
| Fondo | `#FFFFFF` | |
| Tinta | `#2E2E30`, logo `#1D1D1F` | Texto |
| Rojo | `#FF2400` | Estado activo y **una** pieza viva. Como texto pequeño da 3,8:1: úsalo en negrita o en grande |
| Línea | `#E6E6E6` | Reglas de 1 px |
| Apagado | `#8A8A8E` | Solo datos secundarios; para texto que deba leerse, `#6E6E73` |

- **Tipo:** Chivo Mono 12 px para todo, 700 y mayúsculas en filas; Archivo 800 al 62 % de ancho para nombre y cifras.
- **Composición:** columna de 620 px centrada en mucho blanco; título a la izquierda y etiqueta a la derecha en cada fila.
- **Firma:** un objeto que gira (el cubo rojo) y se puede arrastrar. Lo único con color y volumen.

**Movimiento**
- Filas que se abren con `grid-template-rows: 0fr → 1fr`, 450 ms, `cubic-bezier(.65,0,.35,1)`.
- Enlaces: solo color, 200 ms.
- El objeto gira en 14 s por vuelta y se detiene con movimiento reducido.

**No:** tarjetas, sombras, íconos decorativos, texto mono por debajo de 12 px.

## Piezas

Fila que se abre sin medir alturas. `visibility` la saca del teclado mientras está cerrada.

```css
.panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 450ms cubic-bezier(.65, 0, .35, 1); }
.panel > div { overflow: hidden; visibility: hidden; transition: visibility 450ms; }
[aria-expanded=true] + .panel { grid-template-rows: 1fr; }
[aria-expanded=true] + .panel > div { visibility: visible; }
```

Cubo: seis caras de 84 px, cada una con `rotateX/Y(n) translateZ(42px)`, dentro de `perspective: 700px`.

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores. Ábrela, cópiala y cambia el contenido |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| ![Proyecto](proyecto.webp) | El portfolio de eyversd, de donde sale |

El video de este estilo está en la skill `videos`: no tiene uno propio; parte de `editorial`.
