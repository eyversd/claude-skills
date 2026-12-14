# Collage

**Referencia:** reel que enseña a animar al estilo del periodismo explicativo (70,8 s, 720x1280, 30 fps). **Gesto:** una escena de papel rasgado y recortes se arma sola, y una barra de órdenes la va cambiando sin rehacerla.

**Ejemplo:** [collage.html](../ejemplos/collage.html) · [collage.mp4](../ejemplos/collage.mp4)

![Collage](../ejemplos/collage.webp)

## Cuándo
Historia, cultura, viajes, noticias, o cualquier producto que transforme algo con una instrucción. Vertical, 8 a 20 s.
No para enseñar una interfaz: el papel se come el detalle.

## Valores
| | |
|---|---|
| Fondo | Carbón `#2b2a2c` con recortes de prensa al 7 %; cambia a un color plano `#1f74e8` |
| Papel | Borde rasgado `#fbf6ef` de unos 15 px alrededor de cada tira y 10 px en cada recorte |
| Título | Abril Fatface, una palabra, casi todo el ancho, girada -7° |
| Sombra | Puntos o rayas de grabado, nunca degradado ni sombra suave |
| Subtítulo | Inter Tight 800 en mayúsculas sobre caja gris `#5d5a5a`, dos o tres palabras, siempre en el mismo sitio |

## Tiempos
| Segundo del ejemplo | Qué pasa | Medido en la referencia |
|---|---|---|
| 0-0,8 | Tira y título se descubren de izquierda a derecha | Cabe en el primer segundo |
| 0,1-1,8 | El recorte principal sube desde abajo, frenando | Entrada y avance de cámara juntos: 3,9 s, pico al 3 % |
| 2,15-2,47 | Desenfoque de toda la escena; detrás llega la barra | Un golpe, unos 0,3 s |
| 4,05-4,45 | El fondo nuevo barre al viejo con filo recto | 0,47 s, pico al 23 % |
| 5,75-6,6 | Un recorte baja y el otro sube con rebote | Frena, 2,5 s contando el asentamiento |

- La cámara no para nunca: avanza un 7 % en 4 s y después un 3 %.
- La orden termina de escribirse 0,2-0,4 s antes de que la escena cambie.
- Aves y aspas van a 12 cuadros por segundo; la cámara, a todos. El desfase da el aire de hecho a mano (decisión propia, no medida).

## Cómo lograrlo
```js
const [a, b] = rasga(5, 850, 560, 170, 15);          // semilla, altura, alto, inclinación, papel que sobresale
$('.papel').style.clipPath = poli([...a, ...b]);     // debajo: el papel. Encima, la misma semilla con 0: la imagen
$('#azul').style.clipPath = `inset(0 ${(1 - mueve(P(t, 4.05, .4))) * 100}% 0 0)`;
```
`recorte(silueta, dibujo)` pone el borde de papel a un SVG. Con fotos: PNG sin fondo, la misma imagen detrás en blanco con `drop-shadow` en cuatro lados, y contraste alto.

## Errores a evitar
- Copiar el logo, el nombre o las fotos del medio imitado. Usa una palabra y un dibujo del tema del usuario.
- Bordes rasgados que cambian en cada cuadro: fija la semilla, y mueve solo el filo que avanza.
- Cambiar dos cosas con una sola orden: no se entiende qué hizo.
- Girar el título desde el centro de la página: se sale por la izquierda. Origen abajo a la izquierda de su propia caja.
