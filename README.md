# Comunidades energéticas · dispositivo de evaluación y apoyo a decisiones
**Versión de revisión 1.0 · diciembre de 2026.** Prototipo de investigación posdoctoral de Jorge Chemes. No publicado.

## Abrir y revisar

1. Descomprimir el ZIP conservando la estructura de directorios.
2. Abrir `index.html` con Firefox, Chrome, Edge o Safari modernos. No hace falta instalación, cuenta, red ni servidor. Los datos se cargan desde archivos JavaScript locales y las visualizaciones se generan en SVG. La navegación se resuelve en el mismo documento mediante fragmentos de URL; los enlaces directos y el historial no requieren configuración de servidor.
3. También se entrega una versión autónoma de archivo único `Comunidades_energeticas_revision.html`, que incorpora los mismos recursos de interfaz y datos. Es para revisión; el directorio modular es la versión destinada a mantenimiento.

## Contenidos

- **Inicio**: portada basada en la composición V2 aprobada, con doughnut PRIER 2026 y escala de margen interno.
- **Proyecto posdoctoral**: problema, objetivos, fundamentos, aplicaciones y referencias seleccionadas.
- **Modelo de evaluación**: modelo de ocho ejes, cuatro familias, tres índices, catálogo de 60 subindicadores y rúbricas, evidencia, alertas, variables contextuales, metodología y decisiones pendientes.
- **Aplicaciones demostrativas**: dos valoraciones preliminares de PRIER; 16 casos simulados separados, matriz de cuatro cuadrantes, heatmaps, perfiles de hasta cuatro configuraciones, trayectoria PRIER, filtros y exportaciones. Los perfiles se generan con la geometría con margen aprobada.

## Organización

| Ruta | Función |
|---|---|
| `index.html` | Contenidos, cuatro páginas y estructura semántica. |
| `assets/css/sitio.css` | Identidad visual (Lora, IBM Plex Sans, paleta, grillas y responsive). |
| `assets/js/calculos.js` | Cálculos de índices, umbrales y alertas. |
| `assets/js/doughnut.js` | Renderizador reutilizado de la variante aprobada con margen. |
| `assets/js/catalogo.js` | Fichas de indicadores, buscador y metodología, a partir de datos. |
| `assets/js/app.js` | Navegación, selección, exportaciones y coordinación entre componentes. |
| `assets/js/datos.js` | Datos compilados para funcionamiento local sin `fetch`. |
| `assets/js/componentes.js`, `runtime.js` | Componentes integrados a partir de los HTML originales, para ejecución aislada. |
| `data/` | JSON originales, CSV interoperables, esquema de registro. |
| `componentes/` | Originales aprobados intactos y variantes integradas; conservación de trazabilidad. |
| `documentacion/` | Decisiones aprobadas, referencia visual, adecuaciones y resultados de pruebas. |
| `scripts/preparar.py` | Regenera recursos locales desde JSON y componentes originales. |
| `scripts/verificar.cjs` | Pruebas de lógica, renderizado SVG estructural y eventos mediante DOM mínimo. |
| `scripts/empaquetar_revision.py` | Genera la versión HTML de archivo único para revisión. |

No se utilizan frameworks, CDNs, fuentes remotas, bases de datos, analítica, claves de API ni servicios externos. Los enlaces bibliográficos son externos y opcionales. Fuentes tipográficas incluidas con licencia OFL.

## Actualización futura

- Modificá contenidos académicos en `index.html`, estilos en `assets/css/sitio.css`, fichas y datos en `data/*.json`. Los archivos JSON son la fuente autoritativa; las copias compiladas no deben editarse directamente.
- Tras modificar datos, renderizador o componentes originales, ejecutar `python3 scripts/preparar.py` desde el directorio principal. El script vuelve a generar solo las copias compiladas, CSV y adaptaciones. Conservá los originales versionados.
- Ejecutar `node scripts/verificar.cjs` para comprobar cálculos, rutas y controles; ajustar las pruebas si la metodología cambia deliberadamente. El sitio como tal no necesita Python ni Node.
- Regenerar HTML autónomo: `python3 scripts/empaquetar_revision.py Comunidades_energeticas_revision.html`.
- Si se modifican rúbricas, umbrales, índices o procedimientos, documentar los cambios metodológicos antes de alterar el código.

## Publicación (posterior a la aprobación)

La versión modular tiene una entrada `index.html` en la raíz, recursos locales relativos y navegación sin rutas de servidor. Está preparada para alojamiento estático. En la etapa de publicación, comprobar las condiciones vigentes del proveedor elegido, crear el repositorio o espacio de alojamiento y subir `index.html`, `assets/` y, si se desea disponibilizar los datos y documentación pública, `data/`. La ejecución no depende de los archivos de archivo histórico ni de los scripts de desarrollo. Confirmar antes qué documentación y datos se harán públicos. No se creó repositorio, dirección pública ni despliegue en esta etapa.

## Estado científico y verificación

La investigación debe desarrollar, operacionalizar y validar los indicadores y el dispositivo. Los valores de PRIER son demostrativos preliminares suministrados y no cuentan en este paquete con fichas de evidencia desagregada. Los 16 casos simulados son ficticios; su forma institucional es contextual. Las decisiones P1–P3 están registradas como pendientes. La orientación gravitacional es estrictamente visual y no posee propiedades matemáticas, causales ni predictivas.

Se comprobaron 12 grupos de pruebas automatizadas, incluidos los 18 registros, los límites y faltantes, los 16 casos exactos, los 12 grupos de fichas, la navegación y los componentes. Se inspeccionó la imagen SVG del doughnut generado. En el entorno de ejecución no estaba disponible un navegador gráfico funcional; no se completó una comprobación visual integral en navegador real ni la ejecución de descargas por clic, que quedan para la revisión local. No se afirma que se hayan verificado navegadores o dispositivos reales específicos.
