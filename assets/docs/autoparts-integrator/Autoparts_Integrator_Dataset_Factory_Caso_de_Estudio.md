# Autoparts Integrator y Dataset Factory
## Caso de estudio — negocio automotriz, ingeniería de datos y visión por computadora

**Autor y creador del proyecto:** Matías Maher  
**Fecha de cierre de esta etapa:** 3 de diciembre de 2026  
**Base técnica:** auditoría integral del 28 de noviembre de 2026 y decisiones documentadas durante el proyecto.  
**Estado:** etapa de desarrollo y evaluación cerrada para documentación y difusión profesional. Sin plan de llevar esta versión a producción.

---

## Resumen

Concebí y construí Autoparts Integrator y su subsistema Dataset Factory. Definí el problema, diseñé el proceso y tomé las decisiones técnicas y de negocio que presento en este caso de estudio.

Autoparts Integrator surgió de un problema concreto de la actividad de un desarmadero: relacionar fotografías de repuestos desmontados con las piezas correctas de un inventario. El material de entrada combina imágenes, un Excel de catálogo y conocimiento operativo que no siempre está escrito de manera uniforme. Una misma pieza puede tener varias vistas, referencias parcialmente legibles, denominaciones alternativas y variantes comerciales difíciles de distinguir a simple vista.

Abordé ese problema mediante un flujo de ingesta, controles de calidad, detección visual, correspondencias con el catálogo, revisión humana y generación de archivos de salida. Desarrollé Dataset Factory como el subsistema encargado de preparar, sanear, organizar y evaluar los datos y modelos de Computer Vision de Autoparts Integrator.

La experiencia mostró que el desafío comprende varias decisiones diferentes: reconocer una familia visual, relacionarla con una fila comercial, verificar la identidad de la pieza y entregar una fotografía utilizable en el lugar correcto. Cada una necesita evidencia y controles propios.

Entre los resultados documentados se encuentran la materialización de un corpus de 12.539 observaciones para 161 clases, una comparación retrospectiva de modelos con salidas persistidas sobre 499 fotos y un ensayo local V6 de 218 archivos fotográficos de 12 vehículos, que generó 12 Excel. La evaluación también identificó limitaciones importantes. En el ensayo local quedaron cero enlaces escritos en `UrlFotos`; una auditoría de 23 propuestas automáticas encontró 6 incorrectas y 17 sin evidencia suficiente para confirmar la fila exacta.

El cierre conserva tanto los avances como esos límites. Su valor profesional está en el proceso construido, la relación entre conocimiento automotriz y software, la calidad de los datos y el uso de evidencia para tomar decisiones. La versión evaluada no se presenta como una solución productiva completamente validada.

---

## 1. El problema de negocio

### 1.1 Una fotografía y una fila de inventario describen cosas diferentes

En un catálogo, una fila puede representar un repuesto concreto con un número de pieza, una denominación, una referencia y datos del vehículo. Una fotografía muestra una apariencia bajo determinadas condiciones. La relación entre ambas fuentes necesita construirse.

Un modelo puede reconocer un volante sin determinar a qué unidad del inventario pertenece. Puede identificar una familia compartida por variantes derechas e izquierdas que el catálogo mantiene separadas. También puede recibir un acercamiento de una etiqueta que pertenece a una pieza conocida por el operario, aunque la imagen aislada no permita reconocer su forma.

Mi objetivo original con Autoparts Integrator era asistir esa vinculación. El resultado útil para el negocio debía ser una asociación trazable entre la fotografía y la fila de la pieza, expresada en un archivo compatible con el proceso de trabajo existente.

### 1.2 Condiciones reales que influyeron en el diseño

Trabajé con fotografías de piezas desmontadas, con suciedad física, desgaste, reflejos, fondos variables, orientaciones diferentes y detalles de conectores o etiquetas. Esa complejidad visual se suma a problemas de datos, como nombres repetidos de archivos, referencias ausentes o diferencias entre vocabularios.

La suciedad física de una pieza puede ser una condición válida del dominio. La suciedad de los datos comprende problemas como una etiqueta incorrecta, una transformación redundante o una procedencia perdida. El saneamiento debía distinguir ambas situaciones para evitar eliminar ejemplos útiles del entorno real.

Usé mi conocimiento automotriz para decidir qué significaban las etiquetas, qué variantes debían conservarse y qué preguntas podían resolverse visualmente. Traduje ese conocimiento en reglas explícitas, en lugar de quedar únicamente en la interpretación del operario.

### 1.3 Alcance del beneficio esperado

Buscaba reducir trabajo manual repetitivo y errores de asociación, conservando intervención humana cuando la evidencia resultara insuficiente. No se dispone de una línea base independiente de tiempos o costos anterior al proyecto. Por eso este documento no atribuye un porcentaje de ahorro, una reducción de personal ni un retorno económico medido.

La viabilidad comercial a escala quedó sin demostrar. La experiencia sí permitió identificar requisitos técnicos, necesidades de datos y esfuerzo de mantenimiento que serían relevantes en una continuidad futura.

