# Monolito

**Referencia:** MONAD (`monad`: `src/css/tokens.css`, `src/css/movimiento.css`, `docs/MONAD-DISENO.md`).

**Idea:** precisión de instrumento. Un solo color señala lo que se puede hacer; todo lo demás es gris frío.

| Token | Claro | Oscuro |
|---|---|---|
| Fondo | `#F5F6F8` | `#0A0B0D` |
| Superficie | `#FFFFFF` con borde `#E3E5E9` | un paso más clara que el fondo |
| Texto | `#0A0B0D` | `#F5F6F8` |
| Secundario | `#5A606B` | gris frío claro |
| Acento | `#2B4BFF` (como texto `#2340E0`, 7,1:1) | `#8EA2FF` |

- **Tipo:** Geist para todo, 600 en títulos, cifras tabulares en tablas; Geist Mono solo en antetítulos.
- **Forma:** botones píldora, tarjetas de 16-20 px de radio con borde fino y sin sombra.
- **Composición:** barra lateral fija, cabecera con una acción principal, cifras clave en fila, tablas densas con aire entre bloques.
- **Firma:** el aro con punto. En productos nuevos, un símbolo geométrico de un trazo, nunca el aro de MONAD.

**Movimiento**
- Pastilla que se desliza entre pestañas (300 ms, muelle sin rebote).
- Cifras que ruedan como odómetro: solo las que cambian, 420 ms, 30 ms entre columnas.
- Vistas: bloques que suben 8 px con 2 px de desenfoque, 40 ms entre ellos.

**No:** segundo acento, degradados en botones, azul en texto que no es enlace, tarjetas flotando con sombra.

## Piezas

Pastilla que se desliza. El activo no se pinta: lo pinta la pastilla, que se mueve con las medidas del botón elegido.

```css
.pastilla { position: absolute; width: var(--w); height: var(--h); transform: translate(var(--x), var(--y));
  border-radius: 999px; transition: transform 300ms cubic-bezier(.32, .72, 0, 1), width 300ms cubic-bezier(.32, .72, 0, 1); }
```

Cifra que rueda. Una columna por dígito; `--d` es el dígito y `--i` su posición.

```css
.col  { display: block; height: 1.2em; overflow: hidden; }
.tira { display: block; white-space: pre; transform: translateY(calc(var(--d) * -1.2em));
  transition: transform 420ms cubic-bezier(.77, 0, .175, 1) calc(var(--i) * 30ms); }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores. Ábrela, cópiala y cambia el contenido |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| ![Proyecto](proyecto.webp) | MONAD, el proyecto de donde sale |

El video de este estilo está en la skill `videos`, `estilos/monolito.md`.
