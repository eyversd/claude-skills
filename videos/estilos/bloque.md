# Bloque

**Referencia:** anuncio de una app de turnos (20,1 s, 30 fps, filmado de un monitor). **Gesto:** una frase pequeña, una palabra enorme en azul y una ola que tapa la pantalla para cambiar de tema.

**Ejemplo:** [bloque.html](../ejemplos/bloque.html) · [bloque.mp4](../ejemplos/bloque.mp4)

![Bloque](../ejemplos/bloque.webp)

## Cuándo
Anuncio directo con estructura repetida: «tu X está lista, tu Y está lista, pero Z no». Servicios, agendas, tiendas, pymes.
No para mensajes largos: cada escena tiene dos líneas.

## Valores
| | |
|---|---|
| Fondo | Blanco `#f8f9fc` y un solo azul pleno `#0038e6`; se alternan |
| Tipografía | Geométrica redondeada (Outfit) 700 a 220-250 px, tracking -.05em; frase previa 500 a 54 px |
| Ilustración | Un objeto por escena, plano, en los mismos dos colores |
| Ola | Dos capas: `#7f9dff` delante y `#0038e6` detrás, borde curvo |
| Cursor | Círculo gris translúcido de 66 px |

## Tiempos (del ejemplo)
| Segundo | Qué pasa |
|---|---|
| 0-1,6 | Frase, objeto y palabra; subrayado curvo que se dibuja en 0,4 s |
| 1,6-3 | Misma estructura, otra idea: la repetición crea la expectativa |
| 3,05-3,65 | Ola de abajo arriba: llega el «pero» |
| 5-7 | Búsqueda sin suerte; las fotos pierden el color en 0,2 s |
| 7-9 | La ola cuelga hasta media pantalla y el teléfono sube por debajo |
| 9-10,6 | Cierre: verbo, botón y clic |

- Texto grande: letra a letra cada 55 ms, sube 46 px, desenfoque de 12 px a 0, 0,38 s.
- Escenas de 1,2 a 2 s. Salida desenfocada de 0,16 s.
- Ola: 0,55 s con `curva(.5, 0, .1, 1)`; la capa pálida va 70 ms antes.

## Cómo lograrlo
```js
reparte('#s1 .gran', lt, .5, .055, .38, (el, k) => {
  el.style.opacity = k;
  el.style.transform = `translate(${(1 - k) * -26}px, ${(1 - k) * 46}px) scale(${lerp(.8, 1, k)})`;
  el.style.filter = `blur(${(1 - k) * 12}px)`;
});
```
La ola es un rectángulo más ancho que la pantalla con `border-radius` elíptico que se aplana al subir.

## Errores a evitar
- Un segundo color de acento: el estilo vive de usar uno.
- Palabra gigante de más de 9 letras: parte la idea o baja a 200 px.
- Escenas con la palabra en otra altura: el ojo debe encontrarla siempre en el mismo sitio.
