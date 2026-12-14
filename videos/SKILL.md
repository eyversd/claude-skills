---
name: videos
description: Crea y edita videos de producto y marca - motion graphics (MP4) desde HTML animado por tiempo, en uno de veinticuatro estilos, y montaje de material grabado o generado con IA (guion, cortes, raccord, diseño sonoro, música, mezcla, subtítulos). También replica el estilo de un video de referencia y lo guarda como estilo nuevo. Usar también para el banner animado del inicio de un README (PNG animado por idioma). Usar con "crea un video motion de X" (un tema o un proyecto), y para promo, teaser, anuncio, demo, loop o presentación en video de una app o marca, para un loop de interfaz (menú, cambio de tema, carrusel de pantallas), para "haz un video como este", para rehacer uno tras un cambio de marca, y para animación SaaS en 3D, toma de producto, personaje o ilustración animada, guion gráfico, efectos de sonido o música de un video, integrar un anuncio en video grabado, o "edita este video", "haz el guion de un reel", "que enganche". La voz se hace con `voces`; el concepto de campaña, con `marca`.
---

# Videos

## Primero: qué video y con qué voz

**1. Ruta.** Se dibuja en pantalla (interfaz, textos, producto animado) → **motion**, esta página. Ya hay planos, grabados o
de IA → **edición**, [edicion/montaje.md](edicion/montaje.md). Si mezcla las dos, manda el montaje y el motion entra como un plano más.

**2. Voz.** Antes de escribir guion, escenas o sonido tiene que estar claro si el video lleva **voz en off**, **diálogo creado por
IA** o una combinación razonada por escena, porque cambia el guion entero. Búscalo en lo que ya dijo el usuario. Si falta,
detente y pregunta solo eso, en una frase; mientras tanto puedes adelantar concepto, material y estilo.
- Si pidió el video sin voz, o es un bucle sin guion (monitor, galería, cambio de tema), no preguntes: declara «sin voz» en una línea.
- Con voz, sigue con la skill `voces`: las dos llenan el mismo `guion.json`, y ella hace casting, tomas y subtítulos.

**3. Límites.** El porqué de la campaña, la oferta y la identidad son de `marca`; quién habla y cómo, de `voces`. Aquí, todo lo que
se ve, la música y la mezcla. Un proyecto que necesita las tres sigue [proyecto-completo](../marca/references/proyecto-completo.md).

## Motion

Un HTML es todo el video: `render(t)` dibuja el segundo `t`. Sin animaciones CSS ni temporizadores, así cada
render da los mismos cuadros. Solo necesita Node 22+, Chrome y ffmpeg.

| Archivo | Para qué |
|---|---|
| `plantilla.html` + `base.js` | Punto de partida y piezas: `escena`, `palabras`, `aparece`, `traza`, `camara`, `cursor`, `ruta`, `revela`, `carrusel`, `curva`, `muelle`, `trozos` + `reparte`, `dicta`, `veloz`, `borra`, `cuenta`, `teclea`, `pon`, `tinte`, `tine`, `ranura`, `orbita` |
| `render.mjs` | HTML → MP4, póster, hoja de contactos o un cuadro |
| `analizar.mjs` | Mide un video de referencia: duración, cortes, paleta, hojas de contactos |
| `navegador.mjs` | Chrome sin ventana; sirve también para capturar la app |
| `avanzado/` | 3D, personajes, Blender, sonido y video grabado. Se abre solo si el video lo pide. Adaptado de la skill `saas-animation` v2, publicado con permiso de su autor; no entra en la licencia MIT |
| `edicion/` | Montaje de planos ([montaje](edicion/montaje.md)), música por bloques ([musica](edicion/musica.md)), y mezcla, control y métricas ([entrega](edicion/entrega.md)) con `mezclar.mjs` |
| `estilos/` | Un archivo por estilo: cuándo usarlo, valores, tiempos y cómo lograrlo |
| `ejemplos/` | Videos completos y listos para adaptar: diecinueve HTML, cada uno con su MP4 y su captura |

## Elegir estilo

