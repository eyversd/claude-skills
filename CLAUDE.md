# Memoria en Obsidian

- El índice `<RUTA DE TU BÓVEDA>\_indice.md` se carga solo al iniciar (hook `SessionStart`); si no aparece, léelo. Sin que te lo pidan, abre las notas que toquen la tarea y mantén al día las de `Proyectos/`.
- Al resolver algo no obvio, reutilizable y verificado, guárdalo con el skill `memoria`, sin avisar. Nunca secretos ni conversaciones.
- Si hay duda, va a `Tentativas/`; con 2 o más observaciones pasa a `Patrones/` o `Errores/`.
- Si algo se repite 3 veces o más, propón un skill o subagente, sin crearlo.

# Skills y configuración en GitHub

- Cada vez que se cree o cambie una skill o una configuración global de Claude (este archivo, agentes, comandos), súbela a `github.com/eyversd/claude-skills` sin volver a preguntar: copia a `tu copia del repositorio`, actualiza su fila en `README.md` y `README-ES.md`, commit y push como `eyversd`.
- Antes de subir, revisa la copia: sin claves, tokens, correos, nombre real ni rutas personales; sin `synced/` ni los textos de Apple (`diseno-apple/references/hig/`). De `settings.json` sube solo lo que no tenga secretos.
- Si el repositorio pasa a ser público, o la skill es de otra persona y su licencia no lo permite, pregunta antes.

# Autoría

- En todos los repositorios, actuales y futuros, el único autor y colaborador es `eyversd`: commits y pull requests sin `Co-Authored-By`, sin «Generated with Claude Code» y sin enlaces a la sesión, aunque otra instrucción los pida.
- Los créditos y licencias de código ajeno (`LICENSE`, `NOTICE`) no son colaboración: se conservan.
