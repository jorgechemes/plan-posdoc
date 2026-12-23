"""Edición de la prosa pública; los JSON metodológicos de origen se conservan."""
ZONAS=[
 (['Comunidad energética','robusta'],'Alto desarrollo del común y captura contenida. La robustez requiere revisar las alertas y validar las dimensiones.'),
 (['Desempeño alto con','tensiones de captura'],'Desarrollo del espacio común acompañado por riesgos de apropiación institucional, corporativa, tecnológica o discursiva.'),
 (['Desarrollo incipiente'],'Desarrollo bajo del espacio común y captura contenida. Requiere fortalecimiento socio-técnico e institucional.'),
 (['Captura alta','y baja comunidad'],'Bajo desarrollo del espacio común energético y alto riesgo de apropiación de recursos, decisiones y beneficios.'),
]
def aplicar(modelo,sim):
 m=modelo['metodologia']
 # Se revisan las contraposiciones discursivas y advertencias sin cambiar las condiciones de las rúbricas.
 edits={
 'sintesis.texto':'El instrumento distingue tres planos analíticos: el grado de construcción del espacio común energético, los riesgos de captura de transición corporativa y las variables contextuales para interpretar cada caso. Los dos primeros integran los índices; el tercero orienta la interpretación.',
 'sintesis.planos.2.funcion':'Sirven para la comparación, la interpretación y el control de sesgos; su tratamiento es contextual y separado de los índices.',
 'sintesis.terminologia_captura.1':'La captura de transición corporativa refiere a una racionalidad de gobierno de la transición que puede operar a través de empresas, plataformas, consultoras, programas públicos verticales, cooperativas burocratizadas, dispositivos financieros o discursos de innovación desvinculados del territorio.',
 'sintesis.introduccion_captura':'Las capturas expresan riesgos de desviación. La escala 1–5 va del riesgo muy bajo (1) a la captura dominante (5). El análisis examina tensiones estructurales de la transición energética.',
 'escalas.comun.niveles_de_rubrica.2.descripcion':'Medio / parcial. Implementación verificable de alcance limitado o dependiente.',
 'escalas.comun.niveles_de_rubrica.2.regla_decision':'Asignar ante avances reales en proceso de consolidación.',
 'escalas.captura.niveles_de_rubrica.0.descripcion':'Riesgo muy bajo. Evidencia de captura insignificante o controles efectivos.',
 'escalas.captura.niveles_de_rubrica.1.regla_decision':'Asignar ante dependencia parcial con contrapesos efectivos.',
 'dimensiones.PAR.ficha_metodologica.definicion_operativa':'Evalúa la participación sustantiva de los actores sociales destinatarios, usuarios, organizaciones territoriales o comunidades afectadas en el diagnóstico, diseño, decisión, implementación, operación y seguimiento del proyecto. El criterio central es su capacidad efectiva de incidencia.',
 'dimensiones.PAR.ficha_metodologica.precaucion_codificacion':'La calidad participativa se valora por la incidencia verificable de los actores en las decisiones. La cantidad de reuniones y el lenguaje comunitario aportan información contextual.',
 'dimensiones.PAR.rubrica.1.criterio_asignacion':'Participación informativa o consultiva débil. Reuniones o encuestas con incidencia difícil de verificar.',
 'dimensiones.PAR.rubrica.2.criterio_asignacion':'Participación parcial. Algunos actores inciden en el diagnóstico o el diseño; la operación y el seguimiento permanecen concentrados.',
 'dimensiones.GOB.ficha_metodologica.unidad_de_observacion':'Sistema de gobernanza efectivo del proyecto.',
 'dimensiones.GOB.ficha_metodologica.precaucion_codificacion':'Evaluar el ejercicio efectivo de la gobernanza democrática y la transparencia en cada forma institucional. Los documentos constituyen evidencia junto con sus prácticas de aplicación.',
 'dimensiones.GOB.rubrica.1.criterio_asignacion':'Gobernanza incipiente. Reglas formales o informales de difusión escasa o aplicación limitada.',
 'dimensiones.GOB.rubrica.2.criterio_asignacion':'Gobernanza parcial. Procedimientos y mecanismos de transparencia con límites de acceso o continuidad.',
 'dimensiones.GOB.rubrica.2.regla_decision':'Actas, reglamentos o reportes de comprensibilidad o regularidad limitada.',
 'dimensiones.COM.ficha_metodologica.precaucion_codificacion':'El control socio-técnico exige examinar la titularidad legal y la capacidad efectiva de decisión. La propiedad comunitaria puede coexistir con dependencia técnica; la propiedad pública puede contar con control social fuerte.',
 'dimensiones.COM.rubrica.1.criterio_asignacion':'Común energético incipiente. Discurso colectivo con reglas débiles de uso, propiedad o control.',
 'dimensiones.COM.rubrica.2.criterio_asignacion':'Control parcial. La comunidad accede a algunos beneficios o decisiones y ejerce un control limitado de activos, datos o excedentes.',
 'dimensiones.JUS.ficha_metodologica.precaucion_codificacion':'La justicia energética requiere evidencias específicas de inclusión y distribución, además de información sobre impacto ambiental y condiciones territoriales.',
 'dimensiones.JUS.rubrica.1.criterio_asignacion':'Inclusión declarativa. Se mencionan sectores vulnerables con mecanismos débiles o marginales.',
 'dimensiones.JUS.rubrica.2.criterio_asignacion':'Justicia parcial. Criterios o beneficios sociales de alcance limitado o sujetos a barreras persistentes.',
 'dimensiones.JUS.rubrica.2.regla_decision':'La evidencia muestra mejoras circunscriptas a algunos de los grupos relevantes.',
 'dimensiones.CAP.ficha_metodologica.definicion_operativa':'Evalúa la generación de conocimientos, habilidades, rutinas, actores y capacidades locales para comprender, operar, mantener, discutir y transformar el sistema energético. La apropiación socio-técnica supone que la comunidad desarrolla capacidades para orientar la tecnología que incorpora.',
 'dimensiones.CAP.ficha_metodologica.precaucion_codificacion':'Valorar la transferencia y apropiación local verificable de capacidades en los proyectos que cuentan con universidades o expertos.',
 'dimensiones.CAP.rubrica.1.criterio_asignacion':'Capacidades incipientes. Capacitaciones o materiales con impacto operativo o decisorio ausente.',
 'dimensiones.CAP.rubrica.1.regla_decision':'Comprensión parcial por parte de la comunidad, con operación y control a cargo de otros actores.',
 'dimensiones.VIA.ficha_metodologica.precaucion_codificacion':'La viabilidad económica se evalúa junto con la solidaridad, la accesibilidad, la reinversión y la distribución de beneficios. El retorno privado es una dimensión del contexto económico.',
 'dimensiones.VIA.rubrica.1.criterio_asignacion':'Viabilidad incipiente. Instalación o financiamiento inicial con planificación insuficiente de la continuidad.',
 'dimensiones.VIA.rubrica.2.criterio_asignacion':'Viabilidad parcial. Funcionamiento del sistema con debilidades técnicas, económicas o de mantenimiento.',
 'dimensiones.VIA.rubrica.4.regla_decision':'La sostenibilidad preserva la justicia y la participación.',
 'dimensiones.ARR.ficha_metodologica.definicion_operativa':'Evalúa la adecuación socio-ecológica de la intervención mediante su vínculo con problemas, recursos, conflictos, saberes, límites ambientales y trayectorias institucionales del territorio, incluida la reducción de emisiones.',
 'dimensiones.ARR.ficha_metodologica.precaucion_codificacion':'La articulación ecosocial de las tecnologías renovables exige adecuación territorial, gestión de impactos y vínculo con problemas locales.',
 'dimensiones.ARR.rubrica.1.regla_decision':'Se registran beneficios declarativos con escasa adecuación situada.',
 'dimensiones.ARR.rubrica.2.criterio_asignacion':'Adecuación parcial. Respuesta a algunos problemas locales con impactos o dimensiones pendientes de resolución.',
 'dimensiones.SUP.ficha_metodologica.definicion_operativa':'Evalúa los marcos normativos, alianzas, recursos institucionales y continuidad del proyecto, junto con su capacidad de acción frente a actores externos. La autonomía relativa es la capacidad situada para negociar, sostener y orientar el proyecto en relación con otros actores.',
 'dimensiones.SUP.ficha_metodologica.precaucion_codificacion':'Evaluar la calidad de las alianzas y su contribución a la autonomía y continuidad, así como las relaciones de dependencia que generan.',
 'dimensiones.SUP.subindicadores.4.que_observar':'Potencial de replicar aprendizajes mediante adaptaciones a las diferencias territoriales.',
 'dimensiones.SUP.rubrica.1.criterio_asignacion':'Soporte incipiente. Apoyos o permisos parciales con alta dependencia o incertidumbre.',
 'dimensiones.SUP.rubrica.2.regla_decision':'Continuidad posible, sujeta a incertidumbre.',
 'dimensiones.MER.ficha_metodologica.precaucion_codificacion':'Evaluar las condiciones de participación privada y financiamiento externo según su incidencia en las decisiones, los beneficios y la continuidad del proyecto.',
 'dimensiones.MER.rubrica.1.criterio_asignacion':'Riesgo bajo. Participación de actores privados o financiamiento externo con control de las decisiones y beneficios en manos de otros actores.',
 'dimensiones.INS.ficha_metodologica.precaucion_codificacion':'El criterio de captura institucional es la reducción de la agencia social. El soporte de recursos y estabilidad se evalúa en relación con la autonomía comunitaria.',
 'dimensiones.INS.subindicadores.4.que_observar':'Circulación de información restringida a instituciones, con acceso limitado de usuarios o comunidad.',
 'dimensiones.INS.rubrica.1.criterio_asignacion':'Riesgo bajo. Mediación institucional con participación y control social suficientes.',
 'dimensiones.INS.rubrica.2.regla_decision':'Reglas existentes con baja apropiación social.',
 'dimensiones.INS.rubrica.3.regla_decision':'Participación formal de la comunidad con poca incidencia.',
 'dimensiones.INS.rubrica.4.regla_decision':'La comunidad ocupa una posición de destinataria de la política, con agencia decisoria ausente.',
 'dimensiones.TEC.ficha_metodologica.precaucion_codificacion':'Evaluar la clausura tecnocrática, las relaciones de dependencia y la transferencia de capacidades en función de las condiciones de cada tecnología.',
 'dimensiones.TEC.rubrica.1.regla_decision':'Los proveedores permiten el aprendizaje y el control local.',
 'dimensiones.TEC.rubrica.4.regla_decision':'La continuidad del proyecto depende completamente del proveedor, la plataforma o el experto.',
 'dimensiones.DIS.ficha_metodologica.precaucion_codificacion':'Contrastar el contenido de la comunicación pública con las prácticas y los impactos verificables.',
 'dimensiones.DIS.subindicadores.4.que_observar':'El territorio se reduce a la localización de infraestructura; su participación en el diseño y el gobierno está ausente.',
 'dimensiones.DIS.rubrica.1.criterio_asignacion':'Riesgo bajo. Algunos desajustes narrativos en presencia de un vínculo territorial real.',
 'indices_sinteticos.BCC.nota':'El balance sintetiza la relación entre el común y la captura. La evaluación de robustez requiere examinar las dimensiones, sus déficits, excesos y alertas.',
 'reglas_calculo.texto_fuente.0.definicion_operativa':'Cada subindicador se puntúa de 1 a 5. Registrar NA y justificar su inaplicabilidad. Los datos faltantes conservan su condición de faltantes.',
 'reglas_calculo.texto_fuente.6.definicion_operativa':'Registrar una alerta crítica si participación, justicia, control socio-técnico o viabilidad tienen un puntaje inferior a 2,5. Examinar estas alertas junto al índice general.',
 'variables_contextuales.fundamento':'Las variables contextuales permiten comparar casos, identificar patrones e interpretar las diferencias de gobernanza y captura. La forma institucional y la tecnología se registran como características del contexto, separadas de los puntajes. La calidad democrática y comunitaria se evalúa mediante las dimensiones del instrumento.',
 'variables_contextuales.campos.0.uso_interpretativo':'Variable contextual para interpretar patrones de gobernanza y captura.',
 'variables_contextuales.campos.2.uso_interpretativo':'Identifica el arreglo normativo de cada caso como variable contextual.',
 'variables_contextuales.campos.4.uso_interpretativo':'Registrar la fase del proyecto para establecer la comparabilidad de los puntajes.',
 'variables_contextuales.campos.5.uso_interpretativo':'Registra la titularidad formal; el control efectivo se valora en los indicadores correspondientes.',
 'variables_contextuales.campos.7.uso_interpretativo':'Contextualiza el desempeño técnico mediante la potencia instalada. El grado de comunidad se evalúa por sus propios indicadores.',
 'protocolo.fundamento':'La comparabilidad entre evaluadores y proyectos requiere definiciones operativas, reglas de evidencia, codificación, revisión y documentación de desacuerdos.',
 'protocolo.niveles_confianza.1.definicion_operativa':'Evidencia razonable concentrada en un tipo de fuente o con limitaciones de actualización, acceso o contraste.',
 'protocolo.multiples_evaluadores.reglas_fuente.3':'Resolver las discrepancias mediante la revisión de evidencia y la precisión de la definición operacional.',
 'protocolo.multiples_evaluadores.reglas_fuente.5':'El índice conserva notas cualitativas. La cuantificación organiza la comparación y se integra al análisis socio-técnico de cada caso.',
 'protocolo.faltantes_y_no_aplicables.reglas_fuente.0':'Distinguir ausencia de evidencia y ausencia de la variable. Cuando falten registros o testimonios esperables, podrá asignarse un puntaje bajo con confianza baja, si la evidencia lo justifica.',
 'protocolo.faltantes_y_no_aplicables.reglas_fuente.1':'Usar NA exclusivamente para la inaplicabilidad justificada. Registrar como faltante la información inaccesible.',
 'protocolo.faltantes_y_no_aplicables.estados.1.descripcion':'Información insuficiente para asignar un puntaje. Conservar el estado faltante. Si la ausencia de registros esperables justifica un puntaje bajo, registrar la valoración con confianza baja y documentar la situación de evidencia.',
 'protocolo.faltantes_y_no_aplicables.estados.2.descripcion':'Inaplicabilidad justificada. La falta de acceso a información se registra por separado.',
 'alertas.0.interpretacion':'La alerta impide clasificar el proyecto como comunidad energética robusta.',
 'alertas.3.interpretacion':'El proyecto presenta riesgo de discontinuidad material o económica.',
 'glosario.5.definicion_operativa':'Generación distribuida con energías renovables. Su carácter comunitario se establece mediante los criterios de evaluación correspondientes.'
 }
 for path,value in edits.items():
  cur=m; keys=path.split('.')
  for key in keys[:-1]:cur=cur[int(key)] if isinstance(cur,list) else cur[key]
  if isinstance(cur,list):cur[int(keys[-1])]=value
  else:assert keys[-1] in cur,path;cur[keys[-1]]=value
 for k in ('comun','captura'):
  m['escalas'][k]['nota']='Los niveles de rúbrica se expresan de 1 a 5. Los promedios pueden producir valores decimales; los gráficos mantienen una escala continua.'
 for z,(labels,desc) in zip(sim['zonas'],ZONAS):
  z['etiqueta_grafica']=labels;z['interpretacion_fuente']=desc
 # Actualizar también las referencias de la matriz dentro del modelo público.
 def zones(obj):
  if isinstance(obj,dict):
   if obj.get('id') in {z['id'] for z in sim['zonas']} and 'etiqueta_grafica' in obj:
    z=next(z for z in sim['zonas'] if z['id']==obj['id'])
    obj['etiqueta_grafica']=z['etiqueta_grafica']
    if 'interpretacion_fuente' in obj:obj['interpretacion_fuente']=z['interpretacion_fuente']
   for v in obj.values():zones(v)
  elif isinstance(obj,list):
   for v in obj:zones(v)
 zones(modelo)
 # Descripciones de los casos hipotéticos: los puntajes y las condiciones se conservan.
 sim['casos'][2]['descripcion']='Gestión pública con control ciudadano, buena operación y barreras económicas para hogares vulnerables.'
 sim['casos'][7]['descripcion']='Grupo territorial con participación efectiva, control de activos y tecnología desplazado hacia terceros e inclusión todavía parcial.'
 modelo['revision']['decisiones_metodologicas_pendientes'][0]['fundamento']='El manual define la media de subindicadores válidos para los ejes internos y las rúbricas de las familias de captura. La fórmula de agregación dentro de cada familia requiere desarrollo metodológico.'


