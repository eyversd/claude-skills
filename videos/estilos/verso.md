# Verso

**Referencia:** presentación de una herramienta de voz (26,8 s, 1916x1078, 25 fps, 12/2026). **Gesto:** cada palabra se mueve como lo que significa.

**Ejemplo:** [verso.html](../ejemplos/verso.html) · [verso.mp4](../ejemplos/verso.mp4)

![Verso](../ejemplos/verso.webp)

## Cuándo
Frases con verbos fuertes: voz, escritura, eventos, cultura, manifiestos. Va bien con voz en off. No para enseñar interfaz.

## Valores
| | |
|---|---|
| Fondo | Blanco cálido `#fffdfb`; cierre en `#1c0414` con luz desde abajo |
| Acento | `#d6336c` con claro `#ff9a76` y hondo `#3b0a2a`, solo en degradados |
| Tipografía | Una grotesca (Schibsted Grotesk) a 130 px, y a 760 px en la palabra gigante |
| Formato | 1920x1080, 13-27 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| Lista | El punto no se mueve; las palabras suben, una cada 330 ms |
| 3,6-4,7 | Palabra gigante recortada por el cuadro, con degradado que la recorre |
| 4,8-5,6 | Rejilla de puntos que crecen al azar alrededor del texto; en un corte, el doble de densidad |
| Onda | Palabras cada 100-130 ms que suben y bajan, y luego se alinean |
| Ventana | Cambia de paisaje junto a la palabra |
| 17,4-17,9 | Dos líneas de luz se cruzan y cierran una cápsula |
| 18,3-19 | Un bloque pasa y deja el texto escrito |
| 21,3-22,5 | El logotipo llega por trozos, cada letra desde un lado |

- Cada escena es un objeto con su hora en `T`; para quitar una, se borra su bloque y se ajustan las horas.
- Las letras del cierre van en cajas con `overflow: hidden` y entran por arriba y por abajo, alternadas.

## Cómo lograrlo
```js
const calma = mueve(P(l, .85, .5));
transform: `translateY(${Math.sin(l * 7 - i * .95) * 46 * (1 - calma)}px)`;   // onda que se alinea
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Un gesto que no tiene que ver con la palabra: entonces es decoración.
- La rejilla de puntos detrás del texto: deja un hueco ovalado.
- Que el degradado termine en un color más claro que el fondo: las últimas letras desaparecen.
