<p align="center">
  <img src="./.github/banner-en.png" alt="claude-skills" width="100%">
</p>

<p align="center">
  <b>The Claude Code skills I use to design, animate and document my projects.</b><br>
  <i>So a new app never comes out plain.</i>
</p>

<p align="center">
  <a href="#whats-inside">What's inside</a> ·
  <a href="#install">Install</a> ·
  <a href="#how-to-use-them">How to use them</a> ·
  <a href="#credits-and-licenses">Credits</a>
</p>

<p align="center"><sub>English · <a href="README-ES.md">Español</a></sub></p>

<p align="center">
  <img src="./imagenes/estilos.webp" alt="The same booking app in all six styles: Tira, Monolito, Obsidiana, Editorial, Abisal and Suizo" width="900"><br>
  <sub>The same brief in all six styles: Tira, Monolito, Obsidiana; Editorial, Abisal and Suizo</sub>
</p>

## What's inside

A skill is a folder with a `SKILL.md`: instructions Claude reads only when the task needs them. Most of these are written in Spanish; Claude follows them in any language.

### Design

| Skill | What it does |
|---|---|
| [`disenar-apps`](disenar-apps/SKILL.md) | Creates and redesigns apps and sites: clean URLs, spacing, motion, landing page, sign-in, a delivery checklist and eight styles |
| [`diseno-apple`](diseno-apple/SKILL.md) | Reviews and builds interfaces with Apple's Human Interface Guidelines. I added [`web-motion.md`](diseno-apple/references/web-motion.md): spacing, curves and scenes for the web |
| [`marca`](marca/SKILL.md) | Logo, type and palette built together and measured, with a brand manual. I added [campaigns](marca/references/creative-direction.md) and [perception and art direction](marca/references/perception.md), [sources](marca/references/fuentes.md) and the [order of a full project](marca/references/proyecto-completo.md) For an app with no brand, it studies competitors online, asks how many versions to show, presents them in an artifact and saves each one as a style. |

### Styles

The eight styles live in [`disenar-apps`](disenar-apps/SKILL.md). Each has a guide (colors, type, layout, motion, what to avoid), an example that opens in the browser and a screenshot of the real project.

| Style | You know it by | For | Reference | Example |
|---|---|---|---|---|
| [tira](disenar-apps/referencias/tira/guia.md) | Light, quiet, one object from the trade | Retail, everyday apps | A till app for shops | [HTML](disenar-apps/referencias/tira/ejemplo.html) |
| [monolito](disenar-apps/referencias/monolito/guia.md) | Cold black, one cobalt accent, Geist | Dashboards, SaaS, sport | Monad | [HTML](disenar-apps/referencias/monolito/ejemplo.html) |
| [obsidiana](disenar-apps/referencias/obsidiana/guia.md) | Graphite, matte gold, a line-drawn symbol | Access, security, luxury | Jano Gate | [HTML](disenar-apps/referencias/obsidiana/ejemplo.html) |
| [editorial](disenar-apps/referencias/editorial/guia.md) | Wide capitals, flat blocks | Utilities, extensions | Media Downloader | [HTML](disenar-apps/referencias/editorial/ejemplo.html) |
| [abisal](disenar-apps/referencias/abisal/guia.md) | Deep blue, serif with italics, glass | Reading, notes, AI | YouTube2MD | [HTML](disenar-apps/referencias/abisal/ejemplo.html) |
| [suizo](disenar-apps/referencias/suizo/guia.md) | White, small mono type, a single red | Portfolios, studios | eyversd | [HTML](disenar-apps/referencias/suizo/ejemplo.html) |
| [grabo](disenar-apps/referencias/grabo/guia.md) | White, one orange slotted dot, lowercase Bricolage | Consumer tools, downloads | Grabo (formerly Media Downloader) | [HTML](disenar-apps/referencias/grabo/ejemplo.html) |
| [toma](disenar-apps/referencias/toma/guia.md) | Dark cinema, lime, wide Unbounded, square corners | Video, film, media | Media Downloader (brand proposal B) | [HTML](disenar-apps/referencias/toma/ejemplo.html) |

### Video

