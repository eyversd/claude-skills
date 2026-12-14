# Órbita

**Referencia:** bucle vertical de una herramienta (7 s, 1080x1920, 60 fps, 12/2026). **Gesto:** una sola silueta que cambia de forma sin cortarse: logo, flecha, punto, anillo, cara, y otra vez logo.

**Ejemplo:** [orbita.html](../ejemplos/orbita.html) · [orbita.mp4](../ejemplos/orbita.mp4)

![Órbita](../ejemplos/orbita.webp)

## Cuándo
Intro o cierre de marca, bucle para perfil o historia, presentar un catálogo de íconos. No para explicar una función: casi no hay texto.

## Valores
| | |
|---|---|
| Fondo | Casi blanco `#fdfcfb`, plano |
| Acento | Uno solo, `#ff4d2e`, y su versión pálida `#ffc2b5` para el punto que nace |
| Tipografía | Ancha y redonda (Unbounded 700, 112 px) y una mono pequeña para la dirección |
| Íconos | Línea de 2 px, sin relleno, todos del mismo peso |
| Formato | 1080x1920 a 60 fps, 7 s; el último cuadro es el primero |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| 0-0,4 | Logo quieto: se lee antes de moverse |
| 0,47-0,8 | El cuadrado gira y se vuelve flecha; las letras se apagan cada 50 ms |
| 0,87-1,2 | De la flecha nace un punto pálido |
| 1,27-1,7 | El punto corre en círculo, deja trazo y cierra un anillo |
| 1,73-1,93 | El anillo se encoge y estalla en el personaje central |
| 1,9-3 | Nueve íconos en círculo, uno cada 120 ms; el que recibe el toque se tiñe |
| 3,4-3,8 | Todos caen en espiral al centro |
| 4,2-4,7 | La bola llena la pantalla en 270 ms y se encoge hasta ser el logo |
| 4,8-5,1 | Las letras vuelven en arco |

- La silueta se interpola por radios: 72 direcciones por forma y una mezcla entre dos listas. Sirve para cualquier figura sin huecos.
- Cada paso empieza antes de que termine el anterior; no hay un cuadro sin movimiento entre 0,5 y 5,3.

## Cómo lograrlo
```js
forma = traza2(CUADRO, FLECHA, mueve(P(t, .5, .32)));        // dos listas de 72 radios
orbita('.ico', giro, (i) => 330 * entra_i * (1 - sale_i), 540, 960, (i) => escala_i);
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Dos formas con distinto punto de inicio: la mezcla se retuerce. Las dos listas empiezan en el mismo ángulo.
- Terminar en un cuadro parecido al primero pero no igual: el bucle salta.
- Más de nueve íconos: dejan de leerse.
