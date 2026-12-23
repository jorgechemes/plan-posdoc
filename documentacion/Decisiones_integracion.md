# Registro de decisiones de integración

- Navegación principal reducida a Inicio, Proyecto posdoctoral, Modelo de evaluación y Aplicaciones demostrativas. Las vistas de análisis se agrupan dentro de la última sección.
- Referencia visual: `Portada_CE_propuesta_visual_v2.png`. Misma identidad editorial, composición principal, paleta y tipografías locales, con ajustes responsive. Las maquetas interiores independientes no se encontraban entre los insumos recuperados; las páginas interiores se implementaron con la misma identidad y la arquitectura del prompt maestro.
- Contenido científico sintetizado a partir del prompt maestro y del plan `0_Plan_Chemes_2027_v1(2).docx` (25/11/2026), con el título actualizado explícitamente acordado en el prompt maestro. No se incluye el plan privado completo. La investigación y transferencia se presentan en futuro.
- Sistema de datos: `Sistema_indicadores_CE_v1.json` y `Casos_simulados_CE_v1.json` conservados íntegros. Los índices se recalculan a partir de valoraciones consolidadas. Para datos originales a décimas se utilizan sumas enteras en décimas, que evitan artefactos de punto flotante en casos de frontera; medias y BCC exactos, sin redondeo intermedio.
- Denominaciones completas del manual para fichas metodológicas; abreviadas originales como etiquetas gráficas. ITC de integración (alias ICTC); no se introduce ICS ni se reemplaza por el rótulo de la imagen de referencia.
- Doughnut: radio base 190, techo 307, núcleo 77, radio exterior 420; 56,5 unidades radiales por punto. Base y techo 3. Ocho sectores internos de 45°, cuatro externos de 90°. Se reutilizó la función renderPanel y sus utilidades de la versión de margen positivo. La escala del margen se conserva. El SVG exportado contiene identificación de procedencia.
- Matriz multiproyecto: se reutilizó el componente aprobado; mismos cuadrantes, coordenadas, símbolos, colores y orientación visual, con enlaces a evaluación individual y perfil. Su variante anterior de doughnut plano fue sustituida por el renderizador con margen aprobado. Heatmap comparativo: misma codificación cromática y valores; exportaciones SVG/PNG de la tabla y JSON/CSV.
- Matriz PRIER y heatmap PRIER: se reutilizan las visualizaciones originales; los índices se obtienen del algoritmo central. El uso de archivos externos en el heatmap original se mantiene en la versión autónoma histórica, pero se oculta en la demostración web para evitar mezclar datos de origen no registrado.
- P1, P2 y P3 continúan explícitamente pendientes como se documenta en `Adecuaciones_metodologicas_CE_v1.md`. No se agregó simulador editable de escenarios porque su implementación requería aprobación previa.
- No se publicó. La revisión autónoma y el ZIP modular se producen a partir del mismo código.

- Revisión editorial: se eliminaron referencias al proceso interno de producción de las vistas públicas y se corrigieron los datos de lugar de trabajo y dirección. Los JSON originales permanecen intactos; el compilador produce una copia editorial para las consultas y exportaciones de la web.

## Versión 2.0: guía didáctica del doughnut

Se integra en la estructura del modelo sin añadir pestañas. El esquema conserva las doce dimensiones, la geometría y los umbrales provisionales. La leyenda identifica las zonas; los ejes y el anillo verde son seleccionables. El panel de lectura y el selector móvil explican el significado sin asignar puntajes. El rótulo curvo identifica el espacio común, justo y viable. Los datos y los gráficos de las evaluaciones anteriores se conservan intactos.

## Versión 2.1

Enlace «¿Cómo se interpreta el doughnut?» debajo del gráfico de Inicio, con destino a la guía en Estructura del modelo. No cambia la navegación principal ni los componentes de evaluación.

## Versión 3.0

La web se presenta como recurso didáctico de la propuesta posdoctoral. Se destaca el carácter ficticio de las 16 configuraciones y la condición preliminar de PRIER. Se revisan las contraposiciones discursivas en la presentación pública del catálogo y los gráficos; el contenido de las rúbricas y la metodología de origen permanece trazable. Se aplican las cuatro denominaciones orientativas de los cuadrantes propuestas por el autor. Los predicados, valores, alertas, fórmulas y geometrías son los mismos.

Se añade una sección de apoyos institucionales: Ministerio de Cooperativas y Mutuales de Córdoba; Subsecretaría de Energías Renovables y Eficiencia Energética de Santa Fe; PROINGED; FESCOE; FECOOSER y RIPCEL-CYTED. Sus fichas resumen las manifestaciones de interés y colaboración prevista, sin incorporar documentos firmados ni datos de contacto.

## Versión 3.1

Alcance de investigación destacado en una franja editorial independiente de la portada. Se explicita el carácter exploratorio de la selección de dimensiones, índices e indicadores, la consideración de alternativas y el contraste conceptual y empírico previsto.

## Versión 6 · Escalas radiales del doughnut

Se adopta la lectura revisada y aprobada: puntajes originales 1–5, desviación firmada respecto de 3 entre paréntesis y arcos terminales para identificar el alcance de cada barra. El radio del núcleo permanece en 77 y la base del común en 190. Con 56,5 unidades SVG por punto, el techo de captura se sincroniza con el máximo común (radio 303), y el máximo exterior se fija en 416. Los puntajes de captura de 1 a 3 tienen exceso cero; los superiores a 3 se expresan proporcionalmente hacia fuera. La escala exterior representa 3–5 y las etiquetas conservan todos los puntajes originales. La superficie de los sectores carece de interpretación cuantitativa.

La portada, el perfil del modelo, las evaluaciones individuales y comparativas, las exportaciones y la variante integrada de la matriz emplean el mismo renderizador. El esquema didáctico se sincroniza al regenerar los recursos públicos. Los JSON originales y archivos históricos se conservan intactos; la copia pública del catálogo incorpora la geometría revisada. Las fórmulas, puntajes, dimensiones, umbrales e índices se mantienen.
