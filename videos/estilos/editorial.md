# Editorial

**Referencia:** presentación de Media Downloader (29 s, 1920x1080, 30 fps). **Gesto:** titulares en mayúsculas anchas y cortes secos entre bloques de color.

## Cuándo
Extensiones, utilidades, código abierto, productos directos. No para temas delicados.

## Valores
| | |
|---|---|
| Fondo | Alterna `#0b0d13`, papel `#ecebe7` con esquina turquesa, y bloque `#08766e` |
| Texto y acento | `#14161f` o blanco; acento `#08766e` sobre claro, `#19b3a6` sobre oscuro |
| Tipografía | Archivo 800 ancho 125 %, 84-118 px, mayúsculas; etiquetas Chivo Mono 700, 20-28 px |
| Textura | Malla del ícono al 16 % en la apertura |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0,4-1,5 | El ícono aparece y el ojo se abre; la malla se enciende desde el centro |
| 1,7-2,9 | Dos líneas suben; la segunda es el acento |
| 3,5 | El ojo parpadea y corta |
| 3,9 · 9,6 · 15 | Funciones 01, 02 y 03: 5-6 s cada una |
| 19,9 | Bloque de color con lista que entra desde la derecha cada 0,25 s |
| 24,6 | Cierre: logo, lema y etiqueta con la URL |

- Texto: palabras desde máscara, paso 0,1 s, `sale` de 0,5 s.
- Corte: casi seco, con las escenas solapadas 0,4 s.
- Acción: la página se oscurece al 45 %, un marco señala la zona, el cursor llega y pulsa 1,5 s después.

## Cómo lograrlo
```js
palabras('#titulo', lt, .2, .1, .5);
$('.ventana').style.transform = `translateY(${(1 - sale(P(lt, .1, .9))) * 90}px) scale(${lerp(.92, 1, sale(P(lt, .1, .9)))})`;
$('.velo').style.opacity = .45 * Math.min(P(lt, 1.3, .6), 1 - P(lt, 4.8, .6));
$$('.fila').forEach((f, i) => { const k = sale(P(lt, .6 + i * .25, .6)); f.style.opacity = k; f.style.transform = `translateX(${(1 - k) * 80}px)`; });
```

## Errores a evitar
- Frases largas en mayúsculas: máximo cinco palabras.
- Mezclar los tres fondos en una misma escena.
