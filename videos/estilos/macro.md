# Macro

**Referencia:** presentación de una app de tareas (19,7 s, 1916x1078, 30 fps, 12/2026). **Gesto:** la cámara recorre la interfaz tan de cerca que cada pieza llena el plano, y entra en un botón.

**Ejemplo:** [macro.html](../ejemplos/macro.html) · [macro.mp4](../ejemplos/macro.mp4)

![Macro](../ejemplos/macro.webp)

## Cuándo
Presentar una interfaz real pieza a pieza: paneles, reservas, pedidos, tareas. Pide la interfaz hecha en HTML, no una captura, porque se amplía hasta 9 veces.

## Valores
| | |
|---|---|
| Fondo | Blanco roto `#fbfaf8` |
| Acento | `#e4572e` para la acción y verde `#2f8f4e` para lo elegido |
| Tipografía | Redondeada (Rubik) 400-700 |
| Formato | 1920x1080, 12-20 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| 0-4 | Una pieza cada vez; el texto se enfoca letra a letra |
| 4,1-4,4 | Los bordes se abren desde el centro |
| 4,7-5,1 | La tarjeta se inclina y gira |
| 5,8-6,5 | La cámara entra en su botón y el color llena la pantalla |
| 11,6-12,9 | El botón se multiplica, vuelve a ser uno y se estira: «listo» |
| 13,9-14,3 | Gira sobre su eje horizontal y detrás está la interfaz entera |
| 17,4-18,3 | Una luz dibuja la marca |

- La interfaz mide 3840x2160 y la cámara es una lista de poses: segundo, escala, punto y tres giros.
- El último tramo acelera sin frenar: el corte ocurre cuando el botón ya tapa todo.

## Cómo lograrlo
```js
const CAM = [[4.35, 1, 1920, 1015, 4, 2, 0], [4.95, 1.5, 2350, 1015, 58, 0, -32], [5.5, 9, 2719, 1013, 30, 0, -12]];
// segundo, escala, x, y, giro X, giro Y, giro Z
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Ampliar una captura: se ve borrosa. Aquí todo es HTML.
- Mostrar la interfaz completa al principio: el alejamiento final es el premio.
- Apuntar al borde del botón en vez de a su centro: la entrada se nota.
