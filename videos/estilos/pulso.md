# Pulso

**Referencia:** presentación de una app de comunidad (39,9 s, 1920x1080, 30 fps, 12/2026). **Gesto:** alterna oscuro y claro, y siempre hay un círculo que se convierte en lo siguiente.

**Ejemplo:** [pulso.html](../ejemplos/pulso.html) · [pulso.mp4](../ejemplos/pulso.mp4)

![Pulso](../ejemplos/pulso.webp)

## Cuándo
Explicar cómo funciona un servicio con varios pasos: comunidades, pagos, recompensas, plataformas. Es el más completo para 15-40 s.

## Valores
| | |
|---|---|
| Fondo | Oscuro `#0b2431` y claro `#e3f1f2`, cambiando cada 1,5-4 s |
| Acento | Uno, `#ffb224`, en cinta, anillo, cara, hilo y moneda |
| Tipografía | Geométrica (Red Hat Display) 700 a 170 px; 900 a 300 px en los ecos |
| Formato | 1920x1080, 16-40 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| Inicio | El logo es una cinta que se dibuja; la palabra entra en el acento y pasa a blanco |
| Órbita | Los íconos giran y el anillo los absorbe, con un latido por cada uno |
| 4,33-4,9 | El anillo crece y tiñe la pantalla |
| Frase | Palabra, objeto, palabra: el objeto cambia y ellas se apartan |
| 21,9-22,4 | La palabra suelta ecos arriba y abajo |
| 22,5-22,65 | La «o» final se vuelve una cara |
| 22,8-24 | De la cara sale un hilo y la cámara lo sigue hasta una moneda |
| 24,5 | La moneda crece e invierte el fondo |
| Final | Logo y lema tecleado |

- El círculo hace de costura: anillo, objeto, cara, moneda y fondo final son el mismo.
- El hilo va 0,1 s por delante de la cámara: si llega antes, se pierde; si llega después, sobra.

## Cómo lograrlo
```js
traza('#hilo path', mueve(P(h, 1, 1.2)));
pon('#mundo', { transform: `translateX(${-mueve(P(h, 1.1, 1.2)) * 2760}px)` });
// ranura(): una palabra por estado, y la píldora cambia de ancho con cada una
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Dos planos oscuros o dos claros seguidos con el mismo fondo y sin forma que los una.
- Cifras de usuarios o de dinero inventadas en la gráfica o en la moneda.
- Ecos de más de cuatro por lado.