---

## 2. Un sistema con dos responsabilidades complementarias

**Autoparts Integrator** organiza el proceso de catalogación asistida. Recibe las entradas, aplica reglas, consulta el componente visual, conserva decisiones y prepara la salida.

**Dataset Factory** es su subsistema de datos y Computer Vision. Gestiona la procedencia, las anotaciones, la taxonomía visual, el saneamiento, la separación de datos y la evaluación de modelos.

El **operario** aporta contexto del negocio, confirma o corrige asociaciones y resuelve situaciones que no pueden decidirse con la evidencia disponible. Sus decisiones pueden aportar material para evaluación o futuros datasets, siempre que se revisen los requisitos de anotación y procedencia.

### Diagrama 1. Mapa del sistema

```mermaid
flowchart TD
    B["Negocio: piezas, variantes y catálogo"] --> I["Autoparts Integrator"]
    B --> D["Dataset Factory"]
    D -->|"Modelos, taxonomía y evaluación"| I
    I -->|"Propuestas y dudas"| O["Operario"]
    O -->|"Confirmaciones y correcciones"| I
    I -->|"Evidencia candidata para revisión"| D
    I --> S["Excel de salida"]
```

*El diagrama resume responsabilidades. El retorno de evidencia a Dataset Factory requiere curado; no representa aprendizaje automático continuo ya implementado.*

Esta división me permitió analizar por separado un problema del dataset, un fallo del detector y una decisión incorrecta del flujo de negocio. También evitó tratar Dataset Factory como un producto independiente del proceso al que debía aportar valor.

---

## 3. Arquitectura y flujo operativo

### 3.1 Recorrido previsto

El punto de partida es un conjunto de fotos y un Excel de inventario asociado a un vehículo. El sistema verifica las entradas, prepara el contexto del catálogo y organiza el procesamiento en un job, es decir, una unidad de trabajo rastreable.

Los controles de calidad evalúan condiciones de la imagen. El componente CV produce detecciones con clase, confianza y ubicación. Una capa de correspondencias traduce las clases visuales al vocabulario utilizado por el catálogo. La conciliación evalúa si esas detecciones son compatibles con las filas candidatas.

Las reglas determinan si existe una propuesta automática o si el caso requiere revisión. La decisión debe persistirse con su contexto y llegar al escritor del Excel. La entrega completa requiere además que el enlace corresponda a la fotografía correcta y sea utilizable por el consumidor del archivo.

### Diagrama 2. Flujo operativo y límite de la prueba

```mermaid
flowchart TD
    A["Fotos y Excel de inventario"] --> B["Validación y controles de calidad"]
    B --> C["CV y correspondencias del catálogo"]
    C --> D{"Resultado de las reglas"}
    D -->|"Candidato único y condiciones AUTO"| E["Propuesta automática"]
    D -->|"Duda, ausencia o conflicto"| F["Revisión humana"]
    E --> G["Registro de decisiones y exportación"]
    F -->|"Resolución registrada"| G
    G --> H["Excel generado en el ensayo local"]
    H -.-> J["Enlaces correctos y entrega efectiva: sin acreditar"]
```

*Es una síntesis del diseño y del ensayo local. No representa una ejecución completa acreditada de todos los servicios. Las propuestas AUTO del ensayo se auditaron después y se recomendó retenerlas para revisión.*

### 3.2 Stack: herramienta, tarea y propósito

Organicé el stack alrededor del recorrido de los datos. Cada herramienta tuvo una función concreta: leer entradas, validar imágenes, registrar decisiones, ejecutar un modelo o preparar una salida. La tabla diferencia implementación encontrada y ejecución acreditada; no implica que todas las herramientas estuvieran activas juntas en el ensayo final.

