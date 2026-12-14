# Videos de cualquier duración

```bash
node <skill>/scripts/video.ts --in ref.mp4 --out .reanimate/<nombre>/video
```

Lee `informe.md` y después **todas** las hojas. Hay una por tramo: la mitad de los cuadros van parejos en el tiempo y la otra mitad donde algo se mueve, cada uno con su segundo.

| Dura | Qué mide | Cómo seguir |
|---|---|---|
| Hasta 3 min | Escenas y gestos, hasta 60 cuadros por segundo | Directo a la especificación |
| 3 a 20 min | Escenas y gestos a 15 por segundo | Repite sobre el tramo que importa para afinar la curva |
| Más de 20 min | Solo escenas, con los cuadros clave | Elige tramos en las hojas y repite con `--start` y `--end` |

El trabajo crece con la duración, pero la lectura no: el total de cuadros es fijo (`--cuadros 240`) y los tramos tienen un máximo (`--tramos 24`). Medido en un portátil: 12 s de video 1080p a 60 fps, 4 s; 58 s, 16 s; 51 min a 360p, 22 s.

## Acercarse por niveles

1. **Todo el video**: qué escenas hay y cuáles le interesan al usuario.
2. **El tramo**: `--start 0:12 --end 0:15.5`. Los tiempos del informe siguen siendo los del video completo.
3. **El gesto**: cuadros a 25-60 por segundo, recortados al elemento.

```bash
node <skill>/scripts/frames.ts --in ref.mp4 --out ref/frames --fps 50 --start 0:12 --end 0:13 --crop 320,180,1280,720
node <skill>/scripts/sheet.ts filmstrip --frames ref/frames --out ref/sheets
```

En un video largo, escribe la especificación tramo por tramo antes de pasar al siguiente. Así no hace falta tener todas las hojas a la vez.

## Leer la tabla de gestos

| Curva | El pico de cambio cae | Suele ser |
|---|---|---|
| frena | Antes del 30 % | Entrada: `ease-out`, `expo` |
| acelera y frena | En medio | Cámara, cambio de escena |
| acelera | Después del 70 % | Salida, o un barrido que escapa |

Es cuánto cambia la imagen, no la posición de un objeto. Un objeto grande pesa más que uno pequeño, dos a la vez se suman, y un fundido se ve como un gesto lento. Para una curva exacta, sigue el objeto en los cuadros recortados.

Los fundidos largos no cuentan como corte. Un video filmado a un monitor trae temblor: recorta la pantalla con `frames.ts --crop` antes de medir.
