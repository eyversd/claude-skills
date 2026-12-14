# Proyecto completo: marca, video y voz juntos

Quién hace qué cuando un encargo cruza skills. Cada una se abre solo cuando llega su turno: cargar las tres a la vez llena el
contexto y mezcla reglas. Lo que pasa de una a otra es un archivo, no un resumen en el chat.

## Antes de empezar, un solo mensaje

Busca en lo que ya dijo el usuario y pregunta junto lo que falte:

1. Qué debe hacer quien vea la pieza, y para qué negocio u oferta.
2. **Si va con voz en off, con diálogo creado por IA o combinado, y qué escenas hablan.** Sin esto no hay guion.
3. Duración y dónde se publica.

## Tabla de integración

| # | Etapa | Skill | Recibe | Entrega | No sigue sin |
|---|---|---|---|---|---|
| 1 | Concepto | `marca` | Lo que respondió el usuario, sitio, marca actual | Campaña en 5 partes: diagnóstico, núcleo, arco, menú y criterios | Aprobar el concepto |
| 2 | Identidad (solo si falta) | `marca` | Concepto | `brand.json`, logo, letra, color, `voice[]` | Que el usuario elija un set |
| 3 | Guion y escenas | `videos` | Concepto, `brand.json` | `guion.json`: tiempos, planos, sonido, modo de cada escena | **Voz confirmada** |
| 4 | Texto y casting | `voces` | `guion.json`, `voice[]` | Líneas, dirección, reparto; `revisar` sin errores | Aprobar el guion y las voces |
| 5 | Voz provisional | `voces` | Guion aprobado | `voz.wav`, `voz.srt` | Permiso para gastar créditos |
| 6 | Imagen | `videos` | Duración **real** de la voz | Montaje o motion cerrado | Aprobar la imagen |
| 7 | Voz final | `voces` | Tiempos definitivos | Toma elegida, verificada y montada | Que una persona la escuche |
| 8 | Música y mezcla | `videos` | Voz final, imagen cerrada | Audio final medido, MP4 con `.srt` | `mezclar.mjs` sin fallos |
| 9 | Control y publicación | `videos` + `marca` | MP4 y promesas de la etapa 1 | Listas de `entrega.md` y `fuentes.md` completas | Derechos y aviso de IA resueltos |
| 10 | Aprendizaje | `marca` | Métricas reales | Qué cambia en el siguiente capítulo | |

Si la voz provisional sirve, la etapa 7 solo la vuelve a montar con los tiempos nuevos, y no se paga otra vez. Un video sin voz salta 4, 5 y 7.

## Cuando dos reglas chocan

| Choque | Manda |
|---|---|
| Texto aprobado contra tiempo de la escena | El tiempo: se recorta la frase. La voz no se acelera |
| Estilo de `videos` contra identidad | La identidad en color, letra y tono; el estilo en ritmo y gestos |
| Música contra voz | La voz |
| Persuasión contra verdad | La verdad, siempre |
| Lo que se pidió contra una regla de estas skills | Lo que se pidió, salvo permisos, ley o engaño. Di en una línea qué se pierde |

## Carpeta del proyecto

```
proyecto/
  campana.md        marca    concepto y criterios
  brand-identity/   marca    identidad: brand.json, logo, letra, color
  guion.json        videos + voces    el contrato que comparten
  voz/              voces    tomas, voz.wav, voz.srt
  video/            videos   fuentes, montaje, final.wav, MP4
```

Un cambio de guion empieza siempre en `guion.json`; `voz.mjs revisar` dice qué más hay que tocar, y solo se generan de nuevo las escenas cambiadas.
