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

Estilos completos: [videos/estilos](../videos/estilos).

## Tropiezos

- `cubic-bezier(.165,.84,.44,1)` y `(.25,1,.5,1)` se llaman las dos "easeOutQuart" y no son iguales: en un recorrido de 400 px se separan hasta 17. Copia los cuatro números, no el nombre.
- Sin la curva declarada, `easing.ts` puede dar una curva y una duración distintas que encajan igual de bien. Primero `inspect.json`.
- Un movimiento hecho con `requestAnimationFrame` empieza hasta un cuadro después (16 ms) que el mismo en CSS: no lo persigas.
- En Windows, `C:\ruta` parece un protocolo de URL: ya está resuelto en `capture.ts`.