| Tarea | Herramientas o formatos | Para qué se utilizaron | Alcance documentado |
|---|---|---|---|
| Coordinar el procesamiento | Python | Implementar validaciones, transformaciones, reglas y scripts de evaluación. | Código del proyecto y artefactos de ensayos locales. |
| Exponer operaciones al usuario | FastAPI | Ofrecer endpoints para jobs, fotos, candidatos, revisión y exportación. | Implementación inspeccionada; sin certificar un servicio actualmente activo. |
| Modelar y persistir relaciones | SQL y SQLite | Relacionar vehículos, imágenes, filas de inventario, detecciones y decisiones; conservar snapshots y transacciones. | Esquemas y código inspeccionados. |
| Evolucionar el esquema | Alembic | Versionar cambios de tablas y estructura de persistencia mediante migraciones. | Migraciones presentes; sin certificar el estado actual de una base remota. |
| Leer y entregar inventario | OpenPyXL y XLSX | Leer celdas y encabezados, validar estructura y generar o enriquecer libros de salida. | Doce Excel generados en el ensayo local; enlaces pendientes. |
| Decodificar y preparar fotos | Pillow y NumPy | Leer imágenes, trabajar con matrices y preparar las entradas del detector. | Preparación documentada en la inferencia local. |
| Controlar calidad visual | OpenCV | Calcular señales como borrosidad y brillo para decidir qué imágenes requieren revisión. | Controles implementados y motivos conservados en el ensayo. |
| Detectar repuestos | YOLO | Entrenar y evaluar modelos que proponen familias visuales y cajas de objetos. | Artefactos históricos de entrenamiento y predicciones V4/V6 persistidas. |
| Separar entrenamiento e inferencia | ONNX y ONNX Runtime | Conservar el modelo exportado y ejecutar sus predicciones localmente en CPU. | Pesos identificados y ejecuciones locales acreditadas. |
| Revisar propuestas | React, TypeScript y Vite | Construir la interfaz de revisión: mostrar fotos y candidatos y enviar decisiones al backend. | Código encontrado; sin afirmar adopción productiva. |
| Explorar un recorrido manual | Streamlit | Implementar una interfaz histórica de asociación de fotos y exportación. | Recorrido anterior con diferencias respecto del escritor posterior. |
| Integrar carpetas de entrada | Google Drive y su API | Consultar carpetas, recuperar archivos y ofrecer capacidades de almacenamiento y publicación. | Componentes presentes; el ensayo final V6 utilizó entradas locales. |
| Explorar lectura de referencias | Windows.Media.Ocr | Leer texto visible en etiquetas y registrar candidatos de referencia. | Ensayo separado; sin validación general de asignación exacta mediante OCR. |
| Verificar identidad de contenido | SHA-256 y manifiestos | Comprobar bytes de imágenes, modelos e insumos, preservando contexto y rutas de origen. | Verificación en artefactos; el runtime conserva brechas documentadas. |
| Revisar similitud visual | Hash perceptual | Señalar imágenes visualmente similares para controles de calidad o revisión. | La similitud no acredita identidad de pieza ni autoriza por sí sola una exclusión. |
| Conservar y analizar resultados | CSV, JSONL y arrays NumPy | Guardar detecciones, scores, cajas y decisiones para auditarlos sin repetir inferencias. | Salidas persistidas utilizadas en las comparaciones. |
| Conservar lógica y decisiones | Git, GitHub y Markdown | Versionar código y organizar documentación, cierres y explicación del proyecto. | Historial local auditado; conservé el proyecto y su documentación en GitHub. |

**Cómo se combinaron en una tarea.** Para evaluar una foto, Python coordinó su preparación con bibliotecas de imágenes y matrices; ONNX Runtime ejecutó el modelo; las reglas relacionaron la salida con el inventario; los archivos de resultados conservaron la decisión para inspeccionarla. OpenPyXL generó la salida de Excel. La existencia de esa salida no acreditó automáticamente identidad exacta ni publicación de enlaces.

**Cómo se combinaron al construir el dataset.** Manifiestos, hashes y revisión visual ayudaron a ordenar fuentes y detectar redundancias. Las anotaciones y particiones documentadas definieron qué observaciones se usaban para entrenar o evaluar YOLO. Los reportes conservaron las exclusiones y los límites de independencia encontrados.

### 3.3 Fronteras de responsabilidad

Prioricé un Excel de salida y decidí evitar escrituras directas en ERP o CRM. Esto permitió trabajar sobre copias, inspeccionar los resultados y mantener una separación entre propuesta y aplicación al sistema de negocio.

La auditoría encontró brechas entre algunas rutas de asignación y exportación, además de diferencias entre escritores de `Fotos` y `UrlFotos`. También identificó que el processor dejaba nulo el SHA de imagen en una ruta de inserción, aunque los ensayos sí conservaban hashes en manifiestos. Por lo tanto, la trazabilidad demostrada en un ensayo no debe atribuirse automáticamente a todas las rutas del producto.

Estas brechas quedan documentadas como estado final de la etapa. Su corrección no forma parte del presente cierre.

---

## 4. Dataset Factory: construir una base de datos visual utilizable

### 4.1 Procedencia e identidad

Partí de datos históricos y artefactos de entrenamiento. Para interpretarlos fue necesario relacionar archivo, contenido, etiqueta, clase y origen.

El nombre de una imagen no determina su contenido. Dos carpetas pueden contener archivos llamados igual que representan fotografías distintas. A la inversa, dos nombres distintos pueden almacenar exactamente los mismos bytes. SHA-256 permitió verificar identidad de contenido, mientras la ruta y el vehículo conservaron contexto.

Los nombres repetidos planteaban un riesgo para la ingesta, las uniones y la trazabilidad. En el esquema de inferencia evaluado, el detector recibía píxeles transformados en tensores; el nombre del archivo no era una característica visual aprendida durante esa ejecución.

### 4.2 Curado y anotaciones

Incluí en el saneamiento la revisión de fuentes, duplicados, transformaciones redundantes, formatos de etiquetas y geometría de cajas. Se conservaron razones de exclusión y representantes cuando correspondía.

