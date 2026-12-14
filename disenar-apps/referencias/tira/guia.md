# Tira

**Referencia:** una app de caja para tiendas. Sigue las guías de `diseno-apple`.

**Idea:** un objeto físico del oficio hace el trabajo de la marca. Aquí, un recibo que se imprime. En otro producto será otro:
una ficha, una etiqueta, un boleto. Si el producto no tiene un objeto propio, usa `diseno-apple` sin firma.

| Token | Claro | Oscuro |
|---|---|---|
| Fondo | `#F5F5F7` | `#000000` |
| Tarjeta | `#FFFFFF` | `#1C1C1E` |
| Texto | `#1D1D1F` | `#F5F5F7` |
| Secundario | `#6E6E73` | `#A1A1A6` |
| Acento | `#0A7A4F` con texto blanco | `#30D18C` con texto `#04130C` |
| Bloque de marca | `#07583A` | `#063F2A` |
| Alerta | `#C4320A` | `#FF8A66` |

- **Tipo:** Inter variable, 700 en títulos con tracking -0,03em; cifras tabulares siempre.
- **Forma:** botones píldora de 44 px o más, tarjetas de 18 px, bloque protagonista de 28 px. Sin sombras ni bordes.
- **Composición:** un bloque de color pleno con la cifra del día y el objeto al lado; debajo, listas agrupadas en una tarjeta.
- **Navegación:** pestañas flotantes en el teléfono, barra lateral en ancho. La acción principal queda fija sobre las pestañas.
- **Firma:** el objeto aparece en la portada, el acceso, el resumen y el final de la tarea. En ningún otro sitio.

**Movimiento**
- El recibo sale a tirones en 1,5 s, solo al entrar. No bloquea ningún botón.
- Vistas: 10 px y 400 ms, 40 ms entre bloques. Pulsar: 150 ms a escala 0,97. Hojas: 350 ms.

**No:** crema con serif, un segundo acento, el objeto como adorno repetido, tirones suaves que parezcan un panel que baja.

## Piezas

Borde rasgado y salida a tirones. La caja que recorta (`overflow: hidden`) empieza justo debajo de la ranura.

```css
.tira { --d: 9px; mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% 100% / calc(2 * var(--d)) 100%;
  animation: imprime 1.5s linear both; }
@keyframes imprime { 0% { transform: translateY(-100%); } 14%, 20% { transform: translateY(-80%); } 38%, 44% { transform: translateY(-52%); }
  64%, 70% { transform: translateY(-24%); } 100% { transform: none; } }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores, en claro y oscuro. Ábrela, cópiala y cambia el contenido |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| ![Proyecto](proyecto.webp) | La app de caja de donde sale |

El video de este estilo está en la skill `videos`, `estilos/tira.md`.
