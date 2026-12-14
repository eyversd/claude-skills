# Relato

**Referencia:** explicación narrada de un producto (57,9 s, 1080x1920, 30 fps). **Gesto:** la narración aparece arriba palabra a palabra, al ritmo de la voz, y una mascota de pixeles actúa lo que se dice.

**Ejemplo:** [relato.html](../ejemplos/relato.html) · [relato.mp4](../ejemplos/relato.mp4)

![Relato](../ejemplos/relato.webp)

## Cuándo
Contar una idea con voz: cómo funciona algo, por qué existe, una historia de marca. Reels y Shorts de 20 a 60 s.
Aguanta sin voz, porque el texto la lleva. No para un anuncio de 10 s.

## Valores
| | |
|---|---|
| Fondos | Negro `#0b0b0c`, hueso `#e7e8dd` y blanco: uno por capítulo |
| Texto | Arriba y siempre en el mismo sitio; 84 px, Inter Tight 500 |
| Énfasis | Negrita, o serif cursiva dentro de un recuadro azul `#2f7bff` con tiradores |
| Mascota | Propia, en rejilla de 12x13 pixeles con cuatro tintas. Es la marca, no un adorno |
| Firma | Monoespaciada pequeña, fija abajo |

## Tiempos (del ejemplo)
| Segundo | Qué pasa |
|---|---|
| Cada palabra | Entra en 0,2 s con desenfoque; la anterior baja a 45 %, salvo las claves |
| Cambio de capítulo | Círculo que crece desde el centro en 0,35 s |
| 3,5-4,5 | Una lámina gira a isométrica y se separa en capas con nombre |
| 6,7-8,2 | Contador y rejilla se llenan juntos; queda una casilla encendida |
| 10,45 | La mascota salta y el botón responde: cierre |

- Los tiempos de `GUION` salen de la locución: una marca por palabra.
- Sin voz, 0,15-0,3 s entre palabras y 0,3 s en las pausas.
- La mascota llega 0,2-0,4 s antes de lo que va a señalar.

## Cómo lograrlo
```js
$('.voz').innerHTML = trozos('Son las *siete*', ' ');
dicta('.voz', lt, [.15, .35, .5]);                    // cuándo entra cada palabra
$('#s2').style.clipPath = `circle(${mueve(P(lt, 0, .35)) * 2100}px at 540px 1000px)`;
```
La mascota se dibuja con un mapa de letras (`BOLA`), y `PASOS` dice dónde está en cada momento. Cambia el mapa por un objeto del oficio del usuario.

## Errores a evitar
- Usar la mascota de otra marca. Dibuja una propia.
- Texto y demostración diciendo cosas distintas.
- Más de dos palabras con recuadro por capítulo.
- Apagar las palabras dichas por debajo de 45 %: quien llega tarde no las lee.