Una señal automática de similitud se utilizó como ayuda para revisar. No se equiparó una imagen parecida con una pieza física idéntica. Las distintas vistas de una pieza pueden aportar información útil; las rotaciones del mismo fotograma no agregan necesariamente diversidad de procedencia.

También se descubrió que parte de las etiquetas consideradas inválidas en diagnósticos iniciales correspondía a formatos de segmentación interpretados mediante un parser de cajas. Este caso mostró la importancia de comprobar el contrato de los datos antes de atribuir el problema a una mala anotación humana.

### 4.3 Separación de datos y evaluación

TRAIN se utiliza para ajustar el modelo. VAL permite orientar decisiones de desarrollo y selección. TEST se reserva para evaluar bajo un protocolo definido. Esa separación pierde valor si imágenes relacionadas se distribuyen entre los conjuntos de una forma que facilita reconocer ejemplos ya vistos.

Controlé coincidencias por contenido y relaciones documentadas entre observaciones. El split por grupos buscó mantener juntas las imágenes relacionadas conocidas. La falta de procedencia vehicular fiable en parte del material histórico impidió certificar una separación absoluta por vehículo o pieza física.

Además, se evaluó una pregunta distinta: si el TEST interno de V6 era independiente del entrenamiento histórico de V4. La respuesta fue negativa. Un conjunto puede ser válido dentro de una versión y resultar inadecuado para una comparación entre versiones con historias de entrenamiento diferentes.

### Diagrama 3. Ciclo de datos y modelos

```mermaid
flowchart TD
    A["Fuentes, imágenes y etiquetas"] --> B["Identidad, inventario y procedencia"]
    B --> C["Curado y revisión de anotaciones"]
    C --> D["Grupos y particiones TRAIN / VAL / TEST"]
    D --> E["Entrenamiento y selección del candidato"]
    E --> F["Export ONNX y evaluación"]
    F --> G{"Decisión documentada"}
    G -->|"Conservar candidato y límites"| H["Modelo, mapping y reportes versionados"]
    G -->|"Problemas de datos detectados"| C
```

*Es el ciclo de trabajo del subsistema. Volver al curado representa una posible iteración autorizada, no un reentrenamiento continuo. Entregar un artefacto identificado tampoco equivale a promoverlo a producción.*

### 4.4 Resultado del corpus materializado

| Concepto | Resultado documentado |
|---|---:|
| Registros de partida | 13.467 |
| Observaciones activas | 12.539 |
| Registros no activos | 928 |
| Clases visuales | 161 |
| TRAIN | 8.777 |
| VAL | 1.881 |
| TEST | 1.881 |

Los 928 registros no activos se distribuyeron entre 80 artefactos no reales y 848 transformaciones redundantes de fuente, según las categorías del proceso. La materialización conservó controles de integridad y geometría.

Estos números describen observaciones. No equivalen a 12.539 piezas físicas distintas ni acreditan una revisión visual exhaustiva de todas las clases. El resultado fue una base más estructurada y auditable, con limitaciones semánticas y de procedencia aún identificadas.

---

## 5. Decisiones que conectaron negocio y software

Tomé las siguientes decisiones durante la construcción y evaluación del proyecto. Constituyen el núcleo del caso de estudio. En cada una se distingue el problema, las opciones, el criterio, la evidencia y sus consecuencias. Las alternativas describen los caminos considerados o implícitos en el diseño; no todas fueron implementadas o ensayadas.

### 5.1 Usar el catálogo como contexto de las propuestas

**Problema.** Una detección puede referirse a una familia que no está entre las piezas del Excel de ese vehículo.

**Opciones.** Asignar por la clase visual con mayor confianza o contrastar las detecciones con el catálogo de entrada.

**Criterio elegido.** Decidí construir candidatos del catálogo y conservar la fila involucrada en la conciliación. La ambigüedad entre varias filas requiere una resolución adicional.

**Evidencia.** La auditoría encontró componentes para construir candidatos, conservar snapshots y reconciliar detecciones con filas. También encontró un caso donde una foto de cuadro completo fue interpretada como mando de climatización y coincidió con una fila de mandos existente.

**Consecuencia.** Limitar el universo al catálogo evita ciertas propuestas fuera de contexto, pero no corrige por sí mismo una clasificación visual equivocada. El caso separó compatibilidad lógica e identidad real.

### 5.2 Separar familia visual e identidad comercial

**Problema.** Una familia visual puede agrupar variantes que el negocio necesita mantener separadas, como posición, lateralidad o referencia.

**Opciones.** Exigir que la imagen resuelva cada detalle del catálogo o introducir una taxonomía visual con correspondencias explícitas hacia negocio.

**Criterio elegido.** Decidí mantener una capa visual diferenciada y conservar las distinciones comerciales necesarias para la resolución final.

**Evidencia.** El mapping congelado definió 161 objetivos visuales. Algunas agrupaciones consolidaron denominaciones relacionadas sin convertir sus códigos comerciales en una sola identidad.

