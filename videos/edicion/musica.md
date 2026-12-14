# Música y señal

La música no acompaña: **le dice al público dónde está** y qué debe esperar. Por eso se elige por bloque y no por gusto.
Base: Diego Hernández y DimeloSmooth. El resumen recibido nombra las partes de su teoría sin definirlas; lo que sigue son
definiciones de trabajo propias.

## 1. Mapa por bloques

Antes de buscar una canción, divide el video. Un bloque cambia cuando cambia lo que el espectador siente; un subbloque,
cuando cambia la intensidad dentro de lo mismo.

| Tramo | Bloque / subbloque | Dónde está el espectador | Función | Intensidad 1-5 |
|---|---|---|---|---|
| 0-4 s | Problema / entra | Dentro de la molestia | Nada de música: solo el local | 1 |
| 4-9 s | Giro / sube | Algo cambia | Entra el pulso | 3 |
| 9-11 s | Giro / corta | Duda | Silencio y un sonido | 1 |
| 11-15 s | Cierre | Alivio | Resuelve y se apaga | 4 |

Si todos los bloques quedan con la misma intensidad, el problema está en el guion, no en la música.

## 2. Descartar en tres pasadas

Elegir entre cien canciones cansa y acaba en la última que sonó. Descarta en orden y pasa solo lo que sobrevive:

1. **Tipo.** ¿Rítmica o ambiental? Rítmica, si los cortes marcan el paso; ambiental, si manda la voz o la imagen. Se cae la mitad.
2. **Estética.** ¿Suena al mundo de la marca: época, instrumentos, textura? Una canción buena de otro mundo también se cae.
3. **Mood.** Aquí sí se mide: tonalidad (mayor abre, menor cierra, aunque depende del arreglo), pulso y qué frecuencias ocupa.
   Si hay voz, evita melodías o cantantes en la zona media.

**Pulso y cortes**: un compás de cuatro dura `240 / BPM` segundos. A 96 BPM son 2,5 s. Elige el BPM que haga caer los cortes
importantes en un tiempo fuerte, y deja otros fuera: si todos caen en el golpe, se vuelve previsible.

Entrega 2 o 3 candidatas en la línea de tiempo real, con su licencia escrita. Para generarlas, los prompts están en
[sound-and-music](../avanzado/sound-and-music.md) (Suno) y los datos de ElevenLabs en la skill `voces`. Las dos gastan
créditos: solo si el usuario lo pide.

## 3. Teoría de la señal: las 4 C y la firma

Todo lo que se oye y se ve emite una señal. Pasa cada bloque por estas preguntas; un «no» se arregla antes de seguir.

| | Pregunta | Si falla |
|---|---|---|
| **Centro** | ¿Se puede decir en una palabra qué manda aquí? | Baja o quita lo que compite |
| **Contraste** | ¿Se nota el cambio respecto al bloque anterior? | Más silencio antes, no más volumen después |
| **Carga** | ¿La emoción es del tamaño de lo que se cuenta? | Quita capas si exagera; añade detalle si queda fría |
| **Claridad** | ¿Se entiende en un teléfono, a la primera? | Corrige frecuencias y niveles ([entrega](entrega.md)) |
| **Firma** | ¿Hay un sonido o gesto que sea solo de esta marca? | Elige uno corto y repítelo en todas las piezas |

**Oído, mente y manos** deben ir juntos: lo que sientes, lo que decides y lo que tocas. Cuando algo no funcione, di primero
qué oyes («la voz se pierde»), luego por qué («el piano está en su zona») y solo entonces mueve un control.

## 4. Sesgos que engañan

| Sesgo | Cómo aparece | Control |
|---|---|---|
| Costumbre | Siempre el mismo estilo y la misma librería | Una candidata por ronda fuera de lo habitual |
| Familiaridad | La música provisional ya parece la única posible | Monta la historia sin música; cambia la provisional antes del tercer visionado |
| Efecto IKEA | Se defiende lo que más costó | Alguien que no lo hizo elige entre A y B sin saber cuál es cuál |
| Más fuerte, mejor | Gana la versión con más volumen | Iguala la sonoridad antes de comparar |

Claude no oye. Puede medir nivel, duración, frecuencias y sincronía, y razonar sobre la función; el juicio del oído es de
una persona. Dilo así y pide esa escucha en momentos concretos: «¿se entiende la frase en 0:06?».
