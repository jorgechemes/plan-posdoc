# Sistema de indicadores de comunidades energéticas
## Registro de adecuaciones · versión 1.0.0 preliminar

**Estado:** instrumento preliminar, sujeto a revisión y validación durante la investigación posdoctoral.

**Fuente metodológica:** `Manual_operacionalizacion_indice_comunidades_energeticas_CTC(1).docx`. El archivo `Sistema_indicadores_CE_v1.json` organiza sus contenidos con referencias a las 51 tablas del documento. Contiene 8 ejes del espacio común, 4 familias de captura, 60 subindicadores, 60 niveles de rúbricas específicas, 48 preguntas guía, 9 variables contextuales, los tres índices sintéticos y el protocolo de evaluación, evidencia, confianza y alertas. Incluye un esquema JSON para registrar evaluaciones y un ejemplo válido.

## Adecuaciones incorporadas

| Aspecto | Criterio adoptado |
|---|---|
| Terminología | ITC es la sigla de integración de Índice de Captura de Transición Corporativa. Se conserva ICTC como alias del manual. Se mantiene la correspondencia CTC1/MER, CTC2/INS, CTC3/TEC, CTC4/DIS. Las denominaciones metodológicas completas prevalecen para definir los alcances; las abreviadas permanecen en los gráficos. |
| Cálculo | IEC = media de los ocho ejes; ITC = media de las cuatro familias; BCC = IEC − ITC, con intervalo exacto de −4 a +4. Se calcula con precisión completa y se redondea únicamente para presentar resultados. |
| Interpretación | Los límites provisionales del doughnut y la matriz (3) se distinguen de las alertas críticas del manual (PAR, COM, JUS o VIA < 2,5; cualquier familia de captura > 4). Un posicionamiento agregado favorable no certifica robustez. |
| Evidencia | Se distinguen puntajes suministrados, evaluaciones justificadas, datos faltantes y casos no aplicables. Los simulados se identifican y almacenan por separado. |
| Comparación gráfica | Se registran las escalas, sentidos de valoración, colores, umbrales y geometría de los componentes existentes; las coordenadas y las desviaciones se calculan antes de redondear. La clasificación de la matriz se mantiene como descripción de los agregados, separada de las alertas por dimensión. |

**Comprobación de los casos suministrados** (sin redondeo intermedio):

| Caso | IEC | ITC | BCC |
|---|---:|---:|---:|
| PRIER 2016 | 3,3 | 2,1 | +1,2 |
| PRIER 2026 | 2,225 | 3,15 | −0,925 |

En PRIER 2026, el BCC presentado a un decimal es −0,9. Restar los índices previamente redondeados (2,2 − 3,2) produciría −1,0; se evita ese cálculo.

## Decisiones metodológicas que requieren aprobación

1. **Agregación dentro de cada familia de captura (P1).** El manual explicita la media simple de subindicadores válidos para los ejes del común. Para las capturas define subindicadores y rúbricas globales, pero no explicita la operación interna. Se propone aplicar la misma media simple, utilizando las rúbricas globales como referencia interpretativa y control de coherencia. Hasta su aprobación, se conservan los puntajes consolidados suministrados.
2. **Índices con dimensiones completas faltantes (P2).** Se propone ratificar el comportamiento conservador de los gráficos: dejar IEC o ITC sin calcular si falta una dimensión necesaria para el índice correspondiente, informando la cobertura. BCC y matriz requieren ambos índices disponibles. La política de índices parciales queda sin establecer.
3. **Regla de baja confianza (P3).** Se conserva el umbral estricto de más del 40 % de subindicadores sin evidencia. Se propone contar los subindicadores aplicables en el denominador y excluir los no aplicables debidamente justificados. La distinción requiere aprobación porque puede modificar la evaluación de confianza.

Las tres propuestas están registradas como pendientes. No se aplicaron cambios sustantivos a las definiciones, escalas, rúbricas ni puntajes.

## Estado de los componentes

El ZIP del doughnut aprobado, la matriz, el heatmap y la composición comparativa se conservaron sin modificaciones. La propuesta visual de margen positivo dentro del anillo se registró por separado, sin sustituir la versión aprobada. El JSON mantiene íntegros los datos y umbrales originales del ZIP, incorpora los metadatos metodológicos y documenta los parámetros gráficos. Se verificó la validez del JSON Schema incluido y de su ejemplo de registro.

La integración a la web queda pendiente. 
