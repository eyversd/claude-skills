<p align="center">
  <img src="./.github/banner-es.png" alt="claude-skills" width="100%">
</p>

<p align="center">
  <b>Las skills de Claude Code con las que diseño, animo y documento mis proyectos.</b><br>
  <i>Para que una app nueva nunca salga simple.</i>
</p>

<p align="center">
  <a href="#qué-hay">Qué hay</a> ·
  <a href="#instalar">Instalar</a> ·
  <a href="#cómo-se-usan">Cómo se usan</a> ·
  <a href="#créditos-y-licencias">Créditos</a>
</p>

<p align="center"><sub><a href="README.md">English</a> · Español</sub></p>

<p align="center">
  <img src="./imagenes/estilos.webp" alt="La misma app de reservas en los seis estilos: Tira, Monolito, Obsidiana, Editorial, Abisal y Suizo" width="900"><br>
  <sub>El mismo encargo en los seis estilos: Tira, Monolito, Obsidiana; Editorial, Abisal y Suizo</sub>
</p>

## Qué hay

Una skill es una carpeta con un `SKILL.md`: instrucciones que Claude lee solo cuando la tarea las necesita.

### Diseño

| Skill | Qué hace |
|---|---|
| [`disenar-apps`](disenar-apps/SKILL.md) | Crea y rediseña apps y webs: direcciones limpias, espacio, movimiento, portada, acceso, lista de entrega y ocho estilos |
| [`diseno-apple`](diseno-apple/SKILL.md) | Revisa y crea interfaces con las Human Interface Guidelines de Apple. Le sumé [`web-motion.md`](diseno-apple/references/web-motion.md): espacio, curvas y escenas para la web |
| [`marca`](marca/SKILL.md) | Logo, tipografía y paleta juntos y medidos, con manual de marca. Le sumé [campañas](marca/references/creative-direction.md) y [percepción y dirección de arte](marca/references/perception.md), [fuentes](marca/references/fuentes.md) y el [orden de un proyecto completo](marca/references/proyecto-completo.md) Para una app sin marca, estudia la competencia en internet, pregunta cuántas versiones mostrar, las presenta en un artifact y guarda cada una como estilo. |

### Estilos

Los ocho estilos viven en [`disenar-apps`](disenar-apps/SKILL.md). Cada uno tiene guía (colores, tipo, composición, movimiento, lo que no se hace), ejemplo que abre en el navegador y captura del proyecto real.

| Estilo | Se reconoce por | Para | Referencia | Ejemplo |
|---|---|---|---|---|
| [tira](disenar-apps/referencias/tira/guia.md) | Claro, silencioso, un objeto del oficio | Comercio, uso diario | App de caja para tiendas | [HTML](disenar-apps/referencias/tira/ejemplo.html) |
| [monolito](disenar-apps/referencias/monolito/guia.md) | Negro frío, un acento cobalto, Geist | Paneles, SaaS, deporte | Monad | [HTML](disenar-apps/referencias/monolito/ejemplo.html) |
| [obsidiana](disenar-apps/referencias/obsidiana/guia.md) | Grafito, dorado mate, símbolo de trazo | Acceso, seguridad, lujo | Jano Gate | [HTML](disenar-apps/referencias/obsidiana/ejemplo.html) |
| [editorial](disenar-apps/referencias/editorial/guia.md) | Mayúsculas anchas, bloques planos | Utilidades, extensiones | Media Downloader | [HTML](disenar-apps/referencias/editorial/ejemplo.html) |
| [abisal](disenar-apps/referencias/abisal/guia.md) | Azul profundo, serif con cursiva, vidrio | Lectura, notas, IA | YouTube2MD | [HTML](disenar-apps/referencias/abisal/ejemplo.html) |
| [suizo](disenar-apps/referencias/suizo/guia.md) | Blanco, mono pequeña, un solo rojo | Portfolios, estudios | eyversd | [HTML](disenar-apps/referencias/suizo/ejemplo.html) |
| [grabo](disenar-apps/referencias/grabo/guia.md) | Blanco, un punto naranja con ranura, Bricolage en minúsculas | Herramientas de consumo, descargas | Grabo (antes Media Downloader) | [HTML](disenar-apps/referencias/grabo/ejemplo.html) |
| [toma](disenar-apps/referencias/toma/guia.md) | Sala oscura, lima, Unbounded ancha, esquinas rectas | Vídeo, cine, medios | Media Downloader (propuesta de marca B) | [HTML](disenar-apps/referencias/toma/ejemplo.html) |

### Video