**Consecuencia.** Se hizo posible evaluar reconocimiento de familia sin afirmar que el modelo ya identifica la unidad exacta. Las preguntas que requieren OEM, contexto o intervención humana quedaron visibles.

### 5.3 Normalizar los nombres humanos conservando el original

**Problema.** Al revisar las fotos, anoté piezas según los nombres que recordaba. Las diferencias de escritura o denominación podían bloquear una comparación innecesariamente.

**Opciones.** Pedir que rehaga todas las etiquetas, crear clases nuevas o traducir las anotaciones al vocabulario del programa.

**Criterio elegido.** Decidí conservar el texto original y documentar su correspondencia con el catálogo. Consultar únicamente ambigüedades de significado.

**Evidencia.** Se confirmaron para fotos concretas equivalencias como “Mando calefacción” con la familia de mandos de climatización y “Cuadro instrumentos” con cuadro completo. La aprobación de dos cuadros amplió el piloto de 14 a 16 comparables sin cambiar los numeradores de aciertos.

**Consecuencia.** La evaluación pudo avanzar sin exigir al operario memorizar los nombres técnicos. Las equivalencias aprobadas para un caso no se convirtieron en fusiones globales de entradas distintas del catálogo.

### 5.4 Identificar imágenes por contenido y conservar su contexto

**Problema.** Los archivos repetían nombres y algunas carpetas cambiaron de ubicación.

**Opciones.** Renombrar todo, confiar en la ruta histórica o combinar hashes con contexto y manifiestos.

**Criterio elegido.** Decidí verificar el SHA-256 del contenido, registrar rutas y vehículo y preservar los originales durante los ensayos.

**Evidencia.** El lote de 218 archivos contenía 202 hashes únicos. En otra reconstrucción histórica se localizaron candidatos para 109 fotos, pero faltaba el registro de hashes del momento de la ejecución V4.

**Consecuencia.** Se distinguió identidad actual comprobable de una relación histórica reconstruida. El hash actual no prueba retroactivamente qué bytes consumió una ejecución antigua sin manifiesto.

### 5.5 Revisar antes de excluir y conservar diversidad útil

**Problema.** Una limpieza agresiva podía eliminar vistas válidas o confundir una fotografía transformada con un nuevo ejemplo independiente.

**Opciones.** Eliminar por filtros automáticos o usar los filtros para proponer casos de revisión.

**Criterio elegido.** Decidí registrar candidatos y decisiones humanas, conservar dudas y diferenciar duplicado exacto, transformación redundante y vista distinta.

**Evidencia.** El registro de arquitectura de datos del 31 de agosto definió esos criterios. La auditoría posterior de cuadro completo revisó exclusiones de rotaciones del mismo fotograma; no acreditó pérdida de piezas físicas diferentes en los pares inspeccionados.

**Consecuencia.** La limpieza ganó trazabilidad. Tener menos archivos después de sanear no demuestra por sí mismo una pérdida de diversidad ni garantiza una mejora del modelo.

### 5.6 Evaluar el solapamiento antes de comparar modelos

**Problema.** El TEST de V6 podía contener imágenes utilizadas por V4 durante su desarrollo.

**Opciones.** Usarlo directamente como benchmark común o comprobar la exposición histórica de los modelos.

**Criterio elegido.** Decidí examinar coincidencias y limitar el alcance de los resultados cuando no existía independencia suficiente.

**Evidencia.** De las 1.881 imágenes TEST de V6, 1.483 coincidían exactamente con TRAIN histórico V4 y otras 275 coincidían solo con VAL V4.

**Consecuencia.** Se descartó ese TEST como benchmark independiente entre versiones. Los replays conservaron valor diagnóstico, con sus límites explícitos. La prevención de leakage pasó a formar parte de la interpretación de resultados.

### 5.7 Reutilizar las predicciones y auditar antes de repetir inferencias

**Problema.** Un resultado poco satisfactorio podía deberse a interpretación de salidas, mapping, umbral o comportamiento del modelo.

**Opciones.** Volver a ejecutar y cambiar parámetros o inspeccionar primero los resultados persistidos.

**Criterio elegido.** Decidí comprobar vínculo foto–salida, clase, confianza, caja y filas retenidas, conservando el protocolo original.

**Evidencia.** En la auditoría focalizada se reprodujeron las 15 detecciones V6 publicadas del lote de 30 fotos. Para las 16 fotos examinadas de cuadro y volante, las mejores puntuaciones esperadas guardadas estaban muy por debajo de 0,25.

**Consecuencia.** Una reducción moderada del umbral no ofrecía una explicación suficiente para recuperar esas familias. La inspección redujo incertidumbre sin atribuir una causa interna que las salidas no permitían demostrar.

### 5.8 Mantener revisión humana y abstención como resultados válidos

**Problema.** La confianza del modelo y una única fila candidata podían generar una aceptación incorrecta.

**Opciones.** Priorizar volumen de AUTO o retener casos cuando la evidencia de identidad era insuficiente.

**Criterio elegido.** Decidí auditar las propuestas y conservar revisión o abstención cuando no se pudiera acreditar la asociación.