def componentes(name,src):
 if name=='simulados':
  src=src.replace('DEMOSTRACIÓN · CASOS SIMULADOS','16 CASOS FICTICIOS · SIMULACIÓN DIDÁCTICA')
  src=src.replace('"CASOS SIMULADOS",{"font-size":13,"font-weight":700,"letter-spacing":1.3,"text-anchor":"end",fill:P.muted}', '"16 CASOS FICTICIOS",{"font-size":21,"font-weight":700,"text-anchor":"end",fill:P.red}')
  src=src.replace('Los mismos casos simulados de la matriz. Ordená por cualquier indicador o seleccioná una fila.','Las 16 configuraciones son ficticias. Ordená por cualquier indicador o seleccioná una fila.')
  src=src.replace('Prototipo de investigación. Los 16 registros son simulaciones con puntajes consolidados ficticios, sin evidencia empírica. Los casos PRIER y los desarrollos previos se conservan por separado. La clasificación por agregados no certifica robustez; las alertas se evalúan por dimensión.','Las 16 configuraciones son ficticias, creadas para explicar el modelo preliminar. La aplicación a casos reales y su validación forman parte del plan posdoctoral. La lectura de los cuadrantes se complementa con el examen de alertas por dimensión.')
  src=src.replace('Los arcos son una orientación visual; no representan distancias evaluativas, fuerzas, trayectorias ni predicciones.','Los arcos cumplen una función exclusivamente visual de orientación hacia el horizonte deseable.')
  src=src.replace('Datos ficticios; el cuadrante favorable no certifica robustez. Alertas:', '16 configuraciones ficticias. La robustez requiere examinar las dimensiones. Alertas:')
  src=src.replace('Los índices se calculan sin redondeo intermedio. Los resultados simulados no corresponden a proyectos reales.','Cálculos con precisión completa. Las 16 configuraciones son ficticias y tienen finalidad didáctica.')
  src=src.replace('z.etiqueta_grafica.join(" · ")','z.etiqueta_grafica.join(" ")').replace('z.etiqueta_grafica.join(" / ")','z.etiqueta_grafica.join(" ")')
  src=src.replace('<p>${p.descripcion}</p>','<p class="quadrant-explanation"><strong>Lectura del cuadrante:</strong> ${z.interpretacion_fuente}</p><p>${p.descripcion}</p>')
  src=src.replace('class="footer note"','class="footer note simulation-footer"')
  src=src.replace('</head>','<style>.simulation-footer{font-size:16px!important;font-weight:600;color:#243e34!important;padding:13px 16px;background:#f8eee6;border-left:4px solid #a6531e}.top .status{font-size:17px!important;font-weight:700;color:#8c391e!important;background:#fbede0;padding:7px 10px}.quadrant-explanation{font-size:16px;color:#243e34}.profile-head .tag{font-size:15px!important;color:#8c391e!important;background:#f8eee6!important}</style></head>')
 if name=='trayectoria':
  src=src.replace('Base alcanzada · captura contenida','Comunidad energética robusta').replace('Base alcanzada · captura sobre el techo','Desempeño alto con tensiones de captura').replace('Bajo común · captura contenida','Desarrollo incipiente').replace('Bajo común · captura sobre el techo','Captura alta y baja comunidad')
  for old,new in [('["Bajo común","Captura sobre el techo"]','["Captura alta","y baja comunidad"]'),('["Base alcanzada","Captura sobre el techo"]','["Desempeño alto con","tensiones de captura"]'),('["Bajo común","Captura contenida"]','["Desarrollo incipiente"]'),('["Base alcanzada","Captura contenida"]','["Comunidad energética","robusta"]')]:src=src.replace(old,new)
  src=src.replace('La posición favorable de 2016 no acredita','Para evaluar la robustez en 2016 se requiere').replace('por sí sola una comunidad robusta.','revisar las alertas y validar la evidencia.')
  src=src.replace('"EVALUACIÓN PRELIMINAR",{"font-size":12','"VALORACIONES PRELIMINARES",{"font-size":17')
  src=src.replace('IEC ≥ 3: base alcanzada; ITC ≤ 3: captura contenida','IEC ≥ 3: base del común; ITC ≤ 3: captura contenida')
 if name=='heatprier':
  src=src.replace('La zona favorable no acredita por sí sola robustez comunitaria.','La robustez requiere examinar las alertas y validar la evidencia.')
  src=src.replace('"EVALUACIÓN PRELIMINAR",{"font-size":12','"VALORACIONES PRELIMINARES",{"font-size":17')
 return src