| Skill | Qué hace |
|---|---|
| [`videos`](videos/SKILL.md) | Videos de producto en MP4 desde un HTML que dibuja cada segundo, en veinticuatro [estilos](videos/estilos). Cada uno documenta tiempos, valores, cómo lograrlo y errores a evitar. También [monta](videos/edicion/montaje.md) planos grabados o de IA, elige la [música](videos/edicion/musica.md) y [mezcla](videos/edicion/entrega.md) También hace el [banner animado del README](videos/banner-readme/LEEME.md), un PNG por idioma que se ve en modo claro y oscuro. |
| [`voces`](voces/SKILL.md) | Voz en off o diálogo con ElevenLabs desde un solo guion: revisa tiempos, genera tomas, comprueba que digan lo escrito y entrega la pista con subtítulos. No gasta créditos sin `--gasta` |
| [`reanimate`](reanimate/SKILL.md) | Mide y reconstruye animaciones de una web o de un video de cualquier duración, y compara el clon cuadro a cuadro. Lee el código con REA y anota lo que [aprende](reanimate/aprendido.md) |
| [`real-sfx`](real-sfx/SKILL.md) | Pone efectos de sonido grabados en el cuadro exacto de un video (HyperFrames, grabaciones de pantalla, cualquier MP4), los mezcla y puntúa el resultado |
| [`earshot`](earshot/SKILL.md) | Escucha un render y dice si los sonidos caen en sincronía y qué corregir; también crea en código los sonidos que falten |
| [`sonidos`](sonidos/README.md) | Efectos de sonido para esas dos, con la licencia y la atribución de cada archivo |

<p align="center">
  <img src="./imagenes/videos.webp" alt="Seis estilos de video: cápsula, bloque, relato y pasos; estela y foco" width="900"><br>
  <sub>Cápsula, Bloque, Relato y Pasos; Estela y Foco</sub>
</p>

| Estilo | Se reconoce por | Para | Video |
|---|---|---|---|
| [capsula](videos/estilos/capsula.md) | Píldora que cambia de texto y un punto que la golpea | Problema y solución con humor | [MP4](videos/ejemplos/capsula.mp4) · [HTML](videos/ejemplos/capsula.html) |
| [bloque](videos/estilos/bloque.md) | Palabra gigante, un solo azul, olas que tapan la pantalla | Anuncio directo | [MP4](videos/ejemplos/bloque.mp4) · [HTML](videos/ejemplos/bloque.html) |
| [estela](videos/estilos/estela.md) | Velocidad con rastro y saltos de cámara | Función nueva | [MP4](videos/ejemplos/estela.mp4) · [HTML](videos/ejemplos/estela.html) |
| [relato](videos/estilos/relato.md) | Narración palabra a palabra y mascota de pixeles | Explicar una idea | [MP4](videos/ejemplos/relato.mp4) · [HTML](videos/ejemplos/relato.html) |
| [foco](videos/estilos/foco.md) | Negro con un foco de color; cada objeto se vuelve el siguiente | Lanzamiento | [MP4](videos/ejemplos/foco.mp4) · [HTML](videos/ejemplos/foco.html) |
| [pasos](videos/estilos/pasos.md) | Titular enorme y láminas numeradas | Tutorial | [MP4](videos/ejemplos/pasos.mp4) · [HTML](videos/ejemplos/pasos.html) |
| [collage](videos/estilos/collage.md) | Papel rasgado y recortes; una barra de órdenes cambia la escena | Historia, cultura, viajes | [MP4](videos/ejemplos/collage.mp4) · [HTML](videos/ejemplos/collage.html) |
| [monitor](videos/estilos/monitor.md) | Esquina de un monitor; el tema se derrama desde el clic | Una interacción | [MP4](videos/ejemplos/monitor.mp4) · [HTML](videos/ejemplos/monitor.html) |
| [galeria](videos/estilos/galeria.md) | Teléfonos que avanzan uno por segundo | Pantallas de una app | [MP4](videos/ejemplos/galeria.mp4) · [HTML](videos/ejemplos/galeria.html) |
| [orbita](videos/estilos/orbita.md) | Una silueta que se transforma sin cortes y vuelve a ser el logo | Intro de marca, bucle de íconos | [MP4](videos/ejemplos/orbita.mp4) · [HTML](videos/ejemplos/orbita.html) |
| [vitrina](videos/estilos/vitrina.md) | Luz de ventana, flores en sombra y el producto que llega girando | Producto físico: comida, cosmética, bebidas | [MP4](videos/ejemplos/vitrina.mp4) · [HTML](videos/ejemplos/vitrina.html) |
| [eclipse](videos/estilos/eclipse.md) | Dos arcos de luz que pasan del teléfono al fondo, en negro y en blanco | Lanzamiento de una app, una sola promesa | [MP4](videos/ejemplos/eclipse.mp4) · [HTML](videos/ejemplos/eclipse.html) |
| [animo](videos/estilos/animo.md) | Cada frase cambia el color del mundo y el ánimo del protagonista | Antes y después, hábitos, bienestar | [MP4](videos/ejemplos/animo.mp4) · [HTML](videos/ejemplos/animo.html) |
| [muestra](videos/estilos/muestra.md) | Cortes secos, una microinteracción por plano y cierre con vidrio | Portfolio, sistema de diseño, detalles de interfaz | [MP4](videos/ejemplos/muestra.mp4) · [HTML](videos/ejemplos/muestra.html) |
| [macro](videos/estilos/macro.md) | Cámara pegada a la interfaz, pieza a pieza, que entra en un botón | Presentar una app real sin enseñarla entera hasta el final | [MP4](videos/ejemplos/macro.mp4) · [HTML](videos/ejemplos/macro.html) |
| [brisa](videos/estilos/brisa.md) | Avisos que se amontonan y una gota de luz que los borra | Problema y solución con calma | [MP4](videos/ejemplos/brisa.mp4) · [HTML](videos/ejemplos/brisa.html) |
| [verso](videos/estilos/verso.md) | Cada palabra se mueve como lo que significa | Manifiesto, voz, evento, cultura | [MP4](videos/ejemplos/verso.mp4) · [HTML](videos/ejemplos/verso.html) |
| [pulso](videos/estilos/pulso.md) | Alterna oscuro y claro, y un círculo se vuelve cada cosa | Explicar un servicio por pasos, 15-40 s | [MP4](videos/ejemplos/pulso.mp4) · [HTML](videos/ejemplos/pulso.html) |
| [cronica](videos/estilos/cronica.md) | Un mundo por frase (madera, papel, neón) y un «NO» que apaga el color | Contar un hecho real, historia de una marca | [MP4](videos/ejemplos/cronica.mp4) · [HTML](videos/ejemplos/cronica.html) |