**Evidencia.** La auditoría de 23 AUTO encontró 6 incorrectas y 17 sin evidencia suficiente. Hubo confusiones entre familias, como aletas propuestas como capó.

**Consecuencia.** Se recomendó retener las 23 propuestas. El score dejó de interpretarse como una garantía de identidad comercial. La incertidumbre se convirtió en un estado del proceso que debía registrarse.

### 5.9 Separar decisiones operativas de anotaciones de entrenamiento

**Problema.** Resolver una fila del catálogo no necesariamente produce una caja válida ni una etiqueta visual completa.

**Opciones.** Reutilizar todas las decisiones humanas como labels o exigir un contrato adicional de anotación.

**Criterio elegido.** Decidí diferenciar la resolución del negocio del ground truth necesario para entrenar y evaluar un detector.

**Evidencia.** La auditoría encontró una ruta donde una anotación positiva sin caja podía convertirse en una etiqueta vacía al exportar. El hallazgo fue de código; no se acreditó un daño nuevo en un entrenamiento concreto.

**Consecuencia.** Una corrección operativa quedó como evidencia candidata para curado. No se afirmó que el sistema aprendiera automáticamente de cada intervención del operario.

### 5.10 Cerrar la etapa con el alcance alcanzado

**Problema.** Ampliar diversidad, revisar etiquetas y acreditar asignaciones para numerosas familias demandaba un esfuerzo sostenido difícil de mantener individualmente.

**Opciones.** Continuar indefinidamente, reducir el alcance de una futura versión o cerrar el trabajo como desarrollo y evaluación documentados.

**Criterio elegido.** Decidí cerrar esta etapa, conservar mi trabajo en GitHub y convertir la experiencia en un caso de estudio técnico y de negocio.

**Evidencia.** La auditoría delimitó capacidades, resultados y brechas. Decidí expresamente no llevar esta versión a producción y priorizar documentación y contenido profesional.

**Consecuencia.** Las limitaciones dejaron de ser una lista obligatoria de tareas inmediatas. Quedan registradas como contexto de una eventual continuidad, sin compromiso de ejecución.

---

## 6. Evaluación: qué mostraron realmente las pruebas

### 6.1 Cuatro preguntas diferentes

| Pregunta | Qué necesita verificarse |
|---|---|
| ¿El modelo emitió alguna detección? | Existencia de salida, clase y score bajo un corte definido. |
| ¿Incluyó la familia primaria de la foto? | Etiqueta humana y equivalencia de clases aprobada. |
| ¿La foto corresponde a la fila exacta? | Identidad de la pieza, variante y contexto suficientes. |
| ¿La entrega quedó completa? | Asociación persistida, enlace utilizable y celda de salida correcta. |

Utilicé estas distinciones para evitar convertir presencia de detecciones en aciertos, o cobertura de familia en precisión de asignación.

### 6.2 Comparación retrospectiva V4/V6

Se conservaron salidas de ambos modelos sobre 499 fotos de 7 vehículos. Dentro de ese replay, la revisión humana de 84 fotos produjo 66 comparables y 18 exclusiones bajo las reglas del análisis.

| Subconjunto | Fotos comparables | V4 incluye la familia primaria | V6 incluye la familia primaria |
|---|---:|---:|---:|
| Vehículo A | 29 | 6/29 | 1/29 |
| Vehículo B | 37 | 11/37 | 17/37 |
| **Total** | **66** | **17/66 — 25,76 %** | **18/66 — 27,27 %** |

El criterio fue al menos una detección de la familia primaria con score ≥0,25. Podía haber otras detecciones en la misma foto. Por eso los valores son cobertura retrospectiva de familia, no precision, recall ni mAP de objetos, ni aciertos de fila exacta.

La diferencia agregada fue de una foto. Los resultados variaron por vehículo y familia. No sustentan superioridad general de V6 ni una selección definitiva basada en una ventaja universal.

### 6.3 Ensayo local con catálogo

El lote «2 - Pendientes» permitió ejercitar componentes de Integrator con V6 mediante un adaptador aislado y entradas locales verificadas.

| Medida | Resultado |
|---|---:|
| Archivos fotográficos procesados | 218 |
| Contenidos únicos por SHA-256 | 202 |
| Vehículos | 12 |
| Filas del catálogo | 25 |
| Fotos con detección antes de filtros operativos | 94 |
| Fotos con detección operativa | 33 |
| Propuestas AUTO | 23 |
| Pendientes de revisión en el resultado original | 195 |
| Excel generados | 12 |
| Enlaces escritos en `UrlFotos` | 0 |

No hubo errores de ejecución registrados en esa corrida. Las 195 pendientes se distribuyeron entre ausencia de detección operativa, baja confianza, falta de coincidencia con el catálogo y filtros de borrosidad, similitud o brillo.

La auditoría posterior de las 23 propuestas mantuvo este resultado:

