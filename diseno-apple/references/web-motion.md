# Movimiento, espacio y portadas para web al estilo Apple

Añadido local. Completa `web-build.md` con lo que las páginas de Apple no dan en números. Cada valor dice su origen:
**Apple** (página HIG citada), **medido** (en apple.com el 03/12/2026, proyecto `apple-rebuilt`) o **criterio** (de esta skill).

## Espacio

- Cada control necesita aire para distinguirse y tocarse: zona de toque de al menos 44x44 (Apple, `buttons.md › Best practices`).
- Agrupa con espacio, forma o separadores (Apple, `layout.md › Visual hierarchy`). Lo cercano se lee como relacionado:
  si un botón actúa sobre una lista, sepáralo de ella más que las filas entre sí.
- Valores (criterio): 12 entre botones, 16 entre tarjetas, 24 de contenido a acción, 40-48 entre secciones, 20-24 de relleno.
- Margen de página (criterio): 20 en móvil, 32-40 en escritorio; texto corrido de 70 caracteres como máximo.

## Curvas y tiempos

| Uso | Valor | Origen |
|---|---|---|
| General | `cubic-bezier(.4, 0, .6, 1)`, 250-320 ms | medido |
| Aparición al hacer scroll | sube 30 px, 700 ms; opacidad 900 ms; `cubic-bezier(.45, 0, .55, 1)` | medido |
| Cascada | 80 ms entre elementos, hasta 12 | medido |
| Menú de navegación | 320 ms, elementos cada 20 ms | medido |
| Hoja | `cubic-bezier(.32, .72, 0, 1)`, 350 ms | `apple-style.css` |
| Pulsación | escala .97, 150-250 ms | criterio |

Movimiento breve, opcional y nunca el único portador de un mensaje; evita animar lo que se usa a cada rato
(Apple, `motion.md › Best practices` y `› Providing feedback`).

## Escenas de portada

- **Fija con progreso:** sección de 250-350 vh con un hijo `position: sticky; height: 100vh`. Un script escribe `--p` (0 a 1)
  en el elemento y el CSS lo usa: `transform: scale(calc(1.12 - var(--p) * .2))`. Sin renders por cuadro.
- **Producto que asienta:** de escala 1,06 a 0,94 mientras cruza la pantalla.
- **Mosaico:** celdas de 18-28 px de radio y 12-16 de separación, una idea por celda, un titular corto.
- **Barra superior:** translúcida, `saturate(180%) blur(20px)`, y solo ella: el vidrio va en la capa de controles.
- Con movimiento reducido, `--p` queda fijo y todo se ve desde el principio.

## Escritorio y móvil

Barra de pestañas en compacto y barra lateral en ancho, con las mismas funciones (Apple, `layout.md › Size classes`).
Las pestañas navegan, no ejecutan acciones, y no se ocultan ni se desactivan (Apple, `tab-bars.md › Best practices`).

## Acceso

Deja usar el producto antes de pedir cuenta, explica para qué sirve y nombra el método de acceso; si se puede crear una
cuenta, se debe poder borrar (Apple, `managing-accounts.md`).

## Textos en español

Mayúscula solo inicial en botones y títulos («Guardar cambios»), no el estilo de título inglés. Verbo en infinitivo o imperativo, uno en toda la app.
