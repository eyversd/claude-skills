# Obsidiana

**Referencia:** Jano Gate (`jano-gate`: `marca/tokens.css`, `portico/web/`, `marca/manual`).

**Idea:** un umbral. El producto decide quién pasa, y la marca cuenta esa historia con un símbolo de una línea.

| Token | Valor | Uso |
|---|---|---|
| Obsidiana | `#0E1116` | Barra lateral, tarjeta protagonista, fondo oscuro |
| Grafito | `#1F2530` | Superficies sobre obsidiana |
| Dorado mate | `#C9A24A` | Acción principal **con texto oscuro**, trazo del símbolo |
| Dorado claro | `#E7C97A` | Cifras y estados sobre oscuro |
| Niebla | `#F3F4F6` | Fondo de trabajo |

- **Tipo:** Sora 600 en títulos y cifras; Inter en texto; antetítulos en mayúsculas con tracking .24em.
- **Composición:** trabajo en claro, marco en oscuro. Una tarjeta oscura protagonista con lo último que pasó y, al lado, «requiere atención».
- **Firma:** símbolo de dos trazos que se dibuja al cargar. Busca el mito u oficio propio del producto.
- **Acceso:** «¿Quién atiende hoy?» con perfiles grandes; luego la clave.

**Movimiento:** trazo que se dibuja (1,5 s, solo al entrar), halo dorado cuando algo se aprueba, filas que suben 22 px en 700 ms.

**No:** dorado como texto sobre blanco (no llega a 4,5:1), degradados metálicos, más de un elemento brillando.

## Piezas

Símbolo que se dibuja. Cada `path` lleva `pathLength="1"`.

```css
path { stroke: #c9a24a; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 1; animation: traza 1.5s cubic-bezier(.32, .72, 0, 1) backwards; }
@keyframes traza { from { stroke-dashoffset: 1; } }
```

Aprobado. Un solo halo, que nace y se apaga.

```css
.aprobado { animation: halo 900ms ease-out; }
@keyframes halo { from { box-shadow: 0 0 0 0 #c9a24a99; } to { box-shadow: 0 0 0 28px #c9a24a00; } }
```

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores. Ábrela, cópiala y cambia el contenido |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| ![Proyecto](proyecto.webp) | Jano Gate, el proyecto de donde sale |

El video de este estilo está en la skill `videos`, `estilos/obsidiana.md`.
