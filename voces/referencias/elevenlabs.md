# ElevenLabs: lo que hay que saber

Verificado el **2026-12-14** en la documentación oficial. Cambia varias veces al año: si pasaron más de dos meses, o algo
responde raro, actualízalo antes de confiar en esta página.

## Cómo actualizar

1. Abre `https://elevenlabs.io/docs/llms.txt` (índice). Cada página existe también en texto: se le añade `.md`.
2. Revisa, en este orden: `overview/models.md`, la guía de buenas prácticas del modelo, el esquema de
   `text-to-dialogue/with-timestamps` en `https://api.elevenlabs.io/openapi.json`, y las políticas.
3. Corrige la tabla, cambia la fecha de arriba y, si cambió un límite, también la constante de `voz.mjs` y su prueba.
4. Lo que no puedas abrir se deja marcado como «sin verificar»; no se completa de memoria.

## Modelos

| Modelo | Para | Límite por petición |
|---|---|---|
| **`eleven_v4`** | Por defecto: actuación, varias voces, más de 90 idiomas | 2.000 caracteres en diálogo (100.000 en voz simple) |
| `eleven_v3` | Repetir trabajos hechos con él | 2.000 en diálogo (5.000 en voz simple) |
| `eleven_multilingual_v2` | Textos largos y muy estables | 10.000 |
| `eleven_flash_v2_5` · `eleven_v4_turbo` | Respuesta en tiempo real, agentes | Fuera de `voz.mjs` |

El diálogo usa `eleven_v3` si no se dice nada: `voz.mjs` manda siempre el modelo. Una sola voz también va por el diálogo,
para tener un único camino con tiempos y subtítulos.

## Ajustes de v4

| Ajuste | Baja | Sube | Empieza en |
|---|---|---|---|
| `stability` | Más expresiva y variable | Más pareja; puede sonar plana | 0,5. Narración larga, 0,6 a 0,7; actuación, 0,3 a 0,4 (criterio propio) |
| `similarity` | Más libre | Más parecida a la referencia, a costa de naturalidad | 0,75 |
| `clone_strength` | | Solo en clones profesionales | 0; si no se parece, 0,5 |

- Valen para toda la petición, no por personaje. Si dos papeles piden ajustes distintos, sepáralos en escenas.
- **`style`, `speed` y SSML no existen en v4.** El ritmo se consigue con puntuación, etiquetas y menos palabras.
- Pronunciación difícil: primero, escribirla como suena, en `pronuncia`. Si no basta, v4 acepta alfabeto fonético entre
  barras y comillas: `"/ˌbaɪoʊˈkemɪstri/"`. Se prueba con cada voz.
- La semilla ayuda a repetir, pero no lo garantiza. Lo que se conserva es el archivo.
- Un clon copia también los defectos de su grabación: ruido, eco y volumen irregular.

## Voces

- **Biblioteca**: voces de la comunidad; por la API hace falta plan de pago. Su autor puede retirarlas: mira el aviso
  previo. Las marcadas con ∞ (Infinity) son permanentes: mejores para la voz estable de una marca.
- **Diseñada**: se describe en 20 a 1.000 caracteres. Suele actuar menos en v4.
- **Clon**: instantáneo o profesional (desde el plan Creator), solo con permiso escrito de la persona.
- **No uses las voces «Default»: caducan el 31 de diciembre de 2026.**

## Costo

Se cobra por caracteres enviados, incluidas las etiquetas, y por cada toma. `generar` sin `--gasta` da el total. El precio
por carácter de v4 **no está verificado** (la página de precios no se pudo leer): compáralo con el plan del usuario antes de un
lote grande. Transcribir con `verificar` se cobra por duración. El formato `mp3_44100_192` pide Creator; `wav_44100`, Pro.

## Efectos y música

Se escriben en `videos`; aquí solo quedan los datos. Los dos gastan créditos, así que se generan si el usuario lo pide.

- **Efectos** (`POST /v1/sound-generation`): envía `model_id: eleven_text_to_sound_v3`, porque el que usa por defecto se
  retira el 1 de marzo de 2027. De 0,5 a 30 s, con `loop` para ambientes. Describe acción, lugar y distancia:
  «ceramic cup set down on a wooden counter, small café, close».
- **Música** (`POST /v1/music`): envía `model_id: music_v2_5`. Pide plan de pago. Los usos comerciales permitidos dependen
  del plan con que se creó: se confirma en `https://elevenlabs.io/music-terms` antes de publicar.

## Licencia, permiso y aviso

- **Uso comercial solo con plan de pago** y con derechos sobre lo que se sube.
- **Imitar o clonar a una persona real** exige su consentimiento informado y explícito. Nunca voces de menores. No vale «es
  para una prueba», ni una voz que se parezca a alguien famoso para que parezca que recomienda el producto.
- Guarda el permiso: quién, para qué usos, hasta cuándo y cómo retirarlo. En `consentimiento` va la referencia al
  documento, no sus datos personales.
- **Avisar que la voz es de IA**: lo exigen la política de ElevenLabs cuando callarlo engañaría, y en la Unión Europea el
  artículo 50 de la Ley de IA para contenido que simula personas reales, desde el 2 de agosto de 2026. Cada plataforma
  tiene además su propia casilla. Es orientación, no asesoría legal: con campaña pagada, que lo revise quien corresponda.
- No se quitan marcas de agua ni datos de origen.

Páginas: `https://elevenlabs.io/use-policy` · `https://elevenlabs.io/docs/overview/models` · `https://elevenlabs.io/docs/api-reference/text-to-dialogue/convert-with-timestamps`