| Skill | What it does |
|---|---|
| [`videos`](videos/SKILL.md) | Product videos in MP4 from an HTML page that draws every second, in twenty-four [styles](videos/estilos). Each one documents its timings, values, how to build it and mistakes to avoid. It also [edits](videos/edicion/montaje.md) recorded or AI shots, picks the [music](videos/edicion/musica.md) and [mixes](videos/edicion/entrega.md) It also makes the [animated README banner](videos/banner-readme/LEEME.md), one PNG per language that reads in light and dark mode. |
| [`voces`](voces/SKILL.md) | Voiceover or dialogue with ElevenLabs from a single script file: checks timings, generates takes, confirms they say what was written and delivers the track with subtitles. Spends no credits without `--gasta` |
| [`reanimate`](reanimate/SKILL.md) | Measures and rebuilds animations from a website or a video of any length, then compares the clone frame by frame. Reads the code with REA and writes down what it [learns](reanimate/aprendido.md) |
| [`real-sfx`](real-sfx/SKILL.md) | Places real recorded sound effects on the exact frame of a video (HyperFrames, screen recordings, any MP4), mixes them and scores the result |
| [`earshot`](earshot/SKILL.md) | Listens to a render and says whether the sounds land in sync and what to fix; it can also make missing sounds in code |
| [`sonidos`](sonidos/README.md) | Sound effects for those two, with the license and credit line of every file |

<p align="center">
  <img src="./imagenes/videos.webp" alt="Six video styles: capsula, bloque, relato and pasos; estela and foco" width="900"><br>
  <sub>Capsula, Bloque, Relato and Pasos; Estela and Foco</sub>
</p>

| Style | You know it by | For | Video |
|---|---|---|---|
| [capsula](videos/estilos/capsula.md) | Pill that changes its text while a dot hits it | A problem and its fix, with humor | [MP4](videos/ejemplos/capsula.mp4) · [HTML](videos/ejemplos/capsula.html) |
| [bloque](videos/estilos/bloque.md) | Giant word, one blue, waves that cover the screen | Straight ad | [MP4](videos/ejemplos/bloque.mp4) · [HTML](videos/ejemplos/bloque.html) |
| [estela](videos/estilos/estela.md) | Speed with trails and camera jumps | New feature | [MP4](videos/ejemplos/estela.mp4) · [HTML](videos/ejemplos/estela.html) |
| [relato](videos/estilos/relato.md) | Word-by-word narration and a pixel mascot | Explain an idea | [MP4](videos/ejemplos/relato.mp4) · [HTML](videos/ejemplos/relato.html) |
| [foco](videos/estilos/foco.md) | Black with one colored light; each object becomes the next | Launch | [MP4](videos/ejemplos/foco.mp4) · [HTML](videos/ejemplos/foco.html) |
| [pasos](videos/estilos/pasos.md) | Huge headline and numbered slides | Tutorial | [MP4](videos/ejemplos/pasos.mp4) · [HTML](videos/ejemplos/pasos.html) |
| [collage](videos/estilos/collage.md) | Torn paper and cutouts; a prompt bar changes the scene | History, culture, travel | [MP4](videos/ejemplos/collage.mp4) · [HTML](videos/ejemplos/collage.html) |
| [monitor](videos/estilos/monitor.md) | Corner of a monitor; the theme spills from the click | One interaction | [MP4](videos/ejemplos/monitor.mp4) · [HTML](videos/ejemplos/monitor.html) |
| [galeria](videos/estilos/galeria.md) | Phones moving one per second | App screens | [MP4](videos/ejemplos/galeria.mp4) · [HTML](videos/ejemplos/galeria.html) |
| [orbita](videos/estilos/orbita.md) | One silhouette that keeps morphing until it is the logo again | Brand intro, icon loop | [MP4](videos/ejemplos/orbita.mp4) · [HTML](videos/ejemplos/orbita.html) |
| [vitrina](videos/estilos/vitrina.md) | Window light, shadow flowers and a product that spins in | Physical product | [MP4](videos/ejemplos/vitrina.mp4) · [HTML](videos/ejemplos/vitrina.html) |
| [eclipse](videos/estilos/eclipse.md) | Two arcs of light that move from the phone to the backdrop | App launch, a single promise | [MP4](videos/ejemplos/eclipse.mp4) · [HTML](videos/ejemplos/eclipse.html) |
| [animo](videos/estilos/animo.md) | Each line changes the color of the world and the mood of its hero | Before and after, habits, wellness | [MP4](videos/ejemplos/animo.mp4) · [HTML](videos/ejemplos/animo.html) |
| [muestra](videos/estilos/muestra.md) | Hard cuts, one micro-interaction per shot and a glass ending | Portfolio, design system | [MP4](videos/ejemplos/muestra.mp4) · [HTML](videos/ejemplos/muestra.html) |
| [macro](videos/estilos/macro.md) | Camera glued to the interface, piece by piece, until it dives into a button | Introducing a real app | [MP4](videos/ejemplos/macro.mp4) · [HTML](videos/ejemplos/macro.html) |
| [brisa](videos/estilos/brisa.md) | Alerts pile up until a drop of light wipes them away | A problem and its fix, calmly | [MP4](videos/ejemplos/brisa.mp4) · [HTML](videos/ejemplos/brisa.html) |
| [verso](videos/estilos/verso.md) | Every word moves like its meaning | Manifesto, voice, event | [MP4](videos/ejemplos/verso.mp4) · [HTML](videos/ejemplos/verso.html) |
| [pulso](videos/estilos/pulso.md) | Dark and light take turns while one circle becomes everything | Explaining a service step by step | [MP4](videos/ejemplos/pulso.mp4) · [HTML](videos/ejemplos/pulso.html) |
| [cronica](videos/estilos/cronica.md) | One world per line (wood, paper, neon) and a «NO» that drains the color | Telling a true story | [MP4](videos/ejemplos/cronica.mp4) · [HTML](videos/ejemplos/cronica.html) |

