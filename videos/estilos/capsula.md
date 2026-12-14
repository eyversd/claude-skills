# Cápsula

**Referencia:** anuncio vertical de un servicio (12,6 s, 1080x1920, 60 fps, sin un solo corte). **Gesto:** una píldora que cambia de ancho y de texto, y un punto que rebota y golpea todo lo que toca.

**Ejemplo:** [capsula.html](../ejemplos/capsula.html) · [capsula.mp4](../ejemplos/capsula.mp4)

![Cápsula](../ejemplos/capsula.webp)

## Cuándo
Contar un problema cotidiano y su solución con humor: citas, reservas, suscripciones, hábitos. Redes en vertical.
No para productos serios (salud, banca) ni para enseñar una interfaz a fondo.

## Valores
| | |
|---|---|
| Fondo | Azul muy claro `#e1f0fc`; a `#7cbdfb` durante el golpe |
| Acento | `#57a5fa` en el punto; verde `#3fce4b` y rojo `#f0626d` solo para bueno y malo |
| Tipografía | Grotesca 600 (Inter), 54 px, tracking -.045em; palabra de fondo en cursiva 900 a 330 px, gris `#a9bac7` |
| Píldora | 128 px de alto, radio total, sombra azulada suave |
| Cierre | Guías punteadas y dos estrellas de cuatro puntas que enmarcan el lema |

## Tiempos (del ejemplo)
| Segundo | Qué pasa |
|---|---|
| 0,2-0,95 | La píldora nace y el punto cae; cada contacto cambia algo |
| Cada golpe | El fondo se tiñe en 40 ms y se limpia en 380; la pieza se inclina 5-11° y vuelve |
| 1,85-3 | Una tarjeta asoma por detrás, se balancea 18° y se asienta; las letras gigantes suben cada 70 ms |
| 3-4 | Los días se ponen rojos uno a uno, cada 130 ms |
| 4,3-5,9 | Llega la solución y todo pasa a verde, cada 35 ms |
| 7,95-9,6 | Guías, estrellas y lema |

- Texto: palabra a palabra desde abajo, en azul claro que termina en negro; 90 ms entre palabras.
- No hay cortes: cada escena empuja a la siguiente.
- Es de los pocos estilos con rebote. Usa `muelle`, siempre amortiguado.

## Cómo lograrlo
```js
const ESTADOS = [[.2, 'Uf.', 230, '#cfe5fa'], [.95, 'Otra vez sin cancha', 690, '#fff']]; // entra, texto, ancho, color
ancho = lerp(previo, actual, muelle(lt, 1.3, 9));
giro  = 11 * Math.exp(-4.2 * d) * Math.cos(7 * d);   // d: segundos desde el golpe
```
`BOTES` lista los contactos del punto: hora, sitio y altura del salto. Primero decide los golpes; luego, qué cambia cada uno.

## Errores a evitar
- Que el punto pase cerca sin tocar: el golpe tiene que coincidir en el mismo cuadro.
- Más de dos cosas rebotando a la vez.
- Inclinar el texto más de 11°: deja de leerse.
