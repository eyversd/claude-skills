# Monitor

**Referencia:** demo de un menú con cambio de tema (9,6 s, 1080x1350, 60 fps). **Gesto:** la esquina de un monitor real en perspectiva, y un clic desde el que el modo claro se derrama por toda la pantalla.

**Ejemplo:** [monitor.html](../ejemplos/monitor.html) · [monitor.mp4](../ejemplos/monitor.mp4)

## Cuándo
Mostrar **una** interacción con detalle: un menú, un interruptor, un filtro. Redes, portfolio, anuncio de función. No para contar
varias funciones ni cuando la captura no tiene calidad para verse de cerca.

## Valores
| | |
|---|---|
| Formato | 1080x1350 a 60 fps; a 30 el barrido se ve cortado |
| Fondo | Pared gris cálida `#dcded9` a `#c6cac5`, sin nada más |
| Monitor | Marco negro de 44 px, canto con rejilla fina, radio 40 px. Entra cortado por la izquierda y por abajo |
| Perspectiva | `perspective: 5200px`, `rotateX(-18deg) rotateY(-27deg)`: los verticales quedan rectos |
| Profundidad | Desenfoque de 3 y 9 px que crece hacia abajo, lejos de la acción |
| Interfaz | Texto de 23 px o más en el plano; un panel grande de color que no cambia de tono entre temas |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0,2-0,65 | El cursor sube al avatar; clic a 0,75 |
| 0,75-1,1 | El menú funde y crece de 0,94 a 1; opciones con paso de 35 ms |
| 1,3-3,2 | El cursor baja y se detiene unos 0,1 s en cada opción; la banda lo sigue en 0,22 s |
| 3,45-3,9 | Clic en «Claro»: círculo desde el cursor, acelera (`x²`), borde de 46 px |
| 4,6-6,1 | Pasea por las opciones en claro: es el momento de mirar |
| 7,15-7,55 | Clic en «Oscuro»: mismo barrido de vuelta |
| 8,1-9,6 | Sale, el menú se cierra y todo vuelve al inicio |

- Cámara: deriva de 5 px y 0,7° en todo el video, con un seno de la misma duración para que el bucle cierre.
- El ejemplo cierra el menú al final; la referencia termina con él abierto.

## Cómo lograrlo
La interfaz va en HTML, dos veces, una por tema. La de encima se descubre con una máscara:
```js
revela('#otra', P(t, 3.45, .46) ** 2, x, y, 2300);                 // claro sobre oscuro
revela('#otra', P(t, 7.15, .42) ** 2, x, y, 2300, { quita: true }); // y de vuelta
ruta('#cursor', t, [[0, 300, 400], [.65, 1100, 60, .75], [1.3, 900, 180]]); // [llega, x, y, clic]
```
También sirven dos capturas de la misma pantalla, clara y oscura, con el mismo tamaño y datos. El menú sí va en HTML.
El grosor son 18 láminas con `translateZ(-4px)` cada una. El cursor vive en el plano del monitor, así hereda la perspectiva.

## Errores a evitar
- Barrido lineal o con freno: parece una cortina. Tiene que escapar.
- Borde duro en el círculo, o un fundido cruzado en vez del barrido.
- La banda cambia después de que el cursor llegó. Cambia a mitad del viaje, cuando cruza.
- Ver el monitor entero: pierde la escala y el texto deja de leerse.
