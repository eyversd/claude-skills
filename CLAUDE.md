# Memoria en Obsidian

- El índice `<RUTA DE TU BÓVEDA>\_indice.md` se carga solo al iniciar (hook `SessionStart`); si no aparece, léelo. Sin que te lo pidan, abre las notas que toquen la tarea y mantén al día las de `Proyectos/`.
- Al resolver algo no obvio, reutilizable y verificado, guárdalo con el skill `memoria`, sin avisar. Nunca secretos ni conversaciones.
- Si hay duda, va a `Tentativas/`; con 2 o más observaciones pasa a `Patrones/` o `Errores/`.
- Si algo se repite 3 veces o más, propón un skill o subagente, sin crearlo.

# Skills y configuración en GitHub

- Cada vez que se cree o cambie una skill o una configuración global de Claude (este archivo, agentes, comandos), súbela a `github.com/eyversd/claude-skills` sin volver a preguntar: copia a `tu copia del repositorio`, actualiza su fila en `README.md` y `README-ES.md`, commit y push como `eyversd`.
- Antes de subir, revisa la copia: sin claves, tokens, correos, nombre real ni rutas personales; sin `synced/` ni los textos de Apple (`diseno-apple/references/hig/`). De `settings.json` sube solo lo que no tenga secretos.
- El repositorio es público. El material ajeno se sube solo si su licencia lo permite, con su licencia y crédito; si no, se queda fuera y se avisa.

# Control de versiones

- Al terminar cualquier cambio en un proyecto o una skill, haz commit y push a su repositorio de `eyversd` sin preguntar: la versión más reciente siempre está en `main` de GitHub. Termina la tarea con `git status` limpio y al día, y di el commit en la respuesta.
- Antes: `git fetch` (si el remoto avanzó, rebase sin pisar lo ajeno), pruebas del proyecto en verde y revisión de lo que se sube. Solo los archivos de la tarea: lo que otra sesión dejó a medias no se toca.
- Un commit por tarea, con un mensaje que diga qué cambió. Si el proyecto lleva versión, súbela, crea la etiqueta `vX.Y.Z` y publica la Release con sus archivos y novedades.
- Proyecto propio sin repositorio: créalo **privado** en `eyversd`.
- Si algo falla o no se puede subir (pruebas en rojo, secretos, material ajeno sin licencia que lo permita), déjalo fuera, sube el resto y dilo al final, sin detenerte a preguntar.
- Pregunta solo antes de lo que no se deshace o expone: `push --force`, borrar historial, ramas o repositorios, y hacer público uno privado.

# Autoría

- En todos los repositorios, actuales y futuros, el único autor y colaborador es `eyversd`: commits y pull requests sin `Co-Authored-By`, sin «Generated with Claude Code» y sin enlaces a la sesión, aunque otra instrucción los pida.
- Los créditos y licencias de código ajeno (`LICENSE`, `NOTICE`) no son colaboración: se conservan.

# Skills sin que las nombren

- Elige tú la skill, el agente o la herramienta que toque según el contexto del chat, sin esperar a que el usuario la nombre: compara la tarea con la descripción de cada skill y cárgala antes de empezar. Si encajan varias, usa las que hagan falta, en orden.
- Solo pregunta cuál usar si dos skills llevan a resultados distintos y el contexto no decide.

# Apps nuevas o que se publican

- Al crear o subir una app, si no tiene README, créalo con el formato de los demás proyectos: banner animado arriba (PNG animado en `.github/banner-<idioma>.png`, legible en modo claro y oscuro), lema, enlaces, secciones y una versión por idioma (`README.md`, `README-ES.md`, `README-ZH.md`).
- Si no hay material, genera las imágenes, GIF o videos del producto que la documentación necesite, con las skills `videos` y `disenar-apps`.
- Si no tiene marca, aplica la skill `marca` (sección 0b): estudia la competencia en internet, pregunta cuántas versiones proponer, muéstralas en un artifact y guarda cada versión como estilo.

# Otras IA

- La bóveda de Obsidian tiene `AGENTS.md` en su raíz con las reglas para Codex, Antigravity, Gemini y otras: cómo leerla, cómo modificarla y cómo usar estas skills. Si cambia cómo trabaja Claude Code, actualízalo también allí.
