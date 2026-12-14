---
name: voces
description: Voz para videos y audio con ElevenLabs - confirma si va voz en off o diálogo creado por IA, hace el casting, escribe y dirige el texto para el oído, genera tomas, comprueba que digan lo escrito y entrega la pista en su segundo con subtítulos. Usar SIEMPRE que se pida una voz, locución, narración, doblaje o personajes que hablen, "que suene humano", "menos robótico", clonar o diseñar una voz, cómo pronuncia una marca, un guion o prompt para ElevenLabs, y cuando un video, reel o anuncio lleve a alguien hablando, aunque no se nombre ElevenLabs. Los planos, la música y la mezcla son de `videos`; la personalidad de la marca, de `marca`.
---

# Voces

Convierte un guion en una pista de voz lista para montar. Todo el proyecto vive en un `guion.json` que `voz.mjs`
revisa, genera, mide y monta. Solo necesita Node 22+ y ffmpeg.

| Archivo | Para qué |
|---|---|
| `voz.mjs` | `revisar`, `generar`, `medir`, `verificar`, `montar` |
| `guion.ejemplo.json` | Contrato completo, para copiar al proyecto |
| [direccion](referencias/direccion.md) | Voz en off o diálogo, casting, escribir para el oído, dirigir y elegir toma. Léelo antes de escribir |
| [elevenlabs](referencias/elevenlabs.md) | Modelos, ajustes, límites, licencias y cómo actualizarlos. Léelo antes de generar |
| `voz.test.mjs` | `node --test voz.test.mjs`, sin red ni créditos, tras cambiar el script |

## Primero: la voz se confirma

Antes de escribir una línea hay que saber quién habla, porque cambia el guion entero: una voz en off explica por encima
de la imagen y un diálogo obliga a rodar o animar a quien habla. Busca la respuesta en lo que ya dijo el usuario. Si no
está, **detente y pregunta solo esto**:

> ¿El video va con **voz en off**, con **diálogo creado por IA** o con una **combinación**? Si es combinación, ¿qué escenas hablan?

- Guarda la respuesta en `voz.modo` (`off`, `dialogo`, `mixto`, `sin_voz`) y sus palabras en `voz.confirmado`. Es una cita:
  no la escribas tú por el usuario. Sin ella, `voz.mjs` no deja seguir.
- En `mixto`, cada escena dice su `modo` y **por qué** ese modo y no el otro.
- Mientras falta la respuesta puedes adelantar lo que no depende de ella: concepto, objetivo, referencias, duración.
- Si el usuario dice «elige tú», decide con la tabla de `direccion.md`, dilo en una línea y anota que lo delegó.

## Límites

| Esto | Es de |
|---|---|
| Qué personalidad tiene la marca, qué promete, qué palabras usa | `marca` |
| Planos, cámara, montaje, música, efectos y mezcla final | `videos` |
| Quién habla, cómo lo dice, si se entiende y si se puede usar | **`voces`** |

Si ya existe `brand.json`, el casting parte de su `voice[]`; si no, pide tres adjetivos y sigue. No abras un encargo de
marca para grabar una locución. Si el encargo cruza las tres skills, el orden y lo que se
pasan está en [proyecto-completo](../marca/references/proyecto-completo.md). Transcribir un audio ajeno o traducir texto sin voz no es de aquí.

## Flujo

1. **Contexto.** Duración y tiempos por escena. Si el video ya existe, salen de él; si no, del guion de `videos`.
2. **Voz confirmada** (arriba).
3. **Casting.** Dos o tres candidatas por papel, con criterio escrito ([direccion](referencias/direccion.md)). El usuario
   escucha y elige; tú no puedes oírlas, dilo. Anota `voice_id`, `origen` y, si es un clon, `consentimiento`.
4. **Guion.** Copia `guion.ejemplo.json` a `<proyecto>/guion.json`, llénalo y corre `node voz.mjs revisar guion.json` hasta
   que no haya errores. Muestra el texto y los tiempos, y **espera la aprobación**.
