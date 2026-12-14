# Foco

**Referencia:** apertura de una app de comercio (22,7 s, horizontal, 30 fps, filmada de un monitor). **Gesto:** oscuridad con un solo foco de color que se mueve, y cada objeto se convierte en el siguiente.

**Ejemplo:** [foco.html](../ejemplos/foco.html) · [foco.mp4](../ejemplos/foco.mp4)

![Foco](../ejemplos/foco.webp)

## Cuándo
Presentar una app o una función con aire de evento: portada de web, inicio de una charla, lanzamiento.
No cuando la interfaz debe leerse entera ni con marcas claras y alegres.

## Valores
| | |
|---|---|
| Formato | 1920x1080 a 60 fps |
| Fondo | Negro verdoso `#050a05` y un foco radial `#8fe31b` que se apaga a transparente. Cambia el tono por el de la marca |
| Tipografía | Manrope 600-700, 120-170 px, tracking -.045em |
| Profundidad | Lo activo crece a 1,16 y se enfoca; lo demás baja a 0,86 con 3-10 px de desenfoque |
| Acento | Una palabra por frase, con subrayado que se dibuja |

## Tiempos (del ejemplo)
| Segundo | Qué pasa |
|---|---|
| 0,15-1,6 | El logo cruza con estela, se detiene y sale |
| 1,5-2,4 | El teléfono sube, se enciende y enseña los íconos |
| 2,65-3,5 | La cámara entra en el ícono hasta que su color llena la pantalla |
| 3,5-5,7 | Ese color encoge y es la primera fila de la lista; el foco baja de una en una |
| 5,7-7,8 | Frase en estela; al final se aplasta en una barra de luz |
| 7,7-9,5 | La barra se abre en notificación con dos contornos que se expanden |
| 9,5-11,2 | Se recoge en un punto, y el punto es el logo |

- Nada aparece ni desaparece: ícono → fila → línea → aviso → logo.
- Saltos de cámara con `curva(.8, 0, .12, 1)`.
- El foco de luz viaja despacio, 1-2 s entre puntos, y nunca se detiene del todo.

## Cómo lograrlo
```js
const LUZ = [[0, 960, 1300, 500], [.6, 960, 1180, 1000]];       // llega, x, y, radio
escala = lerp(1, 24, z ** 3);                                   // entra en el ícono: lento y luego de golpe
transformOrigin = '50% 48.75%';                                 // el centro exacto del ícono
```
Para enlazar dos escenas, el último cuadro de una y el primero de la otra comparten color, forma y sitio.

## Errores a evitar
- Entrar en el ícono con el origen mal puesto: la cámara acaba en el vecino. Compruébalo con `--cuadro`.
- Texto sobre el punto más brillante del foco.
- Dos focos a la vez.
- Verde sobre negro por costumbre: usa el color de la marca.