| Estilo | Se reconoce por | Para |
|---|---|---|
| [tira](estilos/tira.md) | Claro tipo Apple, un objeto físico protagonista | Comercio, herramientas cotidianas |
| [monolito](estilos/monolito.md) | Negro frío, una luz que viaja, capturas en perspectiva | SaaS, paneles, deporte |
| [obsidiana](estilos/obsidiana.md) | Negro y dorado, trazos que se dibujan, partículas | Acceso, seguridad, lujo, marca con mito |
| [editorial](estilos/editorial.md) | Mayúsculas anchas, cortes secos, bloques de color | Utilidades, extensiones, código abierto |
| [abisal](estilos/abisal.md) | Azul profundo, serif con cursiva, vidrio | Conocimiento, lectura, IA |

Anuncios para redes, de 10 a 60 s, con su ejemplo:

| Estilo | Se reconoce por | Para |
|---|---|---|
| [cápsula](estilos/capsula.md) | Píldora que cambia de texto y un punto que la golpea | Problema y solución con humor |
| [bloque](estilos/bloque.md) | Palabra gigante, un solo azul y olas que tapan la pantalla | Anuncio directo de servicios y pymes |
| [estela](estilos/estela.md) | Velocidad con rastro y saltos de cámara | Función nueva de software o IA |
| [relato](estilos/relato.md) | Narración palabra a palabra y mascota de pixeles | Explicar una idea, con voz o sin ella |
| [foco](estilos/foco.md) | Negro con un foco de color; cada objeto se vuelve el siguiente | Lanzamiento, portada, evento |
| [pasos](estilos/pasos.md) | Titular enorme tras el protagonista y láminas numeradas | Tutorial, guía |
| [collage](estilos/collage.md) | Papel rasgado y recortes; una barra de órdenes cambia la escena | Historia, cultura, viajes, o un producto que transforma algo |
| [vitrina](estilos/vitrina.md) | Luz de ventana, flores en sombra y el producto que llega girando | Producto físico: comida, cosmética, bebidas |
| [eclipse](estilos/eclipse.md) | Dos arcos de luz que pasan del teléfono al fondo, en negro y en blanco | Lanzamiento de una app, una sola promesa |
| [ánimo](estilos/animo.md) | Cada frase cambia el color del mundo y el ánimo del protagonista | Antes y después, hábitos, bienestar |
| [macro](estilos/macro.md) | Cámara pegada a la interfaz, pieza a pieza, que entra en un botón | Presentar una app real sin enseñarla entera hasta el final |
| [brisa](estilos/brisa.md) | Avisos que se amontonan y una gota de luz que los borra | Problema y solución con calma |
| [verso](estilos/verso.md) | Cada palabra se mueve como lo que significa | Manifiesto, voz, evento, cultura |
| [pulso](estilos/pulso.md) | Alterna oscuro y claro, y un círculo se vuelve cada cosa | Explicar un servicio por pasos, 15-40 s |
| [crónica](estilos/cronica.md) | Un mundo por frase (madera, papel, neón) y un «NO» que apaga el color | Contar un hecho real, historia de una marca |

Piezas cortas, en bucle y sin guion, para redes, portfolio o cabecera:

| Estilo | Se reconoce por | Para |
|---|---|---|
| [monitor](estilos/monitor.md) | Esquina de un monitor en perspectiva; el tema claro se derrama desde el clic | Una sola interacción, vista de cerca |
| [galería](estilos/galeria.md) | Teléfonos que avanzan uno por segundo sobre un fondo de arte | Todas las pantallas de una app móvil |
| [órbita](estilos/orbita.md) | Una silueta que se transforma sin cortes y vuelve a ser el logo | Intro de marca, bucle de íconos |
| [muestra](estilos/muestra.md) | Cortes secos, una microinteracción por plano y cierre con vidrio | Portfolio, sistema de diseño, detalles de interfaz |

Para estos diecinueve, copia su archivo de `ejemplos/` en lugar de la plantilla y cambia contenido, colores e imágenes.

**Si el usuario no elige**, escoge tú y dilo en una línea, sin preguntar: primero el objetivo (tutorial → pasos, explicar → relato,
función nueva → estela, anuncio de servicio → bloque o cápsula, lanzamiento → foco o eclipse, producto físico → vitrina, enseñar una app → macro, servicio por pasos → pulso, antes y después → ánimo, historia o cultura → collage o crónica, manifiesto → verso), después la marca que ya tiene.
Los colores, la letra y el objeto son siempre los del proyecto; del estilo se toman el ritmo y los gestos. Con solo un tema,
sin proyecto, busca qué tiene de propio ese mundo y saca de ahí el objeto, la paleta y las palabras.

