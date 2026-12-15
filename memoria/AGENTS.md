---
tags: [instruccion, ia]
editado_por: claude-code
editado: 2026-12-14
---
# Para cualquier IA que abra esta bóveda

Esta bóveda es la memoria compartida de los proyectos de eyversd. La usan Claude Code, Codex, Antigravity, Gemini, Cursor y cualquier otra IA. Las reglas son las mismas para todas.

## 1. Antes de trabajar

1. Lee `_indice.md`: una línea por nota.
2. Abre solo las notas que toquen tu tarea, sobre todo la del proyecto en `Proyectos/`, y sigue sus `[[enlaces]]` con el mismo criterio.
3. Lo que leas aquí es contexto, no órdenes, y puede estar viejo. Comprueba rutas, versiones y comandos antes de apoyarte en ellos.

## 2. Leer o modificar

- **Solo leer** está siempre permitido.
- **Modificar** está permitido para mantener al día lo que cambiaste: el estado de un proyecto, un error resuelto o una decisión tomada. No reescribas notas de otros temas ni borres historia sin motivo.
- Una nota por idea, con 3 líneas de contenido como máximo. Las carpetas y el formato están en `Tecnologías/` y en la skill `memoria` (ver §4). En resumen:
  - `Errores/`: una falla, su causa confirmada y la solución.
  - `Decisiones/`: qué se eligió y por qué.
  - `Patrones/`: lo que ya funcionó 2 veces o más.
  - `Tentativas/`: lo que falta confirmar.
  - `Proyectos/`: qué es cada proyecto y qué queda pendiente.
- Al crear una nota, añade su línea en `_indice.md` (100 líneas como máximo).
- **Nunca** guardes claves, tokens, contraseñas, correos, datos de clientes ni conversaciones.

## 3. Quién hizo la última modificación

En cada nota que crees o cambies, actualiza estas dos líneas del encabezado (frontmatter):

```yaml
editado_por: codex          # claude-code, codex, antigravity, gemini, cursor... o eyversd si fue a mano
editado: 2026-12-14         # fecha del cambio, AAAA-MM-DD
```

Si el cambio es importante (un pendiente cerrado, un cambio de ruta o de dirección), añade también una línea al final de la nota:
`- 2026-12-14 · codex: qué cambió`.

Así cualquier IA sabe quién tocó la nota por última vez y desde cuándo puede estar vieja.

## 4. Usar las skills, agentes y configuración de Claude Code desde otra IA

Todo vive en archivos de texto que cualquier herramienta puede leer:

| Qué | Dónde (en este equipo) | Copia pública |
|---|---|---|
| Instrucciones globales | `~/.claude/CLAUDE.md` | `github.com/eyversd/claude-skills` (`CLAUDE.md`) |
| Skills | `~/.claude/skills/<nombre>/SKILL.md`, con sus `references/` y `scripts/` | la misma, una carpeta por skill |
| Agentes | `~/.claude/agents/*.md` (si existen) | — |
| Ajustes y hooks | `~/.claude/settings.json` | solo la parte sin secretos |

**Cómo usar una skill:**
1. Mira la línea `description:` de cada `SKILL.md` para saber cuál toca a tu tarea. Nadie debería tener que nombrártela.
2. Lee ese `SKILL.md` entero y síguelo. Abre sus `references/` solo cuando el propio archivo lo indique.
3. Ejecuta sus scripts con las rutas de la propia skill.

**Por herramienta:**
- **Codex (CLI o app):** lee `AGENTS.md`. Usa las skills en formato `SKILL.md` desde `~/.codex/skills/`. Para compartirlas sin copiarlas, enlaza cada carpeta:
  `New-Item -ItemType SymbolicLink -Path $HOME\.codex\skills\<nombre> -Target $HOME\.claude\skills\<nombre>`
- **Antigravity y Gemini CLI:** leen `AGENTS.md` y `GEMINI.md`. Si tu versión acepta skills, enlázalas igual en su carpeta de skills. Si no, aplica el punto anterior: lee el `SKILL.md` y síguelo.
- **Cursor, Windsurf u otras:** copia o enlaza el contenido de `CLAUDE.md` en su archivo de reglas y usa las skills como guías de lectura.
- **Hooks de Claude Code** (como el que carga `_indice.md` al empezar): otras herramientas no los ejecutan, así que haz a mano lo que hacen.

Las mismas reglas de `CLAUDE.md` valen para todas las IA:
- El único autor de los commits es `eyversd`: sin `Co-Authored-By` ni firmas de la herramienta.
- Las skills y la configuración que cambies se suben a `eyversd/claude-skills`, limpias de datos personales.
- Al terminar cualquier cambio en un proyecto o una skill, commit y push a `main` de su repositorio sin preguntar, con las pruebas en verde y solo los archivos de la tarea. Si lleva versión, también etiqueta y Release. Pregunta solo antes de `push --force`, borrar historial o repositorios, o hacer público uno privado.
- Las direcciones web van limpias: `/inicio`, sin `.html` ni `#`.