<p align="center">
  <a href="videos/ejemplos/monitor.mp4"><img src="./videos/ejemplos/monitor.webp" alt="Monitor: a menu switches the screen from light to dark" height="380"></a>
  <a href="videos/ejemplos/galeria.mp4"><img src="./videos/ejemplos/galeria.webp" alt="Gallery: app screens over a sports court" height="380"></a>
</p>

### Work

| Skill | What it does |
|---|---|
| [`memoria`](memoria/SKILL.md) | Keeps errors, decisions and patterns in an Obsidian vault, as linked 3-line notes. Each note records which AI last edited it, and [AGENTS.md](memoria/AGENTS.md) tells Codex, Antigravity, Gemini and others how to read and change the vault and use these skills |
| [`tareas`](tareas/SKILL.md) | Prepares coursework in Word, Excel or PDF from the instructions in a folder |
| [`descargar`](descargar/SKILL.md) | Downloads videos, audio, photos or files from one or several links |
| [`adaptar-cv`](adaptar-cv/SKILL.md) | Searches job openings on Computrabajo, LinkedIn, Jooble, Workable or the sites you name, tailors a CV to each one, in Spanish or English, and builds the PDF. Skills still being learned are labelled as such, and a misspelt key stops the build |

## Install

All of them, on Windows (PowerShell):

```powershell
git clone https://github.com/eyversd/claude-skills.git
Copy-Item claude-skills\* "$HOME\.claude\skills\" -Recurse -Force -Exclude README*, CLAUDE.md, LICENSE, imagenes, .git*
```

On macOS or Linux:

```bash
git clone https://github.com/eyversd/claude-skills.git
mkdir -p ~/.claude/skills && cp -R claude-skills/*/ ~/.claude/skills/ && rm -rf ~/.claude/skills/imagenes
```

This replaces skills with the same name. For just one, copy its folder into `~/.claude/skills/`. Then:

