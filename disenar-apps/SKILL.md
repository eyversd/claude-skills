---
name: disenar-apps
description: Crea y rediseña apps y webs con acabado premium (espaciado, jerarquía, movimiento, portada comercial, acceso) en uno de ocho estilos - tira (claro tipo Apple), monolito (negro y cobalto, como Monad), obsidiana (negro y dorado, como Jano), editorial (mayúsculas y turquesa, como Media Downloader), abisal (azul, serif y vidrio, como YouTube2MD), suizo (blanco, mono y rojo, como el portfolio), grabo (blanco y punto naranja, como Grabo) y toma (oscuro y lima, de cine). Usar SIEMPRE que se cree una app, web, panel o landing nueva, se pida que algo se vea más premium, profesional, comercial o animado, el usuario nombre un estilo o diga "como Monad", "como Jano" o "como mi portfolio", y para guardar un estilo nuevo.
---

# Diseñar apps

Nace del análisis de seis proyectos propios (monad, rostra-pro, media-downloader, YouTube2MD, apple-rebuilt y el portfolio).
Lo que comparten no es un color: es que cada uno tiene **una idea**, **un solo sistema de espacio y movimiento** y **material real**.

| Sección | Cuándo |
|---|---|
| 1. Elegir estilo | Al empezar |
| 2. Base común (antes del código, espacio, movimiento, portada, acceso) | En todo proyecto |
| 3. Antes de entregar | Al terminar |
| 4. Crear un estilo nuevo | Si nada encaja |

## 1. Elegir estilo

Elige **uno**. Si el usuario lo nombró, es ese; si no, decide por el producto y dilo en una línea.

| Estilo | Se reconoce por | Úsalo para | Archivos |
|---|---|---|---|
| tira | Claro, silencioso, un objeto del oficio como firma; `#F5F5F7`, `#0A7A4F`, Inter; sigue `diseno-apple` | Comercio, móvil, uso diario. **Por defecto** | [guía](referencias/tira/guia.md) · [HTML](referencias/tira/ejemplo.html) |
| monolito | Negro frío `#0A0B0D`, cobalto `#8EA2FF`, Geist | Paneles densos, SaaS, deporte | [guía](referencias/monolito/guia.md) · [HTML](referencias/monolito/ejemplo.html) |
| obsidiana | Grafito `#0E1116`, dorado mate `#C9A24A`, Sora | Acceso, seguridad, recepción, lujo | [guía](referencias/obsidiana/guia.md) · [HTML](referencias/obsidiana/ejemplo.html) |
| editorial | Mayúsculas anchas, bloques planos, turquesa `#08766E`, Archivo | Utilidades, extensiones, código abierto | [guía](referencias/editorial/guia.md) · [HTML](referencias/editorial/ejemplo.html) |
| abisal | Azul profundo `#00131F`, serif con cursiva, vidrio | Lectura, notas, IA | [guía](referencias/abisal/guia.md) · [HTML](referencias/abisal/ejemplo.html) |
| suizo | Blanco, mono pequeña, un único rojo `#FF2400` | Portfolios, archivos, estudios | [guía](referencias/suizo/guia.md) · [HTML](referencias/suizo/ejemplo.html) |
| grabo | Blanco, un punto naranja `#F94A16` con ranura, Bricolage Grotesque en minúsculas | Herramientas de consumo, descargas, grabación | [guía](referencias/grabo/guia.md) · [HTML](referencias/grabo/ejemplo.html) |
| toma | Sala oscura `#0E1015`, lima `#C8F03C`, Unbounded ancha, esquinas rectas | Vídeo, cine, medios | [guía](referencias/toma/guia.md) · [HTML](referencias/toma/ejemplo.html) |

1. Lee `referencias/<estilo>/guia.md` entera: colores, letra, composición, movimiento y lo que no se hace.
2. Parte de `referencias/<estilo>/ejemplo.html`: copia sus variables y sus piezas, no su contenido.
3. Un producto usa **un** estilo. Si ya tiene marca, manda la marca: toma la estructura y el movimiento, no los colores.
4. Busca la firma propia del producto. El recibo, el arco o el cubo son de sus dueños.

Los ejemplos resuelven el mismo encargo (una app para reservar canchas) para poder compararlos.

## 2. Base común

### Antes del código

1. **La idea en una frase**: qué objeto o gesto del mundo del producto será la firma (un recibo que se imprime, un aro, un arco). Una sola.
2. **Tokens**: 4-6 colores con contraste medido en claro y oscuro, una familia tipográfica servida con la app, la escala de espacio.
3. **Pantallas reales**: móvil y escritorio son dos composiciones, no una estirada.

### Direcciones

