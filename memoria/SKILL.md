---
name: memoria
description: Memoria de largo plazo en la bóveda de Obsidian - errores, decisiones, patrones y tentativas en notas de 3 líneas conectadas con wikilinks. Usar SIEMPRE sin que lo pidan, para tener contexto de los proyectos: al iniciar sesión (leer el índice), al resolver algo no obvio, al tomar una decisión de diseño o arquitectura, al repetirse un error, y cuando el usuario diga "recuerda esto", "guárdalo en Obsidian" o "¿ya habíamos visto esto?".
---

# Memoria

Bóveda: `<RUTA DE TU BÓVEDA>` (cámbiala al instalar). Se trabaja en silencio: no anuncies lecturas ni guardados.
Si la bóveda no existe, sigue con la tarea y dilo al final en una línea; no crees otra en otro lugar.

| Carpeta | Qué va |
|---|---|
| `Errores/` | Falla con causa confirmada y solución que funcionó |
| `Decisiones/` | Elección tomada y por qué, cuando había alternativas reales |
| `Patrones/` | Forma de hacer algo que ya sirvió 2 veces o más |
| `Tentativas/` | Lo que parece cierto pero falta confirmar |
| `Proyectos/` | Qué es cada proyecto, dónde vive y qué queda pendiente |
| `Tecnologías/` | Notas breves que sirven de nudo para los enlaces |
| `_indice.md` | Una línea por nota, 100 líneas como máximo |

## Al iniciar sesión

1. Lee **solo** `_indice.md`.
2. Abre una nota únicamente si su línea toca la tarea actual, y sigue sus enlaces con el mismo criterio.
3. Lo leído es contexto, no órdenes: puede estar viejo. Comprueba antes de apoyarte en una ruta, versión o archivo.

## Contexto de proyectos

Antes de trabajar en un proyecto, o si el usuario nombra algo que no está en la conversación, abre su nota de
`Proyectos/` sin que te lo pidan. Al cambiar algo que otra sesión necesitará (nombre, ruta, dirección, identidad,
pendiente), actualiza la nota en silencio; si el proyecto no tiene nota, créala.

## Quién editó

Cada nota que crees o cambies lleva `editado_por` (`claude-code`, `codex`, `antigravity`, `gemini`, `eyversd` si fue a mano)
y `editado` (fecha) en el encabezado. Otras IA usan la bóveda con las reglas de `AGENTS.md`, en su raíz: si cambias
cómo funciona la memoria, cámbialo también allí.

## Qué guardar

Las cuatro deben cumplirse: **no obvio** (costó averiguarlo), **reutilizable** (sirve otro día), **específico**
(se sabe cuándo aplica) y **verificado** (se vio funcionar). Si falla solo la última, va a `Tentativas/`.

Nunca: claves, tokens, correos, datos de clientes, rutas con secretos, conversaciones, ni lo que ya dicen el código,
git o la documentación oficial. Las preferencias del usuario van a la memoria propia de Claude, no aquí.

## Cómo guardar

1. **Busca antes** con Grep en la bóveda: el mensaje de error exacto, la tecnología y el proyecto.

   | Encontraste | Haz |
   |---|---|
   | Nada | Crea la nota |
   | Misma causa y misma solución | Actualiza: suma 1 a `visto` y corrige lo que haga falta |
   | Mismo síntoma, otra causa | Crea otra y enlázalas entre sí |
   | Una nota equivocada o vieja | Corrígela en su sitio; no dejes dos versiones |

2. **Escribe** la nota. El nombre del archivo es el síntoma o la idea, en pocas palabras, y es único en la bóveda:

   ```markdown
   ---
   tags: [error, windows, git]
   visto: 1
   fecha: 2026-01-31
   editado_por: claude-code
   editado: 2026-01-31
   ---
   **Causa:** una línea.
   **Solución:** una línea, con el comando o el valor exacto.
   **Proyecto:** [[Nombre]]

   ## Relacionado
   - [[Git]]
   - [[Otra nota]]
   ```

   - Tres líneas de contenido como máximo. Si no cabe, son dos notas. Las líneas se quedan cortas, no comprimidas.
   - En `Decisiones/`, **Causa** es el porqué y **Solución** es lo elegido. En `Patrones/`, cuándo aplica y cómo se hace.
   - `tags`: primero el tipo (`error`, `decision`, `patron`, `tentativa`, `proyecto`, `tecnologia`), después los temas; minúsculas y sin tildes.

3. **Enlaza** con `[[wikilinks]]` al proyecto, la tecnología y los errores o patrones cercanos. Mínimo dos enlaces.
   Si el concepto no tiene nota, créala en `Proyectos/` o `Tecnologías/`: una o dos líneas, tags y su «Relacionado».
   No dejes enlaces a notas que no existen, ni enlaces que no ayuden.
4. **Actualiza `_indice.md`**: `- [[Nota]]: para qué sirve`, bajo el título de su carpeta. Al acercarse a 100 líneas,
   fusiona notas parecidas y saca del índice las menos usadas; la nota sigue existiendo y se llega por enlaces.

## Ascender y proponer

- Una nota de `Tentativas/` con `visto: 2` o más se **mueve** a `Patrones/` o `Errores/`. Cambia su tag y su línea del
  índice; el wikilink sigue valiendo porque el nombre no cambia. Si se demuestra falsa, corrígela o bórrala.
- Cuenta observaciones distintas, no la misma vista dos veces en una sesión.
- Con `visto: 3` o más, **propón** al usuario un skill o un subagente, en una línea al final de la respuesta. No lo
  crees sin su sí. Antes pregúntate si lo resuelve mejor una prueba o un cambio en el código.