## Elegir técnica

La plantilla normal basta para casi todo. Sube de nivel solo si la idea lo pide; el render es el mismo para todas.

| Si el video necesita | Parte de | Lee |
|---|---|---|
| Interfaz real, titulares, cursor | `plantilla.html` | El estilo elegido |
| Interfaz volando en 3D, modelos GLB | `avanzado/template-3d.html` + `scripts/gl3d.js` | [engine-3d](avanzado/engine-3d.md) |
| Ilustraciones o personajes que se mueven | `avanzado/template-2d.html` + `scripts/puppet.js` | [engine-2d-puppet](avanzado/engine-2d-puppet.md) |
| Producto físico con luz de estudio, silueta | `avanzado/scripts/blender/` (pide Blender) | [blender](avanzado/blender.md) |
| Terminar dentro de un video grabado | `avanzado/scripts/compose_into_clip.py` | [into-footage](avanzado/into-footage.md) |
| Efectos en su instante exacto | `avanzado/scripts/mix.py` | [sound-and-music](avanzado/sound-and-music.md) |
| Elegir la música | El mapa por bloques | [musica](edicion/musica.md) |
| Juntar voz, música, ambiente y efectos | `edicion/mezclar.mjs` | [entrega](edicion/entrega.md) |

Antes de diseñar un anuncio lee [style-rules](avanzado/style-rules.md); si algo se ve mal, [pitfalls](avanzado/pitfalls.md).
Si una regla choca con el estilo elegido, manda el estilo.

Los `.py` piden `python -m pip install --user numpy scipy pillow opencv-python`. En Windows usa `python`, no `python3`,
con `PYTHONUTF8=1`. Si falta algo, dilo antes de empezar.

## Crear un video

1. **Material real.** Logo, colores y fuentes del proyecto, y capturas de la app con datos de ejemplo a escala 2.
   Nunca dibujes una interfaz que el producto no tiene ni inventes cifras, clientes o reseñas.
2. **Decide el final**: qué debe hacer quien lo ve (URL, tienda, registro). El resto se diseña hacia ahí.
3. **Guion numerado** antes de animar: segundo, escena, texto, qué se mueve y cómo se convierte en la siguiente.
   Anuncio, 8-20 s: 5-10 planos. Presentación, 25-35 s: logo y lema (3-4 s),
   3-5 funciones (4-6 s cada una, una sola idea y una sola acción), prueba o lista (3-4 s), cierre con lema y URL (4 s).
   Llena `avanzado/storyboard.html` con cuadros hechos con material real, captúralo
   (`node render.mjs storyboard.html guion.png --cuadro 0 --size 1920x1400`), muéstralo y **espera la aprobación**. Las notas
   no son aprobación: corrige y vuelve a mostrar. Sin guion solo los bucles cortos, los ajustes de tiempo o estilo, y si
   el usuario pide expresamente saltarlo.
4. **Copia** `plantilla.html` y `base.js` al proyecto (`marca/video/`). Los textos van en `T`, uno por idioma.
5. **Anima** con el archivo del estilo abierto. Usa sus tiempos, no los inventes. Pon todos los tiempos en un bloque arriba.
6. **Mira antes de codificar**: `node render.mjs video.html hoja.jpg --hoja`, `--cuadro 12.5` para un instante y
   `--hoja 3.1,3.2,3.3,3.4` para cada transición. Busca formas mal hechas, izquierda y derecha cambiadas, piezas que se atraviesan.
7. **Render**: `node render.mjs video.html out.mp4 --lang es --poster out.webp --at 2`. Tarda unas 3 veces la duración.
   Otro formato: `--size 1080x1350 --fps 60`. 4K: `--escala 2`, máximo dos a la vez. Fondo transparente: `salida.mov --alfa`.
8. **Revisa el MP4 final** con `analizar.mjs`, que muestra lo que de verdad quedó. Di qué comprobaste: los cuadros no son la reproducción.
9. **Sonido, con la imagen ya aprobada.** La página expone `window.EVENTS` (`[{ name, t }]`) hecho con los mismos tiempos;
   `node render.mjs video.html eventos.json --eventos` lo saca y `mix.py` coloca cada efecto en su momento. Con voz o música, la mezcla final es de `edicion/mezclar.mjs`, que comprueba niveles. No puedes oírla: dilo.
