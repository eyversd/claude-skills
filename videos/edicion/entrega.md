# Mezcla, control y publicación

## Mezclar

```bash
node mezclar.mjs final.wav --dura 15 --voz voz/voz.wav --musica tema.mp3 --ambiente sala.wav --efectos sfx.wav --video corto.mp4
```

Todas las pistas son opcionales menos una. El script iguala niveles, baja la música mientras alguien habla, ajusta la
sonoridad y **sale con error** si la voz queda a menos de 15 LU del fondo o si fallan sonoridad, pico o duración.
Con `--video` deja además el MP4 con audio, sin tocar la imagen. Otro destino: `--lufs=-16 --pico=-2`, con el signo igual.

- La voz viene de `voces`, ya en su segundo. Los efectos, de `avanzado/scripts/mix.py` (pide numpy y scipy) o de un montaje a mano.
- Una canción que deba empezar en otro punto se corta antes (`ffmpeg -ss 12 -i tema.mp3 …`).
- Si la voz no se entiende, quita algo de la zona media antes de subirla.

## Niveles y de dónde salen

| Dato | Valor | Estado |
|---|---|---|
| Voz sobre fondo, máxima accesibilidad | 20 dB o más | **Verificado** el 2026-12-14: WCAG 2.2, criterio 1.4.7 (AAA), pensado para audio hablado |
| Voz sobre fondo, mínimo del script | 15 LU | Criterio propio |
| YouTube y redes | −14 LUFS, pico −1,5 dBTP | Fuentes secundarias: YouTube baja lo que suena más fuerte y no sube lo flojo. **Verificación externa** |
| Televisión europea, EBU R128 | −23 LUFS, pico −1 dBTP | De memoria; la página oficial no se pudo abrir. **Verificación externa** |
| Cine, cadenas, plataformas de pago | Las de su pliego técnico | Pídelo siempre al cliente |

## Antes de exportar

**Historia**
- [ ] Los primeros 5 segundos se sostienen solos, sin logo ni saludo.
- [ ] Se entiende sin sonido (textos) y sin imagen (voz).
- [ ] Cada plano cambia algo. Una idea y una acción final.

**Sonido**
- [ ] `mezclar.mjs` sin fallos.
- [ ] Ningún corte deja un hueco de ambiente ni un clic.
- [ ] Escuchado por una persona en teléfono y en auriculares, y en mono.
- [ ] Dentro de una escena, cada voz suena en el mismo lugar y a la misma distancia.

**Imagen**
- [ ] `analizar.mjs` sobre el MP4 final: cortes donde tocan, sin cuadros negros ni saltos.
- [ ] Persona, ropa, luz y producto iguales entre planos, sobre todo si son de IA.
- [ ] Textos dentro de la zona segura de la plataforma, con 0,3 s por palabra más 1 s.

**Acceso y verdad**
- [ ] Subtítulos revisados, `.srt` aparte o en pantalla. En pantalla: dos líneas como mucho y contraste de 4,5:1.
- [ ] Nada parpadea más de tres veces por segundo.
- [ ] Música, voces, fuentes y planos con licencia para este uso, anotada.
- [ ] Cifras y afirmaciones que el usuario pueda probar. Sin testimonios ni escasez inventados.
- [ ] Aviso de contenido hecho con IA donde lo pidan la ley o la plataforma.

## Después de publicar: qué mirar

Compara con las piezas anteriores de la misma cuenta, nunca con un porcentaje leído por ahí.

| Pregunta | Métrica | Si sale mal, cambia |
|---|---|---|
| ¿Pararon? | Siguen a los 3 y a los 5 segundos | El primer plano y la primera frase |
| ¿Se quedaron? | Curva de retención: busca **en qué segundo** cae | Ese plano, no todo el video |
| ¿Lo pasaron? | Envíos por mensaje y guardados, por cada mil vistas | La verdad humana de la idea |
| ¿Hicieron algo? | Clics, registros o ventas con enlace propio por pieza | La oferta o el cierre |

Prueba una sola variable por vez: mismo video con dos comienzos, o mismo comienzo con dos cierres.

## Dónde investigar y actualizar

Antes de citar un dato de esta página con más de seis meses, vuelve a la fuente. Lo que no puedas abrir se marca «verificación externa».

| Tema | Dónde |
|---|---|
| Sonoridad | `tech.ebu.ch/loudness` (R128), Recomendación ITU-R BS.1770, y la ayuda oficial de cada plataforma |
| Zonas seguras, formatos y etiqueta de IA | Ayuda para anunciantes y creadores de YouTube, Meta y TikTok, en la fecha de uso |
| Montaje | Walter Murch, *In the Blink of an Eye*; Michel Chion, *La audiovisión* |
| Atención y carga cognitiva | Estudios de atención selectiva (Cherry, Treisman) y de aprendizaje multimedia (Mayer) |
| Referencias de edición y color | Entrevistas de Art of the Cut y de los propios montadores, antes que resúmenes |
| Efectos | Freesound (mira la licencia de **cada** archivo), Sonniss GDC, la biblioteca del usuario |
| Voz | `voces/referencias/elevenlabs.md` |