| Estado de la asignación exacta | Cantidad |
|---|---:|
| Incorrecta confirmada | 6 |
| Evidencia insuficiente | 17 |
| Correcta acreditada en fila exacta | 0 |

Los 17 casos abiertos no se contabilizan como errores confirmados. Tampoco pueden contarse como correctos. La conclusión fue retener las propuestas para revisión. El ledger original y su auditoría son dos artefactos con funciones diferentes; la recomendación no equivale a una nueva ejecución del flujo.

### 6.4 Saneamiento y capacidad predictiva

Mi expectativa inicial era que una base más ordenada produjera un modelo mejor. La evaluación mostró que la calidad estructural de los datos y el rendimiento visual necesitan comprobarse por separado.

En cuadro completo, las 138 cajas de TRAIN, VAL y TEST ocupaban toda la imagen. La muestra revisada tenía recortes frontales y presentaciones con poca variedad de vistas posteriores o detalles. En volante, las 39 fotos TRAIN procedían de seis series multivista; parte de la muestra eran acercamientos que no permitían reconocer inequívocamente la familia sin contexto.

Estos hallazgos identifican limitaciones de presentación, diversidad y supervisión espacial. No prueban que una de ellas sea la causa única de los fallos. Tampoco permiten asegurar que incorporar una cantidad determinada de imágenes vaya a resolverlos.

Aprendí a conservar hipótesis abiertas y separar tres preguntas: si los archivos y etiquetas tienen estructura válida, si representan bien el problema y si el modelo aprende un comportamiento útil sobre ejemplos nuevos.

---

## 7. Aprendizajes de ingeniería y del trabajo operativo

**La taxonomía es parte del diseño del producto.** Decidir qué cuenta como una familia y cómo se relaciona con el inventario afecta anotaciones, evaluación y reglas de asignación. Un mapping puede ser técnicamente consistente y aun así resultar insuficiente para identificar una pieza exacta.

**La procedencia determina qué se puede afirmar.** Una foto, una etiqueta y un peso de modelo necesitan un contexto que permita reconstruir su uso. Los hashes ayudan a acreditar bytes; no reconstruyen por sí solos vehículos, piezas físicas ni exposiciones históricas desconocidas.

**La unidad de evaluación importa.** Diez vistas de una misma pieza no equivalen a diez piezas independientes. Una etiqueta legible puede servir para identificar una unidad sin servir para medir reconocimiento de su forma.

**La calidad de imagen depende del propósito.** Una imagen poco útil para clasificar la familia puede aportar una referencia. Una vista de una pieza sucia puede ser un ejemplo necesario del entorno objetivo. Los filtros deben responder al uso, conservando sus motivos y límites.

**El denominador forma parte del resultado.** Excluir una foto por GT insuficiente, ausencia de clase común o falta de variante cambia qué se está midiendo. Las exclusiones deben documentarse antes de interpretar porcentajes.

**La revisión humana necesita un contrato.** Confirmar una familia, seleccionar una fila y dibujar una caja son tareas distintas. La interfaz debe dejar claro qué se está validando para que la decisión pueda reutilizarse correctamente.

**El éxito de ejecución y el éxito del negocio son diferentes.** Generar doce libros sin excepciones valida una parte de la mecánica. La utilidad final depende también de que las asociaciones y enlaces sean correctos.

**El alcance debe ajustarse a los recursos.** Construir un dataset representativo para numerosas familias incluye captura, procedencia, anotación, revisión y evaluación continuas. El proyecto me permitió comprender ese costo de mantenimiento y tomar una decisión de cierre compatible con mi trabajo individual.

---

## 8. Mi trabajo y el uso del caso de estudio

Concebí y construí este proyecto a partir de mi conocimiento del sector automotriz. Definí la arquitectura, desarrollé el proceso y tomé las decisiones técnicas y de negocio: qué datos conservar, cómo relacionar imágenes con inventario, qué validar y cuándo mantener un caso en revisión.

Mi trabajo integró backend, APIs, persistencia SQL, interfaces y Computer Vision con la preparación y evaluación de datos. Revisé piezas, normalicé etiquetas, seleccioné casos y analicé los resultados para ajustar el alcance. Utilicé las herramientas del stack para implementar esas decisiones y documentar sus consecuencias.

| Competencia | Ejemplo concreto que permite explicarla |
|---|---|
| Traducción de negocio a requisitos | Separación entre familia, variante y fila del catálogo. |
| ETL y contratos | Validación de fotos y Excel, normalización y salidas controladas. |
| Calidad de datos | Identidad por SHA, revisión de duplicados y preservación de distintas vistas. |
| Dataset engineering | Anotaciones, geometría, materialización, splits y procedencia. |
| Evaluación de CV | Comparaciones pareadas, GT aprobado y límites de generalización. |
| Análisis de errores | Auditoría de salidas crudas y de propuestas AUTO. |
| Diseño de procesos | Abstención, revisión humana y separación entre propuesta y entrega. |
| Gestión técnica | Registro de decisiones, evidencia reutilizable y cierre de alcance. |