<p align="center">
  <a href="videos/ejemplos/monitor.mp4"><img src="./videos/ejemplos/monitor.webp" alt="Monitor: un menú cambia la pantalla de claro a oscuro" height="380"></a>
  <a href="videos/ejemplos/galeria.mp4"><img src="./videos/ejemplos/galeria.webp" alt="Galería: pantallas de una app sobre una cancha" height="380"></a>
</p>

### Trabajo

| Skill | Qué hace |
|---|---|
| [`memoria`](memoria/SKILL.md) | Guarda errores, decisiones y patrones en una bóveda de Obsidian, en notas de 3 líneas enlazadas. Cada nota dice qué IA la editó por última vez, y [AGENTS.md](memoria/AGENTS.md) explica a Codex, Antigravity, Gemini y otras cómo leer y cambiar la bóveda y usar estas skills |
| [`tareas`](tareas/SKILL.md) | Resuelve actividades en Word, Excel o PDF a partir de las instrucciones de una carpeta |
| [`descargar`](descargar/SKILL.md) | Descarga videos, audio, fotos o archivos desde uno o varios enlaces |
| [`adaptar-cv`](adaptar-cv/SKILL.md) | Busca vacantes en Computrabajo, LinkedIn, Jooble, Workable o los sitios que digas, adapta un CV a cada una, en español o inglés, y genera el PDF. Lo que aún se está aprendiendo sale rotulado así, y una clave mal escrita detiene la generación |

## Instalar

Todas, en Windows (PowerShell):

```powershell
git clone https://github.com/eyversd/claude-skills.git
Copy-Item claude-skills\* "$HOME\.claude\skills\" -Recurse -Force -Exclude README*, CLAUDE.md, LICENSE, imagenes, .git*
```

En macOS o Linux:

```bash
git clone https://github.com/eyversd/claude-skills.git
mkdir -p ~/.claude/skills && cp -R claude-skills/*/ ~/.claude/skills/ && rm -rf ~/.claude/skills/imagenes
```

Reemplaza las skills que tengan el mismo nombre. Para una sola, copia su carpeta a `~/.claude/skills/`. Después:

