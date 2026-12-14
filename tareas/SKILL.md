---
name: tareas
description: Automatiza tareas universitarias/escolares extrayendo contexto previo y generando la solución en formatos específicos (PDF, Word, Excel).
---

# Tareas

> **PROPÓSITO:** Resolver actividades académicas de forma autónoma, infiriendo el contexto a partir de trabajos previos del estudiante y generando los archivos finales (PDF, Word o Excel) listos para entrega.

---

## 🏗️ Flujo de Operación (Fase 1: Reconocimiento del Terreno)

Cuando el usuario pida realizar una actividad académica (ej. "Haz la actividad 5 basándote en la ruta actual"):
1. **Analiza el Directorio Peticionado:** Escanea inmediatamente la ruta o directorio actual en donde el usuario te está pidiendo la acción, o cualquier otra ruta que te indique de forma dinámica. Si necesitas más contexto del docente o materias, revisa las carpetas superiores (directorios padre o hermanos).
2. **Extrae Contexto Histórico y Nuevas Instrucciones Estrictas:**
   - Lee **TODOS** los archivos de contexto (`.pdf`, `.docx`, `.xlsx`, `.txt`) presentes en el directorio base de la actividad, especialmente si hay archivos llamados `contexto`, `instrucciones`, `rubrica` o similares. Estos pueden contener requisitos obligatorios de forma (como Portada, Introducción, Conclusiones y Bibliografía exigidos por el docente).
   - Identifica y guarda en memoria: Nombre de la Universidad, Nombre del Docente, Nombre del Estudiante (ej. Nombre Apellido), formato/estructura requerida (ej. APA, márgenes) o logs de correcciones en `CORRECCIONES Y RECOMENDACIONES DOCENTE.txt`.
3. **Validación de Forma y Fondo:** Antes de escribir una sola línea de código para resolver, lista mentalmente TODOS los elementos que solicitó la actividad (cálculos, interpretaciones, introducción, estructura APA). No te saltes ninguno.

---

## ⚡ Ejecución y Resolución (Fase 2: Generación)

| Acción | Instrucción para el LLM |
|---|---|
| **Resolución del Problema** | Basado en las instrucciones, resuelve las preguntas matematicas, de analisis o investigativas de forma rigurosa y correcta. |
| **Formateo de Salida** | NO entregues la respuesta en texto plano dentro del chat si se requiere un archivo. |
| **Generación de Archivos (Scripts)** | Crea y corre scripts de Python de un solo uso en el directorio del usuario para generar el entregable. Usar *Pandas/Openpyxl* para `.xlsx`, *Python-Docx* para `.docx`, *ReportLab* o conversores para `.pdf`. **ALERTA DE EXCEL:** Al recorrer filas/columnas para agregar nuevos cálculos (ej. análisis horizontal/vertical), asegúrate de revisar el tipo de dato de las celdas considerando que pueden contener fórmulas (ej. `=B10+B11`) y no solo números (`int`, `float`). El script debe aplicar las fórmulas a toda la estructura (incluyendo filas de "Total"). |
| **Clonación de Estructuras y Resaltados** | Si el usuario sube una plantilla (`.xlsx` o `.docx`), modifica esa plantilla manteniendo el estilo (fuentes, bordes, headers). **IMPORTANTE:** Para actividades de opción múltiple, al resaltar celdas en Excel (ej. usando openpyxl `PatternFill`), DEBES asegurarte de mapear la fila exacta y no depender solo de coincidencias parciales de texto, para evitar que el resaltado falle. |

---

## 📊 Generación de Gráficos, Diagramas y Visualizaciones

Cuando la actividad requiera gráficos, diagramas o visualizaciones, generarlos directamente dentro del archivo de salida:

### Excel: Gráficos con Openpyxl
```python
from openpyxl.chart import BarChart, PieChart, LineChart, Reference
from openpyxl.chart.series import SeriesLabel

# Crear gráfico de barras dentro del Excel
chart = BarChart()
chart.type = 'col'
chart.grouping = 'clustered'
chart.title = 'Análisis de Liquidez 2024'
chart.y_axis.title = 'Valor (Millones $)'
chart.x_axis.title = 'Indicador'
chart.style = 10  # Estilo visual profesional
data = Reference(ws, min_col=2, min_row=1, max_row=5, max_col=2)
cats = Reference(ws, min_col=1, min_row=2, max_row=5)
chart.add_data(data, titles_from_data=True)
chart.set_categories(cats)
chart.shape = 4  # Bordes redondeados
ws.add_chart(chart, 'D2')  # Posicionar en celda D2
```

### Word: Gráficos embebidos con Matplotlib
```python
import matplotlib.pyplot as plt
from docx.shared import Inches

# Generar gráfico con matplotlib
fig, ax = plt.subplots(figsize=(6, 4), dpi=150)
ax.bar(['Razón Corriente', 'Prueba Ácida', 'Capital Trabajo'], [2.1, 1.5, 50000])
plt.tight_layout()
plt.savefig('chart_temp.png', bbox_inches='tight')
plt.close()

# Insertar en Word
doc.add_picture('chart_temp.png', width=Inches(5.5))
```

### Diagramas de Flujo y Procesos
Para diagramas de flujo, org charts, y diagramas de proceso:
- Usar `matplotlib` con `matplotlib.patches` para cajas y flechas
- O generar con `graphviz` si está disponible
- O usar `generate_image` con prompt descriptivo del diagrama

### Reglas de Visualización
| Tipo de Actividad | Visualización Requerida |
|---|---|
| Análisis Financiero (Excel) | Gráficos de barras y líneas con `openpyxl.chart` directamente en el `.xlsx` |
| Investigación (Word) | Gráficos `matplotlib` embebidos como imágenes `.png` en el `.docx` |
| Estadística / Matemáticas | Gráficos de dispersión, histogramas, boxplots con `matplotlib` |
| Procesos / Flujos | Diagramas con `matplotlib.patches` o `generate_image` |
| Comparativas | Tablas con formato condicional (openpyxl `ColorScaleRule`, `DataBarRule`) |

---

## 📋 Ejemplo Práctico de Intervención (Cómo actuar)

```python
# [EJEMPLO PARA EL LLM - CÓMO GENERAR EL EXCEL PARA EL USUARIO DIRECTAMENTE]
import pandas as pd

# Datos resueltos de la Tarea Escolar
data = {
    "Concepto": ["Ingresos Operacionales", "Costo de Ventas", "Utilidad Bruta"],
    "Valor 2024": [150000, 80000, 70000],
    "Análisis Vertical": ["100%", "53.3%", "46.6%"]
}

df = pd.DataFrame(data)

# Crear archivo directamente con nombre del estudiante (contexto inferido)
file_name = "Actividad5_Nombre_Apellido.xlsx"

# Guardar en local sin intervención humana para Excel
df.to_excel(file_name, index=False)
```

---

## ⚠️ Restricciones Estrictas
- NUNCA inventes datos del docente o estudiante si no están en archivos del directorio. Ask First si no los hallas.
- SIEMPRE utiliza el nombre inferido para los archivos de salida (ej. `[TipoActividad]_[Nombre]_[Apellido].[ext]`).
- SIEMPRE revisa las rubricas y correcciones pasadas (ej. `CORRECCIONES Y RECOMENDACIONES DOCENTE.txt`) para no cometer los mismos errores.
