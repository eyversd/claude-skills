# Abisal

**Referencia:** presentación de YouTube2MD (29 s, 1280x720, 30 fps). **Gesto:** serif clara con una palabra en cursiva celeste sobre manchas azules que derivan.

## Cuándo
Conocimiento, lectura, notas, investigación, IA. Tono tranquilo. No para ofertas ni urgencia.

## Valores
| | |
|---|---|
| Fondo | `#00131f` con dos círculos desenfocados, `#003352` y `#12384f` |
| Texto y acento | `#f1f8fc`; cursiva `#a6d7f0`; secundario `#9fbccd` |
| Tipografía | Georgia o Tiempos 400, 88-100 px, tracking -.01em; texto Inter 26-28 px; antetítulo mono 20 px |
| Superficies | Capturas claras o vidrio: blanco al 7 %, borde blanco al 16 %, desenfoque 28 px |

## Tiempos (medidos)
| Segundo | Qué pasa |
|---|---|
| 0,1-0,4 | Aparece la placa del ícono |
| 0,5-1,1 | Las tres líneas del ícono se escriben en cadena |
| 1,1-1,5 | El nombre sube desde máscara |
| 1,8-2,2 | Lema por opacidad |
| 2,9 | Sale desenfocado |
| 3-25 | Cinco funciones de 4-5 s; el texto cambia de lado entre escenas |
| 25-29 | Frase con cursiva, plataformas en etiquetas y botón celeste |

- Texto: palabras desde máscara; la cursiva llega la última.
- Corte: desenfoque y fundido; las manchas siguen y dan la continuidad.
- Archivo de texto o código: se teclea a unos 28 caracteres por segundo con un cursor de bloque.

## Cómo lograrlo
```css
.mancha { position: absolute; width: 1100px; height: 1100px; border-radius: 50%; background: #003352; filter: blur(50px); }
.acento { font-style: italic; color: #a6d7f0; }
```
```js
$('#m1').style.transform = `translate(${60 + t * 26}px, ${40 + Math.sin(t * .4) * 60}px)`;
$('#nota').textContent = teclea(NOTA, lt, .8) + (Math.floor(lt * 2) % 2 ? '▌' : ' ');
```

## Errores a evitar
- Más de una palabra en cursiva por titular.
- Contenido de terceros sin desenfocar: miniaturas, caras y nombres van borrosos.
