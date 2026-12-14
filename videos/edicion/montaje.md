# Montaje de material grabado o generado

Para video que ya existe como planos: grabado con cámara, sacado de una app o generado con IA. Si todo se dibuja en HTML,
el montaje es el de `SKILL.md`. Base: Tonya Mas (dirección), Arles (primeros segundos), Jason Murray (idea y prueba) y
Diego Hernández (edición inmersiva). Donde hay números sin fuente, son criterio propio para empezar, no normas.

## 1. Antes de abrir el material

Un mood board muestra gustos, no un video. Cada escena se tiene que poder imaginar sin verla: qué se ve, qué pasa, qué se
siente, qué se oye. Escríbelo en el [contrato `guion.json`](../../voces/SKILL.md) de la skill `voces`, que sirve también sin voz (`"modo": "sin_voz"`):

| Campo | Mal | Bien |
|---|---|---|
| `plano` | «Toma bonita del local» | «Detalle: el vapor cruza la luz de la ventana» |
| `accion` | «El cliente disfruta» | «Bebe y levanta la vista por primera vez» |
| `camara` | «Cinemática» | «Fija, a la altura de la mesa, 3 s» |
| `sonido` | «Ambiente» | «Vapor al fondo, taza sobre madera en 1,2 s» |

`voz.mjs revisar guion.json`, de esa misma skill, comprueba tiempos y voz. Muestra el guion y espera la aprobación.

- **Los primeros 5 segundos se defienden solos**: empieza cuando algo ya está pasando. Ni logo, ni saludo, ni contexto.
  Prueba: muestra solo ese tramo y pregunta qué creen que sigue.
- **Cada video es un capítulo.** Anota qué deja abierto y qué pieza lo continúa.
- **A quién se lo enviarían** por mensaje y con qué frase. Sin respuesta, la idea aún no está.
- **Espontáneo no es desordenado.** Con una persona real: tres preguntas, sonido limpio y la toma entera. Se corta lo que
  sobra, no las dudas que la hacen creíble.
- **Planos con IA**: un plano, una acción, y las mismas referencias de persona, ropa y luz en todos. No muestres como real
  algo que no pasó ni un producto haciendo lo que no hace.

## 2. Orden de trabajo

1. **Mira todo una vez** sin cortar y anota los instantes que te hicieron sentir algo. Esa primera reacción no vuelve.
2. **Montaje de historia**, sin música ni efectos. Si así no se entiende o aburre, la música solo lo disimula.
3. **Ritmo**: quita el primer y el último medio segundo de cada plano. Corta cuando la idea llegó, no cuando acaba la acción.
4. **Imagen cerrada**, aprobada por el usuario. Mover un corte después obliga a rehacer el sonido.
5. **Sonido**: voz, ambientes, efectos y música ([musica](musica.md)), en ese orden.
6. **Color y textos**, y luego [entrega](entrega.md).

Cada plano responde a «¿qué sabe o siente ahora que antes no?». Si nada cambia, sale.

## 3. Raccord: que el corte no se note

| Une con | Cómo | Cuándo |
|---|---|---|
| **Movimiento** | Corta a mitad de un gesto y síguelo en el otro plano, en la misma dirección de pantalla | Misma acción, dos encuadres |
| **Mirada** | Alguien mira fuera de cuadro; lo siguiente es lo que ve | Presentar un producto sin anunciarlo |
| **Forma o luz** | Dos figuras o tonos iguales en el mismo lugar del cuadro | Saltar de sitio o de tiempo |
| **Sonido** | El sonido del plano 2 entra antes que su imagen (corte en J), o el del 1 se queda (corte en L) | Casi siempre: es lo que más suaviza |

**Cama continua**: un mismo ambiente por debajo de varios planos hace que parezcan un solo lugar. Los cortes se notan
sobre todo cuando el fondo cambia de golpe. Un corte seco también sirve, si quieres que se sienta.

Corte en J: la imagen cambia en el segundo 3 y el sonido nuevo entra 0,4 s antes, con fundido cruzado.

