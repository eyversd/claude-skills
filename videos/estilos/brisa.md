# Brisa

**Referencia:** anuncio vertical de software (18,75 s, 1080x1920, 60 fps, 12/2026). **Gesto:** del ruido a la calma: todo se amontona hasta que una gota luminosa borra la frase.

**Ejemplo:** [brisa.html](../ejemplos/brisa.html) · [brisa.mp4](../ejemplos/brisa.mp4)

![Brisa](../ejemplos/brisa.webp)

## Cuándo
Problema y solución con tono tranquilo: productividad, salud, finanzas personales. Más sereno que [cápsula](capsula.md).

## Valores
| | |
|---|---|
| Fondo | Gris muy claro `#f4f7f6` con una mancha de color que sube al llegar la solución |
| Acento | Uno, `#2fb39a`; los avisos llevan los suyos para parecer ruido |
| Tipografía | Plus Jakarta Sans 600, 104 px, tracking -.045em |
| Formato | 1080x1920, 12-19 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| 0-1,4 | Frase con un barrido de color por letra; detrás flotan ventanas a distinta distancia |
| 4,25-4,6 | El texto crece y atraviesa la cámara |
| Después | Desfile de tarjetas, una cada 200 ms |
| 5,93-7 | La gota cruza en 1 s y borra una frase; la otra se queda |
| 9,85-11 | El teléfono da una vuelta completa en 1,15 s y vuelve con otra pantalla |
| 15-16,5 | Un destello recorre las letras de la marca |

- La gota no tapa el texto: una máscara que va con ella lo recorta.
- El cambio de pantalla se hace cuando el teléfono enseña la espalda.

## Cómo lograrlo
```js
pon('#c', { maskImage: `linear-gradient(90deg, #000 ${gx - 70}px, transparent ${gx + 30}px)` });   // gx: la gota
pon('#tel', { transform: `rotateY(${-14 + r * 374}deg)` });  const vuelta = r > .5;
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Que la solución llegue tan rápido como el problema: desde la gota, todo va más lento.
- Avisos con marcas o nombres reales.
- Dos destellos en el cierre.