- **`diseno-apple`**: descarga las páginas de Apple con `node ~/.claude/skills/diseno-apple/scripts/pull-hig.mjs`. No están aquí porque son texto de Apple. Sin ellas funciona, pero cita de memoria y lo dice.
- **`memoria`**: cambia `<RUTA DE TU BÓVEDA>` en su `SKILL.md`. Para que el índice se cargue solo en cada sesión, agrega en `~/.claude/settings.json`: `"hooks": {"SessionStart": [{"hooks": [{"type": "command", "command": "cat \"<BÓVEDA>/_indice.md\""}]}]}`.
- **[`CLAUDE.md`](CLAUDE.md)**: mis reglas globales. Copia las que quieras a `~/.claude/CLAUDE.md`.
- **`descargar`**: necesita `python -m pip install --user yt-dlp gallery-dl` y ffmpeg.
- **`adaptar-cv`**: necesita Node y Chrome. Copia `ejemplo/` a `~/Documents/CV por vacante/` y pon tu perfil; no lo subas a ningún repositorio.
- **`videos`**: necesita Node 22+, Chrome y ffmpeg.
- **`voces`**: necesita Node 22+, ffmpeg y tu clave en la variable `ELEVENLABS_API_KEY`. Nunca la escribas en un archivo.
- **`reanimate`**: necesita Node 24.2+, Chrome y ffmpeg. Una vez: `cd ~/.claude/skills/reanimate/scripts && npm run preparar`.

Algunas skills mencionan otras que uso y no escribí. Son opcionales y no están copiadas aquí: [impeccable](https://github.com/pbakaus/impeccable), [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Emil Kowalski](https://github.com/emilkowalski/skills), [Meng To](https://github.com/MengTo/Skills).

## Cómo se usan

Claude las activa solo según lo que pidas. También puedes llamarlas por su nombre con `/`.

| Si escribes | Se usa |
|---|---|
| «Crea una app para reservar canchas» | `disenar-apps`, y el estilo que mejor encaje |
| «Rediséñala como Jano» | `disenar-apps`, obsidiana |
| «Revisa esta pantalla según Apple» | `diseno-apple` |
| «Haz un video de mi app» | `videos` |
| «Haz un loop del cambio de tema» | `videos`, estilo monitor |
| «Haz un video como este» y adjuntas el MP4 | `videos`: lo mide, guarda el estilo y lo aplica |
| «Crea un video motion de mi app» | `videos`, con el estilo que encaje |
| «Ponle una voz que suene humana» | `voces` |
| «Planea el lanzamiento: marca, video y locución» | `marca`, después `videos` y `voces` |
| «Clona esta animación» y pegas el enlace | `reanimate` |
| «dl» y uno o varios enlaces | `descargar` |
| «Adapta mi CV a esta vacante» y el enlace | `adaptar-cv` |
| «Busca vacantes de IA en remoto de los últimos 7 días» | `adaptar-cv` |

Para un video con la mano:

```bash
node videos/analizar.mjs referencia.mp4 medidas      # cortes, paleta y hojas de contactos
node videos/render.mjs video.html hoja.jpg --hoja    # ver antes de codificar
node videos/render.mjs video.html final.mp4 --lang es --poster final.webp --at 2
```

## Créditos y licencias

| Carpeta | Autor | Licencia |
|---|---|---|
| `diseno-apple` | [Peilin Wu](https://github.com/dickwu/apple-design-skill), con `web-motion.md` de eyversd | MIT, ver [LICENSE](diseno-apple/LICENSE) y [NOTICE](diseno-apple/NOTICE.md) |
| `marca` | Fatih Aydost, con `creative-direction.md`, `perception.md`, `fuentes.md` y `proyecto-completo.md` de eyversd | MIT, ver [LICENSE](marca/LICENSE) |
| `reanimate` | [Niaz Morshed](https://github.com/NiazMorshed2007/reanimate), adaptada y ampliada por eyversd | MIT, ver [LICENSE](reanimate/LICENSE) y [NOTICE](reanimate/NOTICE.md) |
| `real-sfx` | [Clipwing](https://github.com/Clipwing/skills) | Scripts MIT, según su [README](real-sfx/README.md); uisfx incluido: código MIT, sonidos CC0 |
| `earshot` | [Leon Lin](https://github.com/Leonxlnx/earshot) | MIT, ver [LICENSE](earshot/LICENSE) |
| `sonidos` | Kenney, autores de Openverse, earshot | Por archivo: CC0, CC BY, CC BY-NC o CC BY-SA, ver [sonidos](sonidos/README.md). No entra en la licencia MIT |
| `videos/avanzado` | Adaptado de la skill `saas-animation` v2 por eyversd | Publicado con permiso del autor. No entra en la licencia MIT |
| El resto | [eyversd](https://github.com/eyversd) | MIT, ver [LICENSE](LICENSE) |

`memoria` toma ideas de [obs-memory](https://github.com/adamtylerlynch/obsidian-agent-memory-skills), [Claudeception](https://github.com/blader/Claudeception) y [self-improvement](https://github.com/pskoett/pskoett-ai-skills), sin copiar su código. Las Human Interface Guidelines son de Apple; este repositorio no está afiliado a Apple ni a Anthropic.
