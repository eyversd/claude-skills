# Eclipse

**Referencia:** anuncio de una app móvil (8,4 s, 1080x1350, 30 fps, 12/2026). **Gesto:** dos arcos de luz que son a la vez el fondo de pantalla del teléfono y el fondo del video.

**Ejemplo:** [eclipse.html](../ejemplos/eclipse.html) · [eclipse.mp4](../ejemplos/eclipse.mp4)

![Eclipse](../ejemplos/eclipse.webp)

## Cuándo
Lanzamiento de una app o función con una sola promesa. Elegante y con poco texto. No para enseñar varias pantallas.

## Valores
| | |
|---|---|
| Fondo | Negro cálido `#070504` con arcos encendidos; y el mismo dibujo en blanco `#f7f4f2` |
| Acento | Uno, `#e8783a`, también en el borde de los arcos |
| Tipografía | Geométrica (Sora) 300 y 600, tracking cerrado |
| Formato | 1080x1350, 8-10 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| 0-1,3 | El teléfono sube de canto y se abre hasta quedar de frente |
| 2-2,5 | Llega un aviso |
| 2,65-3,3 | La cámara entra en el fondo de pantalla (ejemplo) |
| 3,83 | El mismo arco, en blanco |
| 3,9-5,7 | Una frase cae letra a letra, cada 67 ms, teñida del acento, y corre como cinta |
| 6,83 | Corte al negativo |
| Después | Palabra fija y otra que cambia: 270-330 ms de cambio, una cada 530 ms |

- Un solo dibujo, `arcos(claro)`, para teléfono y fondos: por eso el paso de uno a otro no se nota.
- Las primeras letras de la cinta se descuelgan por abajo mientras entran las últimas.

## Cómo lograrlo
```js
tine('#frase', lt, .08, { paso: .06, dur: .42, y: -.75 });   // caen teñidas y se enfrían
ranura('#ranura', c, [.35, .95, 1.45, 1.95]);                // <i> apilados en una caja con overflow: hidden
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Texto sobre el borde encendido del arco: no se lee. Se queda en el tercio alto.
- Cambiar la palabra de la ranura antes de 0,5 s.
- Girar el teléfono más de una vez: el gesto es abrirse.
