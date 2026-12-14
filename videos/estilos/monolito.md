# Monolito

**Referencia:** anuncio de MONAD (33 s, 1280x720, 30 fps). **Gesto:** una sola luz azul viaja por detrás de todo el video y une las escenas.

## Cuándo
SaaS, paneles densos, deporte, herramientas profesionales con modo oscuro. No para marcas cálidas o infantiles.

## Valores
| | |
|---|---|
| Fondo | `#0a0b0d` |
| Texto y acento | `#f5f6f8`; acento de texto `#8ea2ff`; botón `#2b4bff` |
| Tipografía | Geist 600, 96-104 px, tracking -.035em; antetítulo Geist Mono 20 px, tracking .24em |
| Luz | Radial `#1b32b3` a transparente, 1500 px, opacidad .5 |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0,25-1,2 | El aro se traza; a 1,0 nace el punto |
| 1,2-1,6 | El logo se corre a la izquierda y la palabra entra cerrando su tracking |
| 1,9-2,3 | Lema por opacidad |
| 3-3,5 | La escena se va desenfocada y queda solo la luz |
| 3,5 en adelante | Funciones de 5 s |
| 26-28 | Lista: una palabra grande que cambia cada 0,6 s sobre tres capturas |
| 29-33 | Logo, frase y botón con la URL |

- Texto: palabras desde máscara, paso 0,07 s, `expo` de 0,9 s.
- Corte: desenfoque de 18 px en 0,4 s y un respiro vacío de 0,2 s.
- Cámara: plano general 1,5 s, luego acercamiento de 1,2 s hasta la acción (escala 1,7-2). El cursor llega mientras la cámara se mueve.

## Cómo lograrlo
```js
$('#luz').style.transform = `translate(${700 + Math.sin(t * .35) * 420}px, ${-260 + Math.cos(t * .3) * 260}px)`;
lt = escena('#s1', t, 3.6, 8.8, { salida: 'desenfoca' });
camara('#s1 img', lt, [[0, 1, 0, 0], [1.5, 1, 0, 0], [2.7, 1.8, .45, .7]]);
cursor('#s1 .cursor', lt, 1.4, [700, 620], [420, 300], 2.9);
```
Captura en perspectiva: el contenedor con `perspective: 1800px` y la imagen de `rotateX(24deg)` a `rotateX(12deg)`
mientras sube; encima, una línea vertical de luz de 4 px que cruza de izquierda a derecha en 2,5 s.
Tres teléfonos: los laterales a ±7°, entrando 0,12 s después del central.

## Errores a evitar
- Más de una luz o luces de varios colores.
- Capturas en modo claro sobre este fondo, salvo como contraste único.