5. **Ensayo.** `node voz.mjs generar guion.json voz/` imprime lo que se enviaría y cuántos caracteres son. No gasta nada.
6. **Generar.** Solo si el usuario lo pide, porque gasta sus créditos: primero la escena más difícil
   (`--escena e2 --tomas 2 --gasta`), se escucha, se corrige la dirección, y luego el resto. Nunca pisa una toma pagada.
7. **Elegir.** `medir` dice cuál cabe y a qué nivel. El usuario escucha; su elección va en `"toma": 2` de esa escena.
8. **Comprobar.** `verificar --gasta` transcribe las elegidas y lista palabras que faltan o sobran. Cuesta poco: pídelo
   junto con el permiso de generar. Sin él, el usuario compara de oído con el texto.
9. **Montar.** `montar` deja `voz/voz.wav`, del largo del video y con cada frase en su segundo, y `voz/voz.srt`.
10. **Entregar a `videos`**, que mezcla con `edicion/mezclar.mjs`.

Sin clave (`ELEVENLABS_API_KEY`) entrega el guion aprobado, el ensayo del paso 5 y los ajustes para pegar en la web de
ElevenLabs. Si hay un conector de ElevenLabs en la sesión, úsalo con el mismo guion y el mismo permiso. Nunca pidas que
peguen la clave en el chat: la define el usuario en su terminal.

## El contrato: `guion.json`

Es el mismo archivo para `videos` y `voces`; cada una llena lo suyo.

| Campo | Qué lleva | Quién |
|---|---|---|
| `voz.modo`, `voz.confirmado` | La decisión y la cita del usuario | quien abra el proyecto |
| `voz.idioma`, `modelo`, `formato`, `ajustes` | `es` · `eleven_v4` · `mp3_44100_128` o `wav_48000` · `stability`, `similarity`, `clone_strength` (0 a 1, para todo el video) | voces |
| `pronuncia` | `{ "7:00": "siete en punto" }`. Se oye lo segundo; el subtítulo muestra lo primero | voces |
| `reparto.NOMBRE` | `voice_id`, `origen` (`biblioteca`, `diseñada`, `clon`), `caracter`, `consentimiento` | voces |
| `escenas[].id`, `t` | Nombre sin espacios y `[inicio, fin]` en segundos, sin pisarse | videos |
| `escenas[].modo`, `por_que` | Obligatorios si el video es `mixto` | videos |
| `plano`, `accion`, `camara`, `pantalla`, `sonido`, `musica` | Lo que se ve y se oye además de la voz | videos |
| `entrada` | Segundos que la voz se adelanta (negativo) o espera respecto a la escena | videos |
| `lineas[]` | `quien`, `texto` y `direccion` (una etiqueta de voz en inglés, corta) | voces |
| `toma` | La elegida al escuchar; si falta, la 1 | usuario |

`revisar` avisa desde 2,5 palabras por segundo y frena en 3,3. Son criterio propio para español, no un límite de
ElevenLabs: si un personaje habla atropellado a propósito, alarga la escena o dilo.

## Antes de entregar

- [ ] La voz está confirmada por el usuario, con sus palabras.
- [ ] `revisar` sin errores y cada aviso resuelto o explicado.
- [ ] Cada toma cabe en su hueco y deja aire antes del siguiente corte.
- [ ] Lo que se oye es lo escrito: `verificar` sin diferencias, o revisado de oído. Los nombres propios suelen salir
      marcados solo porque la transcripción los escribe distinto: escúchalos antes de repetir.
- [ ] El mismo personaje suena igual en todas las escenas: mismo `voice_id`, modelo y ajustes, y menos de 2 LU de diferencia.
- [ ] Se entiende sin mirar, en el altavoz de un teléfono. Es la prueba que de verdad importa, y la hace una persona.
- [ ] Hay subtítulos con el texto del guion.
- [ ] Derechos claros: plan de pago si es comercial, permiso escrito si hay un clon, y aviso de voz creada con IA donde
      la ley o la plataforma lo pidan.

## Entregar

`voz/voz.wav`, `voz/voz.srt`, el `guion.json` final y, en dos líneas, qué se comprobó y qué falta que alguien escuche.
Conserva la carpeta `voz/`: cada toma guarda su texto, semilla y fecha, que es lo que permite repetirla o probar su licencia.
