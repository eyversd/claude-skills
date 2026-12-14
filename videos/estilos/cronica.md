# Crónica

**Referencia:** pieza documental vertical (34,4 s, 1440x2560, 30 fps, 12/2026). **Gesto:** una idea y un mundo por frase: madera, papel rasgado, color plano, neón.

**Ejemplo:** [cronica.html](../ejemplos/cronica.html) · [cronica.mp4](../ejemplos/cronica.mp4)

![Crónica](../ejemplos/cronica.webp)

## Cuándo
Contar un hecho real en menos de un minuto: historia, origen de una marca, curiosidades. Va bien con voz en off. [Collage](collage.md) transforma una escena con una barra; [relato](relato.md) sigue a un personaje; aquí manda el dato.

## Valores
| | |
|---|---|
| Fondo | Uno distinto por frase: gris, madera, verde `#234a30`, negro, amarillo `#e9b91c`, rojo `#8f120c` |
| Acento | Rojo tinta `#a3130c` en todas las escenas: es lo que las une |
| Tipografía | Serif (Newsreader) para narrar, condensada 900 (Big Shoulders) para el dato, a mano para el neón |
| Luz o textura | Grano a 12 cuadros por segundo y bordes oscuros |
| Formato | 1080x1920, 14-35 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| Corte | Cada 1-2 s; cada plano entra apretado un 6 % y afloja |
| 0,4-0,67 | La frase nueva empuja a la anterior, que se aplasta en perspectiva |
| 2-2,5 | Un «NO» enorme deja el mundo en blanco y negro |
| Dato | La cifra, detrás del protagonista |
| Papel | Hoja rasgada sobre madera, subrayado a mano y línea punteada |
| 23-26,5 | Un sol de rayos gira y se vuelve reloj |
| Final | Palabra en neón que parpadea al encender, y flecha |

- El ejemplo cuenta hechos comprobables: antes del tren cada ciudad tenía su hora, y en octubre de 1884 se reunieron en Washington 25 países para acordar un meridiano.
- El borde rasgado sale de un azar con semilla: no cambia entre renders.

## Cómo lograrlo
```js
pon('#a1', { transform: `perspective(900px) translateY(${-k * 210}px) rotateX(${k * 62}deg)` });   // la anterior se aplasta
pon('#relojes', { filter: 'grayscale(1) contrast(1.15) brightness(.62)' });                     // el golpe del «no»
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Contar un dato sin fuente. Antes de animar, comprueba fechas y cifras.
- Dos golpes en blanco y negro: solo funciona el primero.
- Cambiar de fondo sin repetir el rojo: parecen videos distintos.