10. **Notas**: copia la página antes de cada ronda, aplica todas y guarda una versión nueva sin borrar las del usuario.

## Banner animado de README

Para el inicio de un README (una app nueva o un banner por idioma), usa `banner-readme/`: genera un PNG animado de 1280×400 en el estilo del proyecto, legible en modo claro y oscuro. Los pasos están en `banner-readme/LEEME.md`.

## Replicar una referencia

1. `node analizar.mjs referencia.mp4 carpeta`. Si es un enlace, bájalo con la skill `descargar`.
   Si dura más de un minuto, mídelo por tramos con `video.ts` de la skill `reanimate`.
2. Abre `hoja.jpg`, `entrada.jpg` (los 3 primeros segundos a 8 fps) y `cortes.jpg`. Los fundidos suaves no salen en
   `cortes`: se leen en la hoja.
3. Si el gesto es una sola curva, mídela: `ffmpeg -i ref.mp4 -vf "tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null -`
   da cuánto cambia cada cuadro. Donde sube y baja está la duración; el pico dice qué tan asimétrica es la curva. Haz lo mismo con tu render y compara.
4. Anota: ritmo (segundos por escena), tipo de corte, cómo entra el texto, qué hace la cámara, fondo, tipografía,
   color de acento y el gesto que lo hace reconocible.
5. Guárdalo con [estilos/_PLANTILLA.md](estilos/_PLANTILLA.md) y suma su fila a la tabla de arriba. Nombre de una palabra.
6. Haz una escena de 5 s, compárala con la referencia lado a lado y corrige el archivo del estilo.

Se copia el **lenguaje** (ritmo, curvas, encuadre), no el contenido: ni logos, ni música, ni planos, ni personajes ajenos.

## Reglas que separan lo premium de lo simple

- **Una idea por escena** y un solo acento de color por titular.
- **Lo que entra frena** (`expo`, `sale`), **lo que se va acelera** (`entra`), **la cámara hace ambas** (`mueve`). Nada lineal, y nada rebota salvo que el estilo lo pida (cápsula, relato).
- **Solapa**: cada elemento arranca 60-120 ms después del anterior, antes de que termine.
- **Nada quieto del todo**: la luz, la cámara o una deriva de 1-2 % siguen vivas mientras se lee.
- **Tiempo de lectura**: 0,3 s por palabra más 1 s. Si no alcanza, sobra texto.
- **La captura se ve grande**: acércate a la zona de la acción; si el texto de la interfaz no se lee a 480 px, acércate más.
- **El logo se construye**, no aparece: se traza, se abre, se imprime.
- **Cada plano se convierte en el siguiente**: una forma de este crece y es la próxima. Es el corte por defecto de un anuncio.
- **La dirección no se invierte**: nada de acercar y luego alejar. Un movimiento, una sola curva.
- **Rápido y luego lento por más tiempo**: la primera versión casi siempre va demasiado rápida.
- **Lo importante, al centro**; el logo final se centra por lo que se ve, no por el borde del archivo.
- **Principio y final limpios**: el primer y el último cuadro deben servir de miniatura.

## Antes de publicar

- **Marcas**: solo propias o con permiso. Un ejercicio para otra marca termina con «Ejercicio. Sin relación con <marca>.».
- **Material** con licencia para ese uso (video, fuentes, sonidos, modelos) y **afirmaciones** que el usuario pueda probar.
- **Privacidad**: quita datos personales y notificaciones de las capturas; pide permiso a quien aparezca.
- **ElevenLabs, Suno y otros de pago** gastan créditos del usuario: genera solo si lo pide.

## Entregar

Antes, la lista de [entrega](edicion/entrega.md). MP4 sin audio salvo que lo pidan (`--audio`, solo música con licencia), `.srt` si alguien habla, póster `.webp` y la fuente HTML junto
al video. GitHub no reproduce MP4 dentro de un README: enlaza el póster al archivo o usa un WebP animado corto.

## Ver también

Si está instalada (es de terceros): `mengto`, recetas con código para escenas 3D, ilustración animada y videos de proceso. `animation-vocabulary` da el nombre exacto de un movimiento descrito con palabras.
