# Tira

**Referencia:** video de una app de caja para tiendas, 13/12/2026, 29,5 s. **Gesto:** un objeto físico del oficio hace el
trabajo del logo, de la transición y de la cifra final. Aquí es un recibo que sale de una ranura a tirones.

## Cuándo
Comercio, herramientas cotidianas, oficios. Claro, cálido y concreto. No sirve si el producto no tiene un objeto propio:
inventarle uno se nota. Otros objetos posibles: una llave, una ficha, una etiqueta, un sello.

## Valores
| | |
|---|---|
| Fondo | `#F5F5F7` en escenas de interfaz; un color pleno y oscuro de la marca (`#07583A`) en escenas del objeto |
| Texto y acento | `#1D1D1F`, secundario `#6E6E73`; un solo acento, `#0A7A4F` en claro y `#7FE0B3` sobre el verde |
| Tipografía | Inter 750, 116 px, tracking −0,055em, interlínea 1; cifra heroica 205 px; apoyo 36 px |
| Luz o textura | Ninguna. La sombra amplia bajo la captura (`0 40px 120px` al 15 %) es todo el volumen |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0-4,2 | El símbolo se imprime (1,15 s, 5 tirones), se marca el chulo (0,45 s), viaja a su lugar y sale el nombre |
| 4,2-12,6 | Titular arriba y la app debajo: 6 clics reales, la cámara va de 1 a 1,5 |
| 12,6-17,2 | Corte a color pleno **en el mismo clic** que registra la venta; se imprime el recibo de esa venta |
| 17,2-21,8 | Teléfono que sube; dos estados de la misma pantalla |
| 21,8-25,9 | Cifra que cuenta (1,6 s) mientras el cierre se imprime al lado; ambas llegan juntas al total |
| 25,9-29,5 | Logo, lema y una línea |

- Texto: `palabras` con paso 0,07 y 0,9 s. Entra 0,15 s después del corte; en las escenas del objeto, 0,7 s, para que se mire primero el objeto.
- Corte entre escenas: seco. El cambio de claro a color pleno ya es la transición.
- Cámara y cursor: un solo movimiento por clic, llega 0,2-0,3 s antes de pulsar.

## Cómo lograrlo
Movimiento de máquina, no de interfaz: avanza por renglones y frena en cada uno.

```js
const tirones = (x, n) => { const i = Math.floor(x * n); return x >= 1 ? 1 : (i + sale(clamp((x * n - i) / .62))) / n; };
const imprime = (sel, lt, inicio, dur, n) => { $(sel).style.transform = `translateY(${(tirones(P(lt, inicio, dur), n) - 1) * 101}%)`; };
```

- El papel va dentro de una caja con `overflow: hidden` cuyo borde superior es la ranura. La ranura se dibuja encima.
- Borde rasgado: `mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% 100% / 30px 100%`.
- El logo nunca se duplica en un fundido: mide el hueco final con `getBoundingClientRect` y lleva el mismo elemento hasta ahí.
- Los estados de la app se capturan uno por clic y se apilan; cada clic muestra el siguiente en 0,12 s.
- El recibo del video es la imagen que genera la app, no un dibujo aparte: las cifras siempre coinciden.

## Errores a evitar
- Tirones suaves o parejos: parece un panel que baja, no una impresora.
- Que la cifra grande y el papel se toquen: deja 80 px o más.
- Usar el objeto en todas las escenas. Aparece en tres; el resto es la app.