```bash
ffmpeg -i p1.mp4 -i p2.mp4 -filter_complex "
[0:v]trim=0:3,setpts=PTS-STARTPTS[v1];[1:v]trim=0.5:3.5,setpts=PTS-STARTPTS[v2];[v1][v2]concat=n=2:v=1[v];
[0:a]atrim=0:3,asetpts=PTS-STARTPTS[a1];[1:a]atrim=0.1:3.5,asetpts=PTS-STARTPTS[a2];[a1][a2]acrossfade=d=0.4:c1=qsin:c2=qsin[a]
" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac corte.mp4
```

El sonido del plano 2 empieza 0,4 s antes que su imagen (0,1 frente a 0,5): esa diferencia es igual al fundido y mantiene la sincronía.
Los dos planos deben tener el mismo tamaño y los mismos cuadros por segundo.

## 4. Geografía creativa

Planos rodados en sitios distintos se leen como un solo lugar si comparten dirección de mirada, luz y, sobre todo,
ambiente. Sirve para reunir una fachada, un interior y un detalle de producto.

- Muestra una vez dónde está cada cosa; luego el espectador completa el resto.
- Mantén a cada persona en su lado del cuadro. Cruzarla sin motivo desorienta.
- Límite: sugerir una escena es legítimo; hacer creer que un negocio tiene un local, un equipo o clientes que no tiene, no.

## 5. Conciencia espacial

Cada sonido tiene un lugar: cerca o lejos, dentro o fuera, a un lado. Si todo suena pegado al micrófono, la escena es plana.

| Se quiere | Filtro de ffmpeg (`-af`), probado | Ajusta |
|---|---|---|
| Voz dentro de una sala pequeña | `highpass=f=180,lowpass=f=3400,aecho=0.8:0.6:23\|41\|67:0.3\|0.2\|0.12` | Más eco, más lejos |
| Detrás de una puerta o lejos | `lowpass=f=1200,volume=-8dB,aecho=0.8:0.5:35\|70:0.3\|0.2` | Menos agudos, más lejos |
| Por teléfono o altavoz | `highpass=f=400,lowpass=f=3000,acompressor=threshold=-24dB:ratio=6` | |
| A la izquierda | `pan=stereo\|c0=0.9*c0\|c1=0.45*c1` | Nunca el todo a un lado: con un solo auricular desaparece |

- La distancia del sonido acompaña al encuadre: en primer plano, seco y cercano; en plano general, más sala.
- La voz en off va seca y al centro; el diálogo, en su sala. Así se sabe quién está dentro de la escena.
- `aecho` son rebotes simples. Para una sala creíble, usa una grabación de ese espacio (respuesta de impulso) con `afir`.

## 6. Atención selectiva

En la vida real oímos todo y atendemos a una cosa. La mezcla hace ese trabajo: **en cada momento hay un solo protagonista**.

- Haz una línea de tiempo con una palabra por tramo: voz, golpe, música, silencio. Si un tramo tiene dos, baja uno.
- Para dirigir la mirada, sube un poco el sonido del objeto justo **antes** de que importe.
- Quitar sonido llama más que añadirlo. Medio segundo sin música antes de la idea central vale más que un golpe.
- No ilustres todo lo que se mueve: si cada gesto suena, ninguno importa.

## 7. Frecuencias: que quepan

| Zona | Qué vive ahí | Problema típico | Arreglo |
|---|---|---|---|
| Bajas, 20 a 500 Hz | Peso: bombo, bajo, motor, cuerpo de la voz | Retumba y tapa; en un teléfono casi no existe | `highpass=f=80` en voces y ambientes; un solo grave a la vez |
| Medias, 500 Hz a 4 kHz | Las palabras | La música compite con la voz | `equalizer=f=2500:t=q:w=1:g=-3` en la música |
| Altas, desde 4 kHz | Aire, roces, detalle | Las «eses» pinchan, cansa | `deesser` en la voz; `lowpass=f=12000` en ambientes |

Un golpe que solo tiene graves no se oye en un teléfono: añádele un clic en medias. Míralo con
`ffmpeg -i final.wav -lavfi showspectrumpic=s=1200x500 espectro.png`.
