# Ánimo

**Referencia:** anuncio vertical de una app de bienestar (8,1 s, 1080x1920, 30 fps, 12/2026). **Gesto:** cada frase cambia el mundo entero de color y el protagonista reacciona con todo el cuerpo.

**Ejemplo:** [animo.html](../ejemplos/animo.html) · [animo.mp4](../ejemplos/animo.mp4)

![Ánimo](../ejemplos/animo.webp)

## Cuándo
Antes y después, hábitos, salud, mascotas, hogar. Necesita un protagonista con un estado que sube y baja. No para productos sin emoción.

## Valores
| | |
|---|---|
| Fondo | Un degradado por estado: noche `#0b1533`, alarma `#8f0f12`, alivio `#9bd53a` |
| Tipografía | Figtree 300 pequeña y 900 gigante, detrás del protagonista; cierre a mano (Caveat) con resaltador |
| Luz o textura | Cables discontinuos que corren, pixeles que chispean |
| Formato | 1080x1920, 8-9 s |

## Tiempos (de la referencia, en segundos)
| Momento | Qué pasa |
|---|---|
| 0-0,5 | Se abre desde muy cerca y fuera de foco |
| 1,1-2 | La cápsula de datos se suelta, rodea el cuadro y tira de la cámara |
| 2-2,1 | Barrido a otro color |
| 2,1-2,6 | La flecha gira de subir a bajar y el protagonista cae con ella |
| 3,3-3,6 | Un anillo estalla y dentro ya está el mundo siguiente |
| 4,3 | Cinco tarjetas, cada 70 ms |
| 5,27 y 5,4 | Dos golpes en blanco y negro de 2-4 cuadros |
| Después | Vuelta de desenfocado a nítido en 250 ms |

- El protagonista tiene un solo mando, `m`, de 0 (firme) a 1 (caído). Todo lo demás sale de ese número.
- Nunca se corta: está en los cuatro mundos y solo cambia de estado.

## Cómo lograrlo
```js
const mustia = mueve(P(t, 2.2, .6)) - Math.min(1, muelle(t - VERDE, .8, 6));
pon('#brote', { clipPath: `circle(${a * 1300}px at 540px 1130px)` });   // el mundo nuevo crece dentro del aro
```
Los tiempos del ejemplo, ajustados a su duración, están en el propio HTML.

## Errores a evitar
- Cambiar el color sin que cambie el protagonista: parece un filtro.
- Más de dos golpes en blanco y negro, o más largos: cansan y pueden molestar a personas fotosensibles.
- Tapar la palabra clave con el protagonista: solo se tapa la base de las letras.
