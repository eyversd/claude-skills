---
name: adaptar-cv
description: Adapta el CV del usuario a una vacante concreta (español o inglés) y genera el PDF con palabras clave para los filtros automáticos. Usar al postularse a un empleo, al pedir un CV para un cargo o al buscar vacantes.
---

# Adaptar CV

Los datos viven fuera de la skill, en `~/Documents/CV por vacante/`: `_perfil/perfil.json` y una carpeta por vacante. Para empezar de cero, copia `ejemplo/` (persona ficticia).

1. Lee la vacante completa y apunta sus palabras clave exactas.
2. Busca una vacante parecida y copia su `vacante.json`. Si no hay, créalo: `idioma`, `archivo`, `titular`, `resumen`, `competencias` (`["Título", "clave", ...]`), `proyectos`, `experiencia` (`["clave", "logro", ...]`), `educacion`, `certificados`, `condiciones`, `proyectosAntes`, `aprendiendo`.
3. Lo que el usuario ya sabe se elige por clave del perfil. Lo que pide la vacante y aún no domina va en `aprendiendo`: sale como «En formación (fundamentos)», nunca como experiencia. Un proyecto que no existe no va en el CV.
4. Genera: `node scripts/cv.mjs <perfil.json> <vacante.json>`. Mira el PDF antes de enviarlo.
5. Guarda junto a la vacante un `faltantes.md`: qué estudiar y un proyecto corto para GitHub que lo cubra.

Trabajo presencial: sin la línea de remoto, resumen operativo y una página. Trabajo técnico: proyectos antes de la experiencia. Sin título de ingeniería, el titular dice «Desarrollador», no «Ingeniero».

## Postularse

- Descarta la vacante si un requisito excluyente no se cumple (título, nivel de inglés, años); no lo maquilles.
- Años, estudios e idioma reales en los formularios. Pregunta al usuario lo que el CV no dice: familiares en la empresa, discapacidad, procesos anteriores, salario.
- No aceptes términos ni envíes sin su permiso. Nunca escribas documentos de identidad, contraseñas ni datos bancarios.
- **Computrabajo:** «Aplicar» envía en un clic, sin revisión, con el PDF predeterminado. Antes, en Hoja de Vida → Documentos adjuntos, sube el PDF adaptado (queda predeterminado al subirlo) o márcalo. La confirmación muestra qué PDF salió. Al terminar, vuelve a marcar el CV general.
- **LinkedIn:** comprueba en la revisión final que el PDF elegido es el de esa vacante; recuerda el último usado.
- Al final, di a cuáles se envió, con qué CV y qué se respondió en salario, años y preguntas técnicas.

Comprobar el generador: `node scripts/cv.test.mjs`.
