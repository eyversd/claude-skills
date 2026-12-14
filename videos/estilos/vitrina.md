# Vitrina

**Referencia:** anuncio vertical de un producto físico (6,9 s, 720x1280, 30 fps, 12/2026). **Gesto:** luz de ventana que se mueve sobre la pared, flores en sombra en las esquinas y el producto que llega girando.

**Ejemplo:** [vitrina.html](../ejemplos/vitrina.html) · [vitrina.mp4](../ejemplos/vitrina.mp4)

![Vitrina](../ejemplos/vitrina.webp)

## Cuándo
Producto físico: comida, cosmética, bebidas, artesanía. Con una foto recortada propia sustituye a la lata dibujada. No para software.

## Valores
| | |
|---|---|
| Fondo | Gris cálido con franjas de luz difuminadas que derivan 40-46 px |
| Acento | El del envase (`#c2410c` en el ejemplo); todo lo demás, gris y negro |
| Tipografía | Dos voces: cursiva con serif, 62 px (Playfair), y grotesca muy ancha, 84 px (Archivo 125 %) |
| Luz o textura | Sombra de ventana, flores negras fuera de foco, círculo punteado |
| Formato | 1080x1920, 7-8 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| 0-0,6 | El producto entra en arco desde una esquina, gira unos 40° y se enfoca al frenar |
| 0,67-1,33 | Una cinta pasa por detrás, de lado a lado |
| 1,9-2,3 | Cambio de foco: aparecen los demás productos en abanico desde detrás del primero |
| 3,1-3,3 | Barrido vertical: todo el mundo es una columna y sube |
| Desde 3,7 | Un ingrediente por segundo (1,1 s en la referencia) |

- Las flores giran en sentidos contrarios, a 12-14° por segundo; una cruza entera la pantalla durante el barrido y tapa el cambio.
- El producto nunca queda quieto: 5 px de flotación y 1,2° por segundo.

## Cómo lograrlo
```js
pon('#heroe', { transform: `translate(${(1 - k) * -520}px, ${(1 - k) * 560}px) rotate(${lerp(-38, 4, k)}deg)`, filter: `blur(${(1 - k) * 14}px)` });
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Entrar recto: el arco es lo que da peso.
- Inventar ingredientes o sellos: solo los que lleva el producto.
- Luz de ventana inmóvil: parece una foto pegada.
