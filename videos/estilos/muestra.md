# Muestra

**Referencia:** carrete de microinteracciones (10,2 s, 1440x1080, 30 fps, 12/2026). **Gesto:** una microinteracción por plano, ya empezada cuando llega el corte.

**Ejemplo:** [muestra.html](../ejemplos/muestra.html) · [muestra.mp4](../ejemplos/muestra.mp4)

![Muestra](../ejemplos/muestra.webp)

## Cuándo
Portfolio, librería de componentes, «así cuidamos los detalles». No cuenta una historia: enseña oficio.

## Valores
| | |
|---|---|
| Fondo | Se alternan claro `#e9e8e5`, oscuro `#171716` y uno con color |
| Acento | Uno, `#1f9d63`, en todos los componentes |
| Tipografía | Una sola grotesca (Onest) |
| Formato | 1440x1080, unos 10 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| Cortes | 0,97 · 1,63 · 2,3 · 3,03 · 4,1 · 4,77 · 5,7 · 6,87 · 7,77 · 9,03 |
| Cada plano | Entre 0,66 y 1,15 s, con una deriva lenta hacia dentro |
| Cierre | Logotipo enorme y una ficha de vidrio que lo refracta, arrastrada por el cursor |

- El ejemplo trae ocho: deslizar para enviar, cifra que rueda, gráfica que pasa a 3D, mensaje que se aparta, menú, carpeta, lupa y selector de hora.
- El vidrio es el logotipo repetido tres veces, ampliado, con rojo, verde y azul separados según la velocidad.

## Cómo lograrlo
```js
const n = CORTES.findLastIndex((c) => t >= c), l = t - CORTES[n];
cam.style.scale = 1.24 + l * .06;
PLANOS[n](l);                          // cada interacción arranca en l = -.1, no en 0
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Esperar a que la interacción empiece: con 0,9 s por plano no hay tiempo.
- Dos interacciones en el mismo plano.
- Componentes que el producto no tiene.
