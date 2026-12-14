# Aprendido

Gestos medidos en análisis anteriores. Se lee al empezar y se amplía al terminar (reglas en [SKILL.md](SKILL.md#aprender-de-cada-análisis)).

## Gestos

| Gesto | Medida | Cómo reproducirlo | Origen |
|---|---|---|---|
| Carrusel de pantallas, una por segundo | 800 ms, pico a los 200 ms, 200 ms quieto | `cubic-bezier(.4,0,.2,1)`; posición y tamaño salen del mismo valor | Video 60 fps, 12/2026 |
| Cambio de tema en círculo desde el clic | 420-460 ms, acelera sin frenar | Radio con `x²`, borde suave de 46 px | Video 60 fps, 12/2026 |
| Menú que se abre | 350 ms, opciones cada 35 ms | Opacidad y escala de 0,94 a 1 | Video 60 fps, 12/2026 |
| Telón de color con borde curvo | Unos 400 ms | Dos capas; la pálida va 70 ms antes | Video 30 fps, por confirmar |
| Palabra que entra al ritmo de la voz | Unos 200 ms con desenfoque | `blur` 10 px a 0; la anterior baja a 45 % | Video 30 fps, por confirmar |
| Círculo que cambia el fondo desde el centro | Unos 300 ms | `clip-path: circle()`, acelera y frena | Video 30 fps, por confirmar |
| Destello de fondo al golpe | 300 ms, frena, pico al 24 % | Sube en 40 ms y baja en 380 | Video 60 fps, 12/2026 |
| Palabra que cambia en ranura | 270-330 ms, una cada 530 ms | `ranura` de `videos/base.js`: la vieja sube y la nueva llega por debajo | Video 30 fps, por confirmar |
| Letras que caen teñidas y se enfrían | Cada 67 ms | `tine`: color del acento al del texto en el último 40 % del recorrido | Video 30 fps, por confirmar |
| Una forma llena la pantalla y se vuelve logo | 270 ms crece, 260 ms encoge | Crece con `entra`, encoge con `sale`; el cambio de forma, dentro del encogido | Video 60 fps, 12/2026 |
| Íconos que nacen en círculo | Uno cada 120 ms; caen al centro en 400 ms | `orbita`, con radio y escala por elemento | Video 60 fps, 12/2026 |
| Un objeto cruza y borra el texto | 1 s | Máscara degradada de 100 px que va con el objeto | Video 60 fps, 12/2026 |
| Teléfono que da una vuelta completa | 1,15 s | La pantalla cambia cuando se ve la espalda | Video 60 fps, 12/2026 |
| El texto crece y atraviesa la cámara | 350 ms | Escala x9 con `entra` y desenfoque | Video 60 fps, 12/2026 |
| Entrada de producto en arco | Unos 600 ms | Giro de 40°, desenfoque que baja con la misma curva | Video 30 fps, por confirmar |
| Golpe en blanco y negro | 2-4 cuadros, dos veces en 270 ms | `grayscale(1) contrast(9)` y escala 1,12 | Video 30 fps, por confirmar |
| Tarjetas que se despliegan | Cada 70 ms | `muelle`, cada una desde detrás de la anterior | Video 30 fps, por confirmar |
| Frase que empuja a la anterior | 270 ms | `rotateX` con perspectiva: la vieja se aplasta hacia arriba | Video 30 fps, por confirmar |
| Lista que sube con el punto quieto | Un paso cada 330 ms | Se mueve la lista, no el punto; opacidad según la distancia | Video 25 fps, por confirmar |
| Carrete de microinteracciones | Planos de 0,66-1,15 s | Corte seco con la acción ya empezada y deriva lenta | Video 30 fps, por confirmar |

Estilos completos: [videos/estilos](../videos/estilos).

## Tropiezos

- `cubic-bezier(.165,.84,.44,1)` y `(.25,1,.5,1)` se llaman las dos "easeOutQuart" y no son iguales: en un recorrido de 400 px se separan hasta 17. Copia los cuatro números, no el nombre.
- Sin la curva declarada, `easing.ts` puede dar una curva y una duración distintas que encajan igual de bien. Primero `inspect.json`.
- Un movimiento hecho con `requestAnimationFrame` empieza hasta un cuadro después (16 ms) que el mismo en CSS: no lo persigas.
- En Windows, `C:\ruta` parece un protocolo de URL: ya está resuelto en `capture.ts`.
