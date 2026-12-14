# Pasos

**Referencia:** tutorial de 38,5 s (1080x1920, 30 fps) que alterna a una persona hablando con láminas. **Gesto:** planos con un titular enorme detrás del protagonista, alternados con láminas numeradas muy limpias.

**Ejemplo:** [pasos.html](../ejemplos/pasos.html) · [pasos.mp4](../ejemplos/pasos.mp4)

![Pasos](../ejemplos/pasos.webp)

## Cuándo
Enseñar a hacer algo en 2-5 pasos: guías, trucos, incorporación de clientes. Con una persona real grabada, o con un objeto.
No para un anuncio de marca: aquí manda la utilidad.

## Valores
| | |
|---|---|
| Toma | Color pleno o video; titular Anton de 330-370 px detrás, protagonista delante, subtítulo `#f5f500` de 76 px debajo |
| Lámina | Blanco roto `#f9f9f8`, retícula de 90 px casi invisible y marcas en las esquinas |
| Titular de lámina | Geist 700 a 110 px, dos líneas: qué hacer en negro y cómo en gris `#73757b` |
| Rótulos | Geist Mono 30 px: sección arriba; paso y código de tiempo abajo |
| Acento | Terracota `#b8431f`, solo en lo elegido |

## Tiempos (del ejemplo)
| Segundo | Qué pasa |
|---|---|
| 0-1,7 | Toma: titular, protagonista y promesa en el subtítulo |
| 1,7 | Corte seco a la lámina |
| 2-3,3 | Titular palabra a palabra; el teléfono sube y la lista se desplaza |
| 3,45-4,7 | Se elige uno, los demás se apagan, la línea guía saca la lupa y se copia |
| 5,2-5,8 | El teléfono se transforma en ventana de chat |
| 5,9-8,9 | Se teclea, las filas llegan cada 0,22 s y se subrayan en cadena |
| 9,8-11,6 | Corte a la toma final |

- Palabras: cada 90 ms, suben 24 px con 12 px de desenfoque, 0,35 s.
- Entre toma y lámina, corte seco. Dentro de la lámina, todo se transforma.
- El número de paso cambia solo cuando cambia el paso de verdad.

## Cómo lograrlo
```js
const m = brusca(P(lt, 3.5, .6));                       // 0 teléfono, 1 ventana
caja.width = lerp(560, 940, m); caja.borderRadius = lerp(76, 44, m);
```
Con una persona: `<video>` no sirve en el render. Extrae los cuadros con ffmpeg, recorta la silueta en una segunda capa con transparencia y pon el titular entre las dos. Solo con video propio o con permiso.

## Errores a evitar
- Que el protagonista tape el titular: debe leerse con la mitad inferior cubierta.
- Subtítulo amarillo sobre fondo claro.
- La línea guía sale de donde no es. Nace en el borde de lo elegido.
- Numerar cosas que no son pasos.
