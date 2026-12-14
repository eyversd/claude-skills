# Estela

**Referencia:** lanzamiento de una función de IA (18,2 s, 1080x1080, 60 fps). **Gesto:** todo llega tan rápido que deja rastro, y la cámara salta de golpe a lo que importa.

**Ejemplo:** [estela.html](../ejemplos/estela.html) · [estela.mp4](../ejemplos/estela.mp4)

![Estela](../ejemplos/estela.webp)

## Cuándo
Lanzar una función, sobre todo de software o IA, a un público que ya la entiende. Redes cuadradas, X, LinkedIn.
No para explicar paso a paso ni para quien ve la app por primera vez.

## Valores
| | |
|---|---|
| Formato | 1080x1080 a 60 fps. A 30 la velocidad se vuelve saltos |
| Fondo | Blanco `#fdfdfd` con un halo radial: celeste `#8ccfff` al principio, durazno `#ffc9b5` al final |
| Tarjetas | Casi negras `#17191c`, radio 36-44 px |
| Tipografía | Grotesca con carácter (Bricolage Grotesque) 600 a 100-150 px; cada letra nace en serif cursiva (Instrument Serif) y cambia al frenar |
| Acento | `#009dff` en la luz; `#c2431c` en el botón |

## Tiempos (del ejemplo)
| Segundo | Qué pasa |
|---|---|
| 0-0,9 | El color se abre en una mancha orgánica |
| 1,4-2 | Un bloque de luz cruza y deja letras encendidas en desorden, que se apagan a negro en 0,4 s |
| 2,8-3,7 | Íconos entran girando en arco |
| 3,7-4,3 | Caen y se vuelven filas de una lista |
| 5-5,5 | La cámara entra en la fila elegida |
| 5,5-7 | Ventana: la cámara salta de un campo a otro mientras se llenan |
| 7-8,3 | Frase tecleada que corre bajo el cursor |
| 8,3-9,4 | Onda y marca |

- Curva de los viajes: `curva(.7, 0, .15, 1)`, 0,35-0,5 s.
- El desenfoque sale de la velocidad real, en una sola dirección; quieto, es cero.
- Halo: cambia de color una vez, cuando la historia pasa de problema a solución.

## Cómo lograrlo
```js
veloz(el, (s) => [(1 - sale(P(s, .3, .4))) * 160, 0], t);   // posición según el tiempo: el rastro lo calcula solo
borra(el, 30);                                              // o a mano, para un acercamiento
```
`veloz` necesita la posición como función del tiempo, no como número: así mide cuánto avanzó desde el cuadro anterior.

## Errores a evitar
- Desenfoque gaussiano normal en vez de direccional: parece falta de foco.
- Mover todo a la vez. Corre una cosa; el resto espera.
- Menos de 0,5 s de quietud tras cada llegada: no da tiempo a leer.