Rutas limpias desde el primer archivo: `/inicio`, `/productos`, `/demo`. Nunca `.html`, `#` ni `?` a la vista.
Reescritura en el hosting, recursos con ruta absoluta (`/app.js`), History API, y lo mismo en el servidor local y el service worker. Abrir y recargar cualquier ruta debe funcionar; si había direcciones publicadas, las viejas llevan a las nuevas.

### Espacio

Lo que más delata una app simple es que todo está a la misma distancia. Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96.

| Entre | Separación |
|---|---|
| Ícono y su texto | 8 |
| Botones vecinos | 12 |
| Tarjetas del mismo grupo | 16 |
| Contenido y el botón que actúa sobre él | 24 |
| Título de página y contenido | 24-32 |
| Secciones | 40-48 |
| Secciones de una portada | 96-160 |

- Relleno de tarjeta 20-24; nunca menor que la separación interna.
- Usa `gap` en el contenedor, no márgenes en los hijos: así nada queda pegado cuando un elemento falta.
- Listas: una tarjeta con separadores finos, no diez tarjetas apiladas.
- Objetivo táctil 44x44 aunque el dibujo sea menor.
- Si hay CSP sin `unsafe-inline`, los `style="…"` **no se aplican**: usa clases.

### Movimiento

Copia `assets/movimiento.css`. Reglas:

| Qué | Duración | Curva |
|---|---|---|
| Pulsar, pasar el ratón | 150 ms | `--mv-sale` |
| Menú, aviso | 200 ms | `--mv-sale` |
| Hoja, diálogo | 350 ms | `--mv-sale` |
| Entrada de vista: 8-12 px, 40 ms entre bloques, máximo 6 | 400 ms | `--mv-sale` |
| Lo que se va | 25 % menos que su entrada | `--mv-entra` |
| Portada al hacer scroll: 30 px | 700-900 ms | `--mv-portada` |

- Anima `transform` y `opacity`. Nada rebota en un producto de trabajo.
- Lo frecuente casi no se mueve; lo especial (cobrar, terminar) tiene **un** momento orquestado que no bloquea.
- `prefers-reduced-motion`: todo visible y quieto. El contenido nunca depende de que corra la animación.

### Portada comercial

Orden probado: promesa en una frase con el producto a la vista → video → tres momentos de uso con capturas reales →
detalle en mosaico → preguntas con los límites reales → llamada final. Un botón principal, repetido con el mismo texto.

No inventes clientes, cifras, reseñas, logos ni premios. Si no hay prueba social, enséñalo funcionando: una demo sin cuenta vale más.

### Acceso

Deja probar antes de pedir cuenta. Di para qué sirve la cuenta. Nombra el método («Entrar con tu clave»). Recuperación desde el primer día.
Nunca guardes claves en claro (PBKDF2, Argon2 o el proveedor). Si el acceso es solo local, dilo: separa turnos, no cifra el equipo.

## 3. Antes de entregar

- [ ] Capturas en móvil (390) y escritorio (1280), claro y oscuro, **miradas**.
- [ ] Contraste 4,5:1: `node ~/.claude/skills/diseno-apple/scripts/contrast.mjs --fg "#hex" --bg "#hex"`.
- [ ] Direcciones limpias: cada ruta abre directa, recarga y responde al botón atrás.
- [ ] Teclado, foco visible, movimiento reducido, sin errores en consola.
- [ ] Estados vacío, error y carga diseñados.
- [ ] Quitar un adorno.

Para el video de presentación, skill `videos`. Para logo, marca y campañas, `marca`.

## 4. Crear un estilo nuevo

Cuando un proyecto se aleje de todos, o el usuario adjunte una referencia que no encaje:

1. Crea `referencias/<nombre>/`, con una palabra que lo describa.
2. `guia.md` con las mismas partes: idea en una frase, tabla de valores, tipo, forma, composición, firma, movimiento, lo que no se hace y una o dos piezas en código.
3. `ejemplo.html`: el encargo de las canchas, con **su** composición. Si al quitarle los colores se parece a otro estilo, todavía no es un estilo.
4. `node capturar.mjs <nombre>` y mira el resultado. Mide el contraste con `diseno-apple/scripts/contrast.mjs`.
5. Suma su fila en la sección 1 y su nombre a la descripción de arriba.

De una referencia ajena se toma el lenguaje (proporción, ritmo, color), nunca el logo, las imágenes ni los textos.

## Ver también

Si están instaladas (son de terceros), afinan un punto concreto; el estilo elegido aquí manda:

- `ui-ux-pro-max`: buscar paletas, tipografías, gráficas y reglas de uso por tipo de producto.
- `impeccable`: criticar, auditar o pulir una pantalla ya hecha.
- `emil-design-eng`, `animate`, `choreograph`: detalle de componentes y movimiento.
- `break-ui`, `fix-layout-shift`, `mobile-native`: datos extremos, saltos de contenido y sensación de app en el teléfono.
- `mengto`: una técnica visual concreta (3D, shader, vidrio, partículas).
