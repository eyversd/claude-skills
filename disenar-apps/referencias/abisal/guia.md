# Abisal

**Referencia:** YouTube2MD (`YouTube2MD`: `popup.css`, `styles.css`).

**Idea:** leer bajo el agua. La serif da la voz, el vidrio deja ver que hay algo detrás.

| Token | Claro | Oscuro |
|---|---|---|
| Fondo | `#F1F8FC` | `#00131F` |
| Texto | `#00131F` | `#F1F8FC` |
| Secundario | `#3D5B6E` | `#9FBCCD` |
| Acento | `#003D63` | `#A6D7F0` |
| Vidrio | blanco al 50 %, borde negro al 14 % | `rgba(0,36,58,.45)`, borde blanco al 16 % |
| Manchas | `#A6D7F0`, `#6FB3D9` | `#003D63`, `#2F7FAE` |

- **Tipo:** Tiempos o Georgia 400 en títulos y cifras (estilo antiguo, `oldstyle-nums`); Inter o Helvetica en texto.
- **Forma:** esquinas **rectas** con vidrio. Ese contraste es lo que lo distingue del vidrio genérico.
- **Vidrio:** `blur(28px) saturate(180%)` y un brillo interior de 1 px arriba. Necesita manchas detrás, o no se ve.
- **Composición:** columna estrecha, mosaico de 2, un anillo de progreso.
- **Firma:** una palabra en cursiva por titular.

**Movimiento:** lento y continuo: manchas que derivan, anillo que se llena en 600 ms. Nada salta.

**No:** vidrio detrás de párrafos largos, dos cursivas por titular, esquinas redondas. Respeta `prefers-reduced-transparency`.

## Piezas

Vidrio recto. Las manchas van en el fondo; sin ellas no hay nada que desenfocar.

```css
.vidrio { border: 1px solid rgba(255, 255, 255, .16); background: rgba(0, 36, 58, .45); backdrop-filter: blur(28px) saturate(180%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .12), 0 12px 32px rgba(0, 0, 0, .4); }
body { background: radial-gradient(260px 220px at 0% 0%, #003d63b3, transparent 70%),
  radial-gradient(240px 240px at 100% 35%, #2f7fae59, transparent 70%), #00131f; }
@media (prefers-reduced-transparency: reduce) { .vidrio { background: #002438; backdrop-filter: none; } }
```

Una palabra en cursiva por titular: `<h1>Una tarde <em>tranquila.</em></h1>`, con `em { color: #a6d7f0; }`.

## Ver

| | |
|---|---|
| [ejemplo.html](ejemplo.html) | Pantalla completa con estos valores. Ábrela, cópiala y cambia el contenido |
| ![Ejemplo](ejemplo.webp) | El mismo encargo que los demás estilos: una app para reservar canchas |
| ![Proyecto](proyecto.webp) | YouTube2MD, el proyecto de donde sale |

El video de este estilo está en la skill `videos`, `estilos/abisal.md`.
