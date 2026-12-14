# Galería

**Referencia:** presentación de una app de subastas de arte (6,9 s, 1600x1200, 60 fps). **Gesto:** teléfonos sin marco que avanzan uno por segundo sobre un fondo de arte; el del centro crece.

**Ejemplo:** [galeria.html](../ejemplos/galeria.html) · [galeria.mp4](../ejemplos/galeria.mp4)

## Cuándo
Enseñar todas las pantallas de una app móvil en pocos segundos: portada de portfolio, Dribbble, cabecera de README, historia.
Necesita 5-8 pantallas y buenas imágenes. No sirve para explicar cómo se usa algo.

## Valores
| | |
|---|---|
| Formato | 1600x1200 a 60 fps |
| Fondo | Una sola imagen grande y quieta, del mundo del producto, con los colores de la app |
| Pantalla central | 474x1028, radio 24 px, sombra suave. Sin marco de teléfono |
| Laterales | Al 85 %, separación de 40 px; asoma una quinta a cada lado |
| Tipografía | Una letra con carácter en los títulos (40 px, tracking -.045em) y una neutra en el resto |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0-0,8 | La fila avanza una pantalla; el pico de velocidad llega a los 0,2 s |
| 0,8-1 | Quieto |
| cada 1 s | Se repite; con 7 pantallas, 7 s y vuelve a la primera |

- Curva: `curva(.4, 0, .2, 1)`. Arranca rápido y frena largo: más de la mitad del tiempo es llegada.
- Tamaño y posición salen del mismo valor, así la que sale encoge mientras la que entra crece.
- Nada más se mueve: ni el fondo, ni el contenido de las pantallas.

## Cómo lograrlo
```js
const avanza = curva(.4, 0, .2, 1);
window.DUR = pantallas;                                            // 1 s por pantalla: el bucle cierra solo
window.render = (t) => carrusel('.tel', Math.floor(t) + avanza(P(t % 1, 0, .8)));
```
Con capturas reales: `<img class="tel" src="inicio.webp">`, a escala 2 y todas del mismo tamaño.
**Orden:** alterna una pantalla llena de imagen con una blanca y tranquila. La más bonita va primera, porque es la miniatura.
**Fondo:** foto o arte propio, con licencia o de dominio público. El ejemplo dibuja canchas en SVG con grano y hojas.

## Errores a evitar
- Marco de teléfono, reflejos o inclinación: compiten con las pantallas.
- Movimiento continuo, sin la pausa: no da tiempo de leer ninguna.
- Fondo liso o degradado genérico. Media identidad del video está ahí.
- Imágenes pobres dentro de las pantallas. Con cajas grises este estilo no existe.