- **`diseno-apple`**: download Apple's pages with `node ~/.claude/skills/diseno-apple/scripts/pull-hig.mjs`. They are not here because the text belongs to Apple. The skill works without them, but cites from memory and says so.
- **`memoria`**: replace `<RUTA DE TU BÓVEDA>` in its `SKILL.md` with your vault path. To load the index at the start of every session, add this to `~/.claude/settings.json`: `"hooks": {"SessionStart": [{"hooks": [{"type": "command", "command": "cat \"<VAULT>/_indice.md\""}]}]}`.
- **[`CLAUDE.md`](CLAUDE.md)**: my global rules. Copy the parts you want into `~/.claude/CLAUDE.md`.
- **`descargar`**: needs `python -m pip install --user yt-dlp gallery-dl` and ffmpeg.
- **`adaptar-cv`**: needs Node and Chrome. Copy `ejemplo/` to `~/Documents/CV por vacante/` and fill in your own profile; never commit it.
- **`videos`**: needs Node 22+, Chrome and ffmpeg.
- **`voces`**: needs Node 22+, ffmpeg and your key in the `ELEVENLABS_API_KEY` variable. Never write it in a file.
- **`reanimate`**: needs Node 24.2+, Chrome and ffmpeg. Once: `cd ~/.claude/skills/reanimate/scripts && npm run preparar`.

Some skills point to others I use but did not write. They are optional and not copied here: [impeccable](https://github.com/pbakaus/impeccable), [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Emil Kowalski](https://github.com/emilkowalski/skills), [Meng To](https://github.com/MengTo/Skills).

## How to use them

Claude picks them up from what you ask. You can also call one by name with `/`.

| If you write | It uses |
|---|---|
| "Build an app to book courts" | `disenar-apps`, plus the style that fits best |
| "Redesign it like Jano" | `disenar-apps`, obsidiana |
| "Review this screen against Apple's guidelines" | `diseno-apple` |
| "Make a video of my app" | `videos` |
| "Make a loop of the theme switch" | `videos`, monitor style |
| "Make a video like this one", with the MP4 attached | `videos`: measures it, saves the style and applies it |
| "Crea un video motion de mi app" (make a motion video of my app) | `videos`, with the style that fits |
| "Give it a voice that sounds human" | `voces` |
| "Plan the launch: brand, video and voiceover" | `marca`, then `videos` and `voces` |
| "Clona esta animación" (clone this animation) and a link | `reanimate` |
| "dl" and one or more links | `descargar` |
| "Adapt my CV to this job" and the link | `adaptar-cv` |
| "Find remote AI openings from the last 7 days" | `adaptar-cv` |

To make a video by hand:

```bash
node videos/analizar.mjs reference.mp4 out           # cuts, palette and contact sheets
node videos/render.mjs video.html sheet.jpg --hoja   # look before encoding
node videos/render.mjs video.html final.mp4 --lang en --poster final.webp --at 2
```

## Credits and licenses

| Folder | Author | License |
|---|---|---|
| `diseno-apple` | [Peilin Wu](https://github.com/dickwu/apple-design-skill), with `web-motion.md` by eyversd | MIT, see [LICENSE](diseno-apple/LICENSE) and [NOTICE](diseno-apple/NOTICE.md) |
| `marca` | Fatih Aydost, with `creative-direction.md`, `perception.md`, `fuentes.md` and `proyecto-completo.md` by eyversd | MIT, see [LICENSE](marca/LICENSE) |
| `reanimate` | [Niaz Morshed](https://github.com/NiazMorshed2007/reanimate), adapted and extended by eyversd | MIT, see [LICENSE](reanimate/LICENSE) and [NOTICE](reanimate/NOTICE.md) |
| `real-sfx` | [Clipwing](https://github.com/Clipwing/skills) | Scripts MIT, as stated in its [README](real-sfx/README.md); bundled uisfx: code MIT, sounds CC0 |
| `earshot` | [Leon Lin](https://github.com/Leonxlnx/earshot) | MIT, see [LICENSE](earshot/LICENSE) |
| `sonidos` | Kenney, Openverse authors, earshot | Per file: CC0, CC BY, CC BY-NC or CC BY-SA, see [sonidos](sonidos/README.md). Not covered by the MIT license |
| `videos/avanzado` | Adapted from the `saas-animation` v2 skill by eyversd | Published with the author's permission. Not covered by the MIT license |
| Everything else | [eyversd](https://github.com/eyversd) | MIT, see [LICENSE](LICENSE) |

`memoria` takes ideas from [obs-memory](https://github.com/adamtylerlynch/obsidian-agent-memory-skills), [Claudeception](https://github.com/blader/Claudeception) and [self-improvement](https://github.com/pskoett/pskoett-ai-skills), without copying their code. The Human Interface Guidelines belong to Apple; this repository is not affiliated with Apple or Anthropic.
