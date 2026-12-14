# Obsidiana

**Referencia:** presentación de Jano Gate (44 s, 1920x1080, 30 fps). **Gesto:** el símbolo dorado se dibuja con un trazo y más tarde crece hasta volverse escena.

## Cuándo
Acceso, seguridad, salud, finanzas, lujo, o una marca con historia que contar. No para utilidades rápidas.

## Valores
| | |
|---|---|
| Fondo | `#0e1116` con dos halos dorados al 10 % y 6 %, y viñeta |
| Texto y acento | `#f3f4f6`; dorado `#c9a24a`, luz `#e7c97a` |
| Tipografía | Sora 600, 52-92 px (logo 176 px en 700); texto Inter 400, 30 px; antetítulo Inter 600, 20 px, tracking .24em |
| Textura | 64 partículas doradas de 1-3 px que suben despacio y titilan |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0,25-2,5 | Se traza el arco y, 0,75 s después, el perfil |
| 2,3-3,5 | El símbolo se corre y el nombre se revela con un recorte lateral |
| 5-12 | El mito: el símbolo en grande, una frase arriba y otra abajo; la luz sube al final |
| 12-20 | Demostración en tres frases que se suman: «Se acerca. / Te reconoce. / Abre.» |
| 20-40 | Panel: 4-6 s por tema, con etiquetas flotantes |
| 40-44 | El símbolo se vuelve a trazar y la frase de cierre lleva el acento |

- Texto: línea completa desde máscara, `expo` de 0,9 s. Filas secundarias suben 22 px en 0,7 s.
- Corte: fundido de 0,6 s de entrada y 0,4 s de salida; la escena nueva asienta de escala 1,018 a 1.
- Si hay música, corta sobre el pulso: saca la lista de pulsos y úsala como tiempos de escena.

## Cómo lograrlo
```js
traza('#arco', sale(P(lt, .25, 1.5))); traza('#perfil', sale(P(lt, 1, 1.5)));   // pathLength="1"
$('#simbolo').style.filter = `drop-shadow(0 0 ${22 * sale(P(lt, 1, 1.5))}px rgba(201,162,74,.4))`;
$('#nombre').style.clipPath = `inset(0 ${(1 - mueve(P(lt, 2.4, 1.1))) * 100}% 0 0)`;
const r = azar(7), motas = Array.from({ length: 64 }, () => ({ x: r() * 1920, y: r() * 1140, v: 8 + r() * 22, f: r() * 6.28 }));
// en render: y = (((m.y - m.v * t) % 1140) + 1140) % 1140, alfa .55 + .45 * Math.sin(t + m.f)
```

## Errores a evitar
- Dorado en grandes superficies: es trazo, luz y una palabra.
- Degradados metálicos. El brillo sale de la sombra del trazo.
