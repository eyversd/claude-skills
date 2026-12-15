---
name: adaptar-cv
description: Busca vacantes en Computrabajo, LinkedIn, Jooble y las plataformas que se indiquen, adapta el CV a cada una (español o inglés) con palabras clave para los filtros automáticos y ayuda a postularse. Usar SIEMPRE que el usuario mencione vacantes, empleos, buscar trabajo, ofertas laborales, postularse, hoja de vida o CV, aunque no nombre la skill - "busca vacantes de X en los últimos N días", "del último mes", "trabajos remotos de X", "qué hay en mi pueblo", "adapta mi CV a esto".
---

# Vacantes y CV

Los datos viven fuera de la skill, en `~/Documents/CV por vacante/`: `_perfil/perfil.json` y una carpeta por vacante. Para empezar de cero, copia `ejemplo/` (persona ficticia).

## Buscar vacantes

1. Saca del mensaje: tema, plazo, lugar o remoto, cantidad y plataformas. Sin plazo, últimos 7 días y, si hay pocas, el último mes. Sin plataformas, Computrabajo, LinkedIn y Jooble. Sin tema, el perfil.
2. Busca en el navegador del usuario, con su sesión. Prueba varios nombres del mismo cargo, en español e inglés.
3. Quita las repetidas: la misma oferta sale en varias plataformas. Compara empresa y cargo con las carpetas de `CV por vacante/`.
4. Abre cada oferta y lee los requisitos antes de elegirla; el resumen de la lista no basta.
5. Entrega una tabla: cargo, empresa, lugar, fecha, salario, qué encaja, qué falta y enlace. «Busca» solo pide la lista; postúlate si el usuario lo pide.

- **Jooble:** es un buscador: muchas ofertas llevan a otro portal. El filtro de lugar mezcla remotas y pueblos vecinos; mira la ubicación de cada tarjeta. `rgns=Teletrabajo` filtra las remotas. Su formulario «Enviar CV» obliga a marcar dos casillas (recibir ofertas y consejos) y guarda el CV: dilo al final. Los enlaces de Appcast piden verificación humana: sáltalos.
- **Workable:** `https://jobs.workable.com/search?query=<tema>&location=<país>&workplace=remote`. Se postula sin crear cuenta.
- Si un sitio pide verificar que no eres un robot, para y pide al usuario que la complete. No la resuelvas, no la esquives ni recargues en bucle.
- Lee las ofertas una a una y con pausas. Abrir muchas seguidas o leerlas en bloque con scripts hace que Jooble pida verificación y que **LinkedIn restrinja la cuenta** y exija un documento de identidad. Si pasa, para y díselo al usuario.
- No crees cuentas en otros portales sin permiso.

## Adaptar el CV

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
- **Computrabajo:** «Aplicar» envía en un clic, sin revisión, con el PDF predeterminado. Antes, en Hoja de Vida → Documentos adjuntos, sube el PDF adaptado (queda predeterminado al subirlo) o márcalo. La confirmación muestra qué PDF salió. Al terminar, vuelve a marcar el CV general. Admite 10 archivos: pide permiso antes de borrar uno o reutiliza uno parecido.
- **Workable:** tras rellenar, relee los valores: un campo numérico convierte «2 years (2025)» en 22025. Si piden un audio o video propio, o referencias, no los inventes: prepara la carpeta y avisa.
- **LinkedIn:** comprueba en la revisión final que el PDF elegido es el de esa vacante; recuerda el último usado.
- Al final, di a cuáles se envió, con qué CV y qué se respondió en salario, años y preguntas técnicas.

Comprobar el generador: `node scripts/cv.test.mjs`.