### Líneas de contenido derivables

Este documento permite desarrollar piezas independientes de contenido sin rehacer el relevamiento:

- **Arquitectura orientada al negocio:** por qué el detector ocupa solo una parte del recorrido foto–inventario.
- **Ingeniería de datos para imágenes:** nombres repetidos, hashes, contexto y procedencia.
- **Curado de datasets:** diferencia entre otra vista y otra versión del mismo fotograma.
- **Evaluación honesta:** por qué un TEST interno puede ser inválido como comparación entre versiones.
- **Reglas de negocio:** lo que protege un catálogo cerrado y lo que sigue dependiendo de la detección.
- **Revisión humana:** cómo convertir la incertidumbre en un estado trazable del proceso.
- **Toma de decisiones:** por qué cerrar una etapa con límites explícitos es parte del trabajo de ingeniería.

Para la web, el caso puede resumirse mediante problema, arquitectura, decisiones, resultados y aprendizajes. En LinkedIn, cada publicación puede centrarse en una decisión y su evidencia. No se redactan publicaciones en este documento.

Las cifras deben conservar el alcance indicado. En particular, “23 AUTO” significa propuestas generadas, “17/66 y 18/66” significa cobertura retrospectiva de familia, y “12 Excel” significa archivos producidos por el ensayo. No se atribuyen ahorros medidos, precisión del 97–99 %, superioridad general de V6 ni operación productiva completa.

Esta presentación utiliza resultados agregados y ejemplos de familias. No incluye fotografías privadas, credenciales, rutas de infraestructura ni nombres de organizaciones usuarias. Las denominaciones del stack identifican herramientas tecnológicas, sin implicar relación comercial, patrocinio o participación de sus proveedores en el desarrollo.

---

## 9. Cierre de la etapa

Cierro esta etapa de desarrollo, saneamiento y evaluación de un sistema de catalogación asistida, con un subsistema de datos y Computer Vision documentado. El cierre permite conservar el razonamiento y utilizarlo como material de estudio, portfolio y comunicación profesional.

Decidí no llevar esta versión a producción. Conservé el proyecto y su documentación en GitHub y dejé de mantenerlos en mi notebook. Para este cierre reutilicé el relevamiento existente, sin repetir la comparación entre el repositorio y los archivos locales ni verificar de nuevo cada artefacto histórico.

Quedan como resultados del trabajo los contratos, las reglas, los datos materializados y evaluados, los modelos identificados, las pruebas locales y las decisiones respaldadas por evidencia. Quedan como limitaciones la independencia incompleta de parte de la evaluación, las dificultades de reconocimiento de ciertas familias, los casos sin identidad exacta acreditada y las brechas de continuidad hacia una entrega completa.

No se requieren nuevos entrenamientos ni pruebas de producción para completar este cierre. Una eventual continuidad tendría su propio alcance y criterios de evaluación.

Mi aprendizaje central del proyecto es que la automatización de un proceso operativo requiere definir qué significa acertar en cada etapa. Mi conocimiento del negocio me permitió formular esas preguntas; la ingeniería de datos me permitió ordenar la evidencia; la evaluación mostró hasta dónde respondían los modelos y dónde seguía faltando información.

---

## Anexo A. Alcance de la síntesis

Este caso reúne resultados y decisiones documentados durante el desarrollo y la evaluación del proyecto. Su base técnica tiene fecha de corte del 28 de noviembre de 2026. La redacción de cierre no incluyó nuevas inferencias, entrenamientos ni pruebas del servicio.

Se distinguen componentes implementados, ejecuciones locales acreditadas y límites de validación. Los resultados conservan sus universos y denominadores. Esta versión de presentación omite enlaces a documentación interna, identificadores de vehículos y referencias a organizaciones usuarias.

## Anexo B. Glosario breve

| Término | Significado en el proyecto |
|---|---|
| Catálogo de inventario | Listado de piezas representado en el Excel de entrada. |
| Familia visual | Categoría que se busca reconocer en la imagen. |
| Mapping | Correspondencia explícita entre vocabularios o códigos. |
| Ground truth o GT | Referencia humana usada para evaluar una pregunta definida. |
| Bounding box | Caja que delimita el objeto anotado o detectado. |
| SHA-256 | Huella del contenido del archivo utilizada para verificar identidad de bytes. |
| Hash perceptual | Señal de similitud visual; no prueba identidad física. |
| Data leakage | Solapamiento de información que compromete la interpretación de una evaluación. |
| Split | División de datos en conjuntos de entrenamiento, validación y prueba. |
| Replay | Reprocesamiento o análisis de entradas históricas bajo un protocolo documentado. |
| ONNX | Formato de intercambio de modelos utilizado para inferencia. |
| AUTO | Decisión o propuesta automática de una regla; necesita distinguirse de su corrección comprobada. |
| HITL | Participación humana en la revisión y resolución del proceso. |
| OEM | Referencia del fabricante cuya lectura y relación con la pieza requieren verificación. |

**Fin del caso de estudio.**
