let people = [
  { id: "persona-direccion", initials: "DG", name: "Direccion General", role: "Gobierno, decisiones, prioridades y control de gestion", area: "Direccion", responsibilities: ["Definir prioridades estrategicas", "Aprobar decisiones criticas", "Destrabar excepciones entre areas", "Controlar indicadores de gestion", "Definir responsables finales", "Validar cambios importantes de procesos", "Sostener ritmo de seguimiento semanal"] },
  { id: "persona-operaciones", initials: "OP", name: "Responsable de Operaciones", role: "Interpretacion del pedido, fabricas y disponibilidad", area: "Operaciones", responsibilities: ["Interpretar cada pedido cargado", "Derivar pedidos a Fabrica 1 o Fabrica 2", "Coordinar Fabrica 1 para platos de ducha", "Coordinar Fabrica 2 para receptaculos y baneras", "Definir fecha disponible para entrega", "Informar disponibilidad para que Administracion remita, facture y coordine envio"] },
  { id: "persona-comercial", initials: "CO", name: "Lider Comercial", role: "Clientes y presupuestos", area: "Comercial", responsibilities: ["Oportunidades", "Presupuestos", "Experiencia del cliente"] },
  { id: "persona-admin", initials: "AD", name: "Administracion", role: "Pedidos, cobranzas, remitos, fletes, controles y soporte contable", area: "Administracion", responsibilities: ["Cargar pedidos en el sistema", "Controlar pagos de facturas", "Emitir remitos", "Controlar entrega de productos", "Coordinar fletes", "Gestionar cobranzas", "Llevar responsabilidad contable operativa", "Chequear que Tactica este al dia con los Excels vigentes", "Controlar que se usen las versiones correctas de planillas"] },
  { id: "persona-contador", initials: "CT", name: "Contador", role: "Controles fiscales y requerimientos ARCA", area: "Contabilidad externa", responsibilities: ["Controlar cumplimiento ARCA", "Revisar facturacion y registraciones", "Validar documentacion impositiva", "Indicar ajustes contables", "Acompanar controles fiscales periodicos"] },
  { id: "persona-tecnica", initials: "DT", name: "Diseno Tecnico", role: "Planos y medidas", area: "Tecnica", responsibilities: ["Relevamiento", "Planos", "Aprobacion tecnica"] },
  { id: "persona-calidad", initials: "CA", name: "Control de Calidad", role: "Revision final", area: "Calidad", responsibilities: ["Checklist final", "Evidencias", "No conformidades"] }
];

let nodes = [
  { id: "persona-direccion", type: "persona", label: "Direccion", description: "Gobierna prioridades, decisiones, responsables e indicadores", owner: "Direccion General", next: "Definir tablero semanal de seguimiento", relations: ["rol-direccion-general", "proceso-decision-operativa", "proceso-seguimiento-gestion", "proceso-gobierno-procesos", "responsabilidad-prioridades", "responsabilidad-aprobaciones", "responsabilidad-destrabar-excepciones", "responsabilidad-indicadores", "responsabilidad-gobierno-documental", "documento-manual-operativo", "documento-tablero-direccion"] },
  { id: "persona-operaciones", type: "persona", label: "Operaciones", description: "Interpreta pedido, deriva a fabrica y confirma disponibilidad", owner: "Responsable de Operaciones", next: "Separar flujo Fabrica 1 / Fabrica 2 y aviso de listo", relations: ["rol-operaciones", "proceso-interpretacion-pedido", "proceso-produccion", "proceso-fabrica-1", "proceso-fabrica-2", "proceso-aviso-listo-fabrica", "proceso-disponibilidad-entrega", "responsabilidad-interpretar-pedido", "responsabilidad-clasificar-fabrica", "responsabilidad-fabrica-1", "responsabilidad-fabrica-2", "responsabilidad-aviso-listo", "responsabilidad-fecha-disponible", "documento-orden-produccion", "documento-checklist-calidad"] },
  { id: "persona-comercial", type: "persona", label: "Comercial", description: "Gestiona clientes", owner: "Lider Comercial", next: "Unificar plantilla de presupuesto", relations: ["rol-comercial", "proceso-venta-y-presupuesto", "responsabilidad-presupuesto", "documento-plantilla-presupuesto"] },
  { id: "persona-admin", type: "persona", label: "Administracion", description: "Carga, clasifica fabrica, comunica, remite, factura y coordina envio", owner: "Administracion", next: "Ordenar tablero de pedido -> fabrica -> listo -> remito/factura -> envio", relations: ["rol-administracion", "proceso-carga-pedido", "proceso-identificacion-fabrica", "proceso-comunicacion-fabrica", "proceso-cobranza", "proceso-remitos", "proceso-facturacion", "proceso-coordinacion-fletes", "proceso-control-entrega", "proceso-contabilidad-operativa", "proceso-control-excels-tactica", "responsabilidad-carga-pedidos", "responsabilidad-identificar-fabrica", "responsabilidad-comunicar-fabrica", "responsabilidad-control-pagos", "responsabilidad-emision-remitos", "responsabilidad-facturacion", "responsabilidad-coordinacion-fletes", "responsabilidad-control-entrega", "responsabilidad-contable", "responsabilidad-excels-vigentes", "documento-politica-cobranzas", "documento-procedimiento-remitos", "documento-planilla-fletes", "documento-registro-excels-vigentes", "documento-matriz-fabricas"] },
  { id: "persona-contador", type: "persona", label: "Contador", description: "Control fiscal, contable y requerimientos ARCA", owner: "Contador", next: "Definir calendario de controles ARCA", relations: ["rol-contador", "proceso-control-arca", "proceso-contabilidad-operativa", "responsabilidad-controles-arca", "responsabilidad-validacion-impositiva", "documento-calendario-arca", "documento-politica-cobranzas"] },
  { id: "rol-direccion-general", type: "rol", label: "Direccion general", description: "Gobierno, foco, aprobaciones e indicadores", owner: "Direccion", next: "Definir tablero de decisiones y responsables finales", relations: ["proceso-decision-operativa", "proceso-seguimiento-gestion", "proceso-gobierno-procesos", "responsabilidad-prioridades", "responsabilidad-aprobaciones", "responsabilidad-destrabar-excepciones", "responsabilidad-indicadores", "responsabilidad-gobierno-documental", "documento-manual-operativo", "documento-tablero-direccion"] },
  { id: "rol-operaciones", type: "rol", label: "Operaciones", description: "Pedido, Fabrica 1, Fabrica 2, disponibilidad y aviso listo", owner: "Operaciones", next: "Crear secuencia pedido -> fabrica correcta -> listo -> administracion", relations: ["proceso-interpretacion-pedido", "proceso-produccion", "proceso-fabrica-1", "proceso-fabrica-2", "proceso-aviso-listo-fabrica", "proceso-disponibilidad-entrega", "responsabilidad-interpretar-pedido", "responsabilidad-clasificar-fabrica", "responsabilidad-fabrica-1", "responsabilidad-fabrica-2", "responsabilidad-aviso-listo", "responsabilidad-fecha-disponible", "responsabilidad-entrega", "documento-orden-produccion", "documento-checklist-calidad", "documento-matriz-fabricas"] },
  { id: "rol-comercial", type: "rol", label: "Comercial", description: "Venta consultiva", owner: "Comercial", next: "Conectar codigos con presupuestos", relations: ["proceso-venta-y-presupuesto", "responsabilidad-presupuesto", "documento-plantilla-presupuesto"] },
  { id: "rol-administracion", type: "rol", label: "Administracion", description: "Pedidos, fabrica correcta, remitos, facturas, fletes y controles", owner: "Administracion", next: "Separar tablero por fabrica, estado de pedido y envio", relations: ["proceso-carga-pedido", "proceso-identificacion-fabrica", "proceso-comunicacion-fabrica", "proceso-cobranza", "proceso-remitos", "proceso-facturacion", "proceso-coordinacion-fletes", "proceso-control-entrega", "proceso-contabilidad-operativa", "proceso-control-excels-tactica", "responsabilidad-carga-pedidos", "responsabilidad-identificar-fabrica", "responsabilidad-comunicar-fabrica", "responsabilidad-control-pagos", "responsabilidad-emision-remitos", "responsabilidad-facturacion", "responsabilidad-coordinacion-fletes", "responsabilidad-control-entrega", "responsabilidad-contable", "responsabilidad-excels-vigentes", "documento-politica-cobranzas", "documento-procedimiento-remitos", "documento-planilla-fletes", "documento-registro-excels-vigentes", "documento-matriz-fabricas"] },
  { id: "rol-contador", type: "rol", label: "Contador", description: "Controles fiscales y ARCA", owner: "Contador", next: "Mapear controles obligatorios y frecuencia", relations: ["proceso-control-arca", "proceso-contabilidad-operativa", "responsabilidad-controles-arca", "responsabilidad-validacion-impositiva", "documento-calendario-arca"] },
  { id: "proceso-decision-operativa", type: "proceso", label: "Decision operativa", description: "Priorizar y destrabar", owner: "Direccion", next: "Crear ritual semanal", relations: ["responsabilidad-prioridades", "documento-manual-operativo"] },
  { id: "proceso-seguimiento-gestion", type: "proceso", label: "Seguimiento de gestion", description: "Revisar indicadores, pendientes y responsables", owner: "Direccion", next: "Definir tablero semanal de Direccion", relations: ["responsabilidad-indicadores", "responsabilidad-prioridades", "documento-tablero-direccion"] },
  { id: "proceso-gobierno-procesos", type: "proceso", label: "Gobierno de procesos", description: "Aprobar cambios y ordenar reglas de trabajo", owner: "Direccion", next: "Definir que cambios requieren aprobacion", relations: ["responsabilidad-aprobaciones", "responsabilidad-gobierno-documental", "responsabilidad-destrabar-excepciones", "documento-manual-operativo"] },
  { id: "proceso-venta-y-presupuesto", type: "proceso", label: "Venta y presupuesto", description: "Convertir solicitud", owner: "Comercial", next: "Documentar excepciones", relations: ["responsabilidad-presupuesto", "documento-plantilla-presupuesto"] },
  { id: "proceso-interpretacion-pedido", type: "proceso", label: "Interpretacion del pedido", description: "Leer el pedido y convertirlo en instruccion fabricable", owner: "Operaciones", next: "Definir campos obligatorios para evitar dudas", relations: ["responsabilidad-interpretar-pedido", "responsabilidad-fabricacion", "documento-orden-produccion"] },
  { id: "proceso-produccion", type: "proceso", label: "Produccion", description: "Fabricar segun pedido y fabrica asignada", owner: "Operaciones", next: "Separar avance por Fabrica 1 y Fabrica 2", relations: ["proceso-fabrica-1", "proceso-fabrica-2", "responsabilidad-fabricacion", "responsabilidad-fecha-disponible", "documento-orden-produccion", "documento-checklist-calidad", "documento-matriz-fabricas"] },
  { id: "proceso-fabrica-1", type: "proceso", label: "Fabrica 1", description: "Prototipo para platos de ducha", owner: "Operaciones", next: "Definir capacidad y responsable de aviso listo", relations: ["responsabilidad-fabrica-1", "responsabilidad-aviso-listo", "documento-orden-produccion", "documento-matriz-fabricas"] },
  { id: "proceso-fabrica-2", type: "proceso", label: "Fabrica 2", description: "Prototipo para receptaculos y baneras", owner: "Operaciones", next: "Definir capacidad y responsable de aviso listo", relations: ["responsabilidad-fabrica-2", "responsabilidad-aviso-listo", "documento-orden-produccion", "documento-matriz-fabricas"] },
  { id: "proceso-aviso-listo-fabrica", type: "proceso", label: "Aviso listo fabrica", description: "La fabrica comunica que el pedido esta listo", owner: "Operaciones", next: "Avisar a Administracion para remitir, facturar y coordinar envio", relations: ["responsabilidad-aviso-listo", "responsabilidad-emision-remitos", "responsabilidad-facturacion", "responsabilidad-coordinacion-fletes", "documento-planilla-fletes"] },
  { id: "proceso-disponibilidad-entrega", type: "proceso", label: "Disponibilidad para entrega", description: "Informar dia disponible para que el flete retire o entregue", owner: "Operaciones", next: "Crear aviso automatico a Administracion", relations: ["responsabilidad-fecha-disponible", "responsabilidad-coordinacion-fletes", "documento-planilla-fletes"] },
  { id: "proceso-carga-pedido", type: "proceso", label: "Carga de pedidos", description: "Registrar pedido con datos completos para operar", owner: "Administracion", next: "Identificar si corresponde a Fabrica 1 o Fabrica 2", relations: ["responsabilidad-carga-pedidos", "responsabilidad-identificar-fabrica", "responsabilidad-interpretar-pedido", "documento-manual-operativo", "documento-matriz-fabricas"] },
  { id: "proceso-identificacion-fabrica", type: "proceso", label: "Identificacion de fabrica", description: "Definir si el pedido es Fabrica 1 o Fabrica 2", owner: "Administracion", next: "Comunicar pedido a la fabrica correcta", relations: ["responsabilidad-identificar-fabrica", "responsabilidad-comunicar-fabrica", "proceso-fabrica-1", "proceso-fabrica-2", "documento-matriz-fabricas"] },
  { id: "proceso-comunicacion-fabrica", type: "proceso", label: "Comunicacion a fabrica", description: "Administracion comunica el pedido a la fabrica asignada", owner: "Administracion", next: "Esperar aviso de fabrica cuando este listo", relations: ["responsabilidad-comunicar-fabrica", "responsabilidad-fabrica-1", "responsabilidad-fabrica-2", "responsabilidad-aviso-listo", "documento-orden-produccion"] },
  { id: "proceso-cobranza", type: "proceso", label: "Control de pagos", description: "Controlar pagos de facturas y estado de cobro", owner: "Administracion", next: "Definir alertas de atraso", relations: ["responsabilidad-control-pagos", "responsabilidad-factura", "documento-politica-cobranzas"] },
  { id: "proceso-remitos", type: "proceso", label: "Emision de remitos", description: "Emitir remito correcto para salida de producto", owner: "Administracion", next: "Relacionar remito con pedido y entrega", relations: ["responsabilidad-emision-remitos", "responsabilidad-control-entrega", "documento-procedimiento-remitos"] },
  { id: "proceso-facturacion", type: "proceso", label: "Facturacion", description: "Facturar el pedido listo antes o junto al envio", owner: "Administracion", next: "Cruzar factura con remito y envio", relations: ["responsabilidad-facturacion", "responsabilidad-control-pagos", "documento-politica-cobranzas"] },
  { id: "proceso-coordinacion-fletes", type: "proceso", label: "Coordinacion de fletes", description: "Coordinar retiro o entrega segun disponibilidad informada", owner: "Administracion", next: "Armar agenda visible de fletes", relations: ["responsabilidad-coordinacion-fletes", "responsabilidad-fecha-disponible", "documento-planilla-fletes"] },
  { id: "proceso-control-entrega", type: "proceso", label: "Control de entrega", description: "Verificar que el producto salga y llegue correctamente", owner: "Administracion", next: "Definir evidencia de entrega", relations: ["responsabilidad-control-entrega", "responsabilidad-emision-remitos", "documento-procedimiento-remitos"] },
  { id: "proceso-contabilidad-operativa", type: "proceso", label: "Responsabilidad contable", description: "Ordenar registraciones y soporte contable", owner: "Administracion", next: "Definir que se eleva al Contador y cuando", relations: ["responsabilidad-contable", "responsabilidad-validacion-impositiva", "documento-politica-cobranzas", "documento-calendario-arca"] },
  { id: "proceso-control-excels-tactica", type: "proceso", label: "Control Excels Tactica", description: "Chequear que Tactica trabaje con Excels vigentes", owner: "Administracion", next: "Crear registro de versiones vigentes", relations: ["responsabilidad-excels-vigentes", "documento-registro-excels-vigentes"] },
  { id: "proceso-control-arca", type: "proceso", label: "Controles ARCA", description: "Revisar obligaciones fiscales y requerimientos", owner: "Contador", next: "Crear calendario de vencimientos y controles", relations: ["responsabilidad-controles-arca", "responsabilidad-validacion-impositiva", "documento-calendario-arca"] },
  { id: "responsabilidad-prioridades", type: "responsabilidad", label: "Prioridades", description: "Define siguiente paso", owner: "Direccion", next: "Publicar decisiones abiertas", relations: ["documento-manual-operativo"] },
  { id: "responsabilidad-aprobaciones", type: "responsabilidad", label: "Aprobaciones criticas", description: "Autorizar cambios, excepciones y decisiones sensibles", owner: "Direccion", next: "Listar aprobaciones que no se delegan", relations: ["documento-manual-operativo"] },
  { id: "responsabilidad-destrabar-excepciones", type: "responsabilidad", label: "Destrabar excepciones", description: "Resolver bloqueos entre areas o casos fuera de regla", owner: "Direccion", next: "Crear criterio para escalar casos", relations: ["documento-manual-operativo"] },
  { id: "responsabilidad-indicadores", type: "responsabilidad", label: "Indicadores de gestion", description: "Controlar metricas, pendientes y cumplimiento", owner: "Direccion", next: "Definir indicadores semanales", relations: ["documento-tablero-direccion"] },
  { id: "responsabilidad-gobierno-documental", type: "responsabilidad", label: "Gobierno documental", description: "Validar reglas y documentos maestros", owner: "Direccion", next: "Definir responsables de actualizacion", relations: ["documento-manual-operativo", "documento-tablero-direccion"] },
  { id: "responsabilidad-presupuesto", type: "responsabilidad", label: "Presupuesto", description: "Cotiza y registra", owner: "Comercial", next: "Aprobar plantilla final", relations: ["documento-plantilla-presupuesto"] },
  { id: "responsabilidad-interpretar-pedido", type: "responsabilidad", label: "Interpretar pedido", description: "Entender lo pedido antes de fabricar", owner: "Operaciones", next: "Crear checklist de interpretacion", relations: ["documento-orden-produccion"] },
  { id: "responsabilidad-clasificar-fabrica", type: "responsabilidad", label: "Clasificar fabrica", description: "Validar si el pedido corresponde a Fabrica 1 o Fabrica 2", owner: "Operaciones", next: "Cruzar clasificacion con Administracion", relations: ["documento-matriz-fabricas"] },
  { id: "responsabilidad-fabricacion", type: "responsabilidad", label: "Fabricacion", description: "Producir segun pedido validado", owner: "Operaciones", next: "Registrar avance por fabrica", relations: ["documento-orden-produccion", "documento-checklist-calidad", "documento-matriz-fabricas"] },
  { id: "responsabilidad-fabrica-1", type: "responsabilidad", label: "Fabrica 1: platos de ducha", description: "Fabricar pedidos de platos de ducha", owner: "Operaciones", next: "Avisar listo a Administracion", relations: ["documento-orden-produccion", "documento-matriz-fabricas"] },
  { id: "responsabilidad-fabrica-2", type: "responsabilidad", label: "Fabrica 2: receptaculos y baneras", description: "Fabricar pedidos de receptaculos y baneras", owner: "Operaciones", next: "Avisar listo a Administracion", relations: ["documento-orden-produccion", "documento-matriz-fabricas"] },
  { id: "responsabilidad-aviso-listo", type: "responsabilidad", label: "Aviso de pedido listo", description: "La fabrica comunica que el pedido esta listo", owner: "Operaciones", next: "Administracion remite, factura y coordina envio", relations: ["documento-planilla-fletes", "documento-procedimiento-remitos"] },
  { id: "responsabilidad-fecha-disponible", type: "responsabilidad", label: "Fecha disponible", description: "Informar cuando el producto queda listo para flete", owner: "Operaciones", next: "Definir aviso a Administracion", relations: ["documento-planilla-fletes"] },
  { id: "responsabilidad-entrega", type: "responsabilidad", label: "Entrega operativa", description: "Cumplir fecha final y resolver desvio operativo", owner: "Operaciones", next: "Asignar responsable por obra", relations: ["documento-checklist-calidad"] },
  { id: "responsabilidad-carga-pedidos", type: "responsabilidad", label: "Carga de pedidos", description: "Ingresar pedido con informacion completa", owner: "Administracion", next: "Definir campos obligatorios", relations: ["documento-manual-operativo"] },
  { id: "responsabilidad-identificar-fabrica", type: "responsabilidad", label: "Identificar fabrica", description: "Definir si el pedido va a Fabrica 1 o Fabrica 2", owner: "Administracion", next: "Comunicar pedido a fabrica correspondiente", relations: ["documento-matriz-fabricas"] },
  { id: "responsabilidad-comunicar-fabrica", type: "responsabilidad", label: "Comunicar a fabrica", description: "Enviar pedido clasificado a Fabrica 1 o Fabrica 2", owner: "Administracion", next: "Esperar aviso de listo para remitir y facturar", relations: ["documento-orden-produccion", "documento-matriz-fabricas"] },
  { id: "responsabilidad-control-pagos", type: "responsabilidad", label: "Control de pagos", description: "Controlar pagos de facturas y saldos", owner: "Administracion", next: "Crear vista por estado de cobro", relations: ["documento-politica-cobranzas"] },
  { id: "responsabilidad-emision-remitos", type: "responsabilidad", label: "Emision de remitos", description: "Emitir documentacion de salida", owner: "Administracion", next: "Conectar remito con entrega", relations: ["documento-procedimiento-remitos"] },
  { id: "responsabilidad-facturacion", type: "responsabilidad", label: "Facturacion", description: "Facturar pedido listo y vincularlo con remito/envio", owner: "Administracion", next: "Controlar pago y documentacion", relations: ["documento-politica-cobranzas", "documento-procedimiento-remitos"] },
  { id: "responsabilidad-coordinacion-fletes", type: "responsabilidad", label: "Coordinacion de fletes", description: "Coordinar flete cuando Operaciones informa disponibilidad", owner: "Administracion", next: "Armar agenda diaria de fletes", relations: ["documento-planilla-fletes"] },
  { id: "responsabilidad-control-entrega", type: "responsabilidad", label: "Control de entrega", description: "Confirmar salida y entrega del producto", owner: "Administracion", next: "Definir evidencia de entrega", relations: ["documento-procedimiento-remitos", "documento-planilla-fletes"] },
  { id: "responsabilidad-contable", type: "responsabilidad", label: "Responsabilidad contable", description: "Ordenar informacion contable operativa", owner: "Administracion", next: "Definir paquete mensual para Contador", relations: ["documento-calendario-arca", "documento-politica-cobranzas"] },
  { id: "responsabilidad-excels-vigentes", type: "responsabilidad", label: "Excels vigentes de Tactica", description: "Chequear que Tactica este al dia con las planillas correctas", owner: "Administracion", next: "Armar registro de version vigente por archivo", relations: ["documento-registro-excels-vigentes"] },
  { id: "responsabilidad-factura", type: "responsabilidad", label: "Factura", description: "Documenta cobro", owner: "Administracion", next: "Cruzar factura con entrega", relations: ["documento-politica-cobranzas"] },
  { id: "responsabilidad-controles-arca", type: "responsabilidad", label: "Controles ARCA", description: "Revisar cumplimiento fiscal requerido", owner: "Contador", next: "Definir frecuencia de revision", relations: ["documento-calendario-arca"] },
  { id: "responsabilidad-validacion-impositiva", type: "responsabilidad", label: "Validacion impositiva", description: "Validar facturacion, registraciones y documentacion fiscal", owner: "Contador", next: "Listar controles obligatorios", relations: ["documento-calendario-arca", "documento-politica-cobranzas"] },
  { id: "documento-manual-operativo", type: "documento", label: "Manual operativo", description: "Como funciona Aquaglass", owner: "Direccion", next: "Completar capitulo de roles", relations: [] },
  { id: "documento-tablero-direccion", type: "documento", label: "Tablero Direccion", description: "Indicadores, decisiones y responsables finales", owner: "Direccion", next: "Definir formato semanal", relations: [] },
  { id: "documento-plantilla-presupuesto", type: "documento", label: "Plantilla presupuesto", description: "Formato comercial", owner: "Comercial", next: "Subir version oficial", relations: [] },
  { id: "documento-orden-produccion", type: "documento", label: "Orden de produccion", description: "Instruccion fabricable del pedido", owner: "Operaciones", next: "Definir formato unico", relations: [] },
  { id: "documento-matriz-fabricas", type: "documento", label: "Matriz Fabrica 1 / Fabrica 2", description: "Regla para derivar platos de ducha, receptaculos y baneras", owner: "Administracion", next: "Definir criterios por tipo de producto", relations: [] },
  { id: "documento-checklist-calidad", type: "documento", label: "Checklist calidad", description: "Control final", owner: "Calidad", next: "Agregar evidencia fotografica", relations: [] },
  { id: "documento-politica-cobranzas", type: "documento", label: "Politica cobranzas", description: "Reglas administrativas", owner: "Administracion", next: "Definir responsables por atraso", relations: [] },
  { id: "documento-procedimiento-remitos", type: "documento", label: "Procedimiento de remitos", description: "Como emitir y controlar remitos", owner: "Administracion", next: "Documentar casos especiales", relations: [] },
  { id: "documento-planilla-fletes", type: "documento", label: "Planilla de fletes", description: "Agenda de entrega y retiro", owner: "Administracion", next: "Unificar con disponibilidad de Operaciones", relations: [] },
  { id: "documento-calendario-arca", type: "documento", label: "Calendario ARCA", description: "Vencimientos y controles fiscales", owner: "Contador", next: "Cargar frecuencia de revision", relations: [] },
  { id: "documento-registro-excels-vigentes", type: "documento", label: "Registro Excels vigentes", description: "Version correcta de cada Excel usado por Tactica", owner: "Administracion", next: "Listar archivos y responsables", relations: [] }
];

let selectedNodeId = nodes[0].id;
let mapFullscreen = false;
let selectedScheduleId = "";
let selectedScheduleOwner = "";
let dayMapFullscreen = false;

const weekDays = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"];
const scheduleHours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
const weeklyResponsibilities = [
  { id: "carga-pedidos", label: "Carga de pedidos", owner: "Administracion", days: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"], start: "08:00", end: "09:00", note: "Acorde al pedido. Se revisa todos los dias." },
  { id: "identificar-fabrica", label: "Identificar Fabrica 1 / Fabrica 2", owner: "Administracion", days: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"], start: "09:00", end: "09:30", note: "Clasifica el pedido: platos de ducha a Fabrica 1, receptaculos y baneras a Fabrica 2." },
  { id: "comunicar-fabrica", label: "Comunicar pedido a fabrica", owner: "Administracion", days: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"], start: "09:30", end: "10:00", note: "Envia el pedido clasificado a la fabrica correspondiente." },
  { id: "emision-remitos", label: "Emision de remitos", owner: "Administracion", days: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"], start: "13:00", end: "14:00", note: "Cuando fabrica avisa listo, Administracion remite la salida." },
  { id: "facturacion-pedido", label: "Facturacion", owner: "Administracion", days: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"], start: "14:00", end: "15:00", note: "Factura el pedido listo y lo vincula con remito/envio." },
  { id: "control-pagos", label: "Control de pagos", owner: "Administracion", days: ["Martes", "Jueves"], start: "10:00", end: "11:00", note: "Revision de facturas, pagos y saldos." },
  { id: "coordinacion-fletes", label: "Coordinacion de fletes", owner: "Administracion", days: ["Martes"], start: "15:00", end: "16:00", note: "Coordina envio despues del aviso listo, remito y factura." },
  { id: "control-entregas", label: "Control de entregas", owner: "Administracion", days: ["Martes", "Viernes"], start: "12:00", end: "13:00", note: "Verifica salida, entrega y evidencia." },
  { id: "responsabilidad-contable", label: "Responsabilidad contable", owner: "Administracion", days: ["Viernes"], start: "14:00", end: "15:00", note: "Ordena soporte contable y paquete para Contador." },
  { id: "control-excels-tactica", label: "Control Excels Tactica", owner: "Administracion", days: ["Lunes", "Miercoles", "Viernes"], start: "15:00", end: "16:00", note: "Chequea que Tactica use Excels vigentes." },
  { id: "interpretar-pedido", label: "Interpretar pedido", owner: "Operaciones", days: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"], start: "08:30", end: "09:30", note: "Se activa segun pedidos cargados." },
  { id: "fabrica-1", label: "Fabrica 1: platos de ducha", owner: "Operaciones", days: ["Lunes", "Martes", "Miercoles", "Jueves"], start: "10:00", end: "12:00", note: "Prototipo para pedidos de platos de ducha." },
  { id: "fabrica-2", label: "Fabrica 2: receptaculos y baneras", owner: "Operaciones", days: ["Lunes", "Martes", "Miercoles", "Jueves"], start: "12:00", end: "14:00", note: "Prototipo para pedidos de receptaculos y baneras." },
  { id: "fabricacion", label: "Seguimiento de fabricacion", owner: "Operaciones", days: ["Lunes", "Martes", "Miercoles", "Jueves"], start: "14:00", end: "15:00", note: "Controla avance de Fabrica 1 y Fabrica 2." },
  { id: "aviso-listo", label: "Aviso listo a Administracion", owner: "Operaciones", days: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes"], start: "15:00", end: "16:00", note: "La fabrica comunica que el pedido esta listo para remitir, facturar y enviar." },
  { id: "fecha-disponible", label: "Fecha disponible para flete", owner: "Operaciones", days: ["Martes", "Jueves"], start: "16:00", end: "17:00", note: "Informa disponibilidad a Administracion." },
  { id: "prioridades", label: "Prioridades y decisiones", owner: "Direccion", days: ["Lunes"], start: "08:00", end: "09:00", note: "Ordena foco semanal y bloqueos." },
  { id: "indicadores", label: "Indicadores de gestion", owner: "Direccion", days: ["Viernes"], start: "16:00", end: "17:00", note: "Revision de cumplimiento y pendientes." },
  { id: "controles-arca", label: "Controles ARCA", owner: "Contador", days: ["Miercoles"], start: "09:00", end: "10:30", note: "Ejemplo de control fiscal semanal." },
  { id: "validacion-impositiva", label: "Validacion impositiva", owner: "Contador", days: ["Viernes"], start: "11:00", end: "12:00", note: "Revision de facturacion y registraciones." },
  { id: "presupuesto", label: "Presupuestos", owner: "Comercial", days: ["Lunes", "Miercoles", "Jueves"], start: "13:00", end: "14:00", note: "Seguimiento comercial y formato de presupuesto." },
  { id: "checklist-calidad", label: "Checklist calidad", owner: "Calidad", days: ["Martes", "Jueves"], start: "14:00", end: "15:00", note: "Control final de productos listos." }
];

const slug = value => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const byId = id => nodes.find(node => node.id === id);

function renderPeople() {
  const peopleGrid = document.querySelector("#peopleGrid");
  peopleGrid.innerHTML = people.map((person, index) => `
    <article class="people-card" data-search="${person.name} ${person.role} ${person.area} ${person.responsibilities.join(" ")}">
      <div class="person-top">
        <div class="person-main">
          <span class="avatar">${person.initials}</span>
          <div><h3>${person.name}</h3><small>${person.role}</small></div>
        </div>
        <button class="text-action" data-edit-person="${index}">Editar</button>
      </div>
      <span class="area-tag">${person.area}</span>
      <ul>${person.responsibilities.map(item => `<li>${item}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function relatedToSelected(node) {
  const selected = byId(selectedNodeId);
  if (!selected) return false;
  return node.id === selected.id || selected.relations.includes(node.id) || node.relations.includes(selected.id);
}

function renderMap() {
  document.querySelectorAll(".map-lane").forEach(lane => {
    const title = lane.querySelector("h3").outerHTML;
    lane.innerHTML = title;
  });

  nodes.forEach(node => {
    const lane = document.querySelector(`.map-lane[data-type="${node.type}"]`);
    const item = document.createElement("button");
    item.className = "map-node";
    item.type = "button";
    item.dataset.id = node.id;
    item.dataset.search = `${node.label} ${node.description} ${node.owner} ${node.next}`;
    item.innerHTML = `<b>${node.label}</b><span>${node.description}</span><small>Resp: ${node.owner}</small><small>Prox: ${node.next}</small>`;
    const isActive = node.id === selectedNodeId;
    const isRelated = selectedNodeId && relatedToSelected(node);
    item.classList.toggle("active", isActive);
    item.classList.toggle("related", isRelated && !isActive);
    item.classList.toggle("dim", selectedNodeId && !isRelated);
    item.addEventListener("click", () => selectNode(node.id));
    lane.appendChild(item);
  });

  renderRelationOptions();
  drawLines();
}

function renderDayMap() {
  const grid = document.querySelector("#dayMapGrid");
  const visibleResponsibilities = selectedScheduleOwner
    ? weeklyResponsibilities.filter(item => item.owner === selectedScheduleOwner)
    : weeklyResponsibilities;

  grid.innerHTML = weekDays.map(day => {
    const tasks = visibleResponsibilities
      .filter(item => item.days.includes(day))
      .sort((a, b) => a.start.localeCompare(b.start));
    return `
      <div class="day-lane" data-day="${day}">
        <h3>${day}</h3>
        <div class="day-hours">
          ${scheduleHours.map(hour => {
            const slotTasks = tasks.filter(task => task.start >= hour && task.start < nextHour(hour));
            return `
              <div class="hour-row">
                <span class="hour-label">${hour}</span>
                <div class="hour-items">
                  ${slotTasks.length ? slotTasks.map(renderDayTask).join("") : `<span class="empty-slot">Sin tarea asignada</span>`}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll("[data-schedule-id]").forEach(button => {
    button.addEventListener("click", () => selectSchedule(button.dataset.scheduleId));
  });
}

function nextHour(hour) {
  const next = Number(hour.slice(0, 2)) + 1;
  return `${String(next).padStart(2, "0")}:00`;
}

function renderDayTask(task) {
  const isActive = selectedScheduleId === task.id;
  const isRelated = selectedScheduleId && task.id === selectedScheduleId;
  const className = [
    "day-task",
    isActive ? "active" : "",
    isRelated && !isActive ? "related" : "",
    selectedScheduleId && !isRelated ? "dim" : ""
  ].filter(Boolean).join(" ");

  return `<button class="${className}" type="button" data-schedule-id="${task.id}" data-search="${task.label} ${task.owner} ${task.note} ${task.days.join(" ")} ${task.start} ${task.end}"><b>${task.start} - ${task.end}</b><strong>${task.label}</strong><span>${task.note}</span><small>Resp: ${task.owner}</small><small>Frecuencia: ${task.days.join(", ")}</small></button>`;
}

function selectSchedule(id) {
  selectedScheduleId = selectedScheduleId === id ? "" : id;
  const task = weeklyResponsibilities.find(item => item.id === id);
  const ownerText = selectedScheduleOwner ? ` de ${selectedScheduleOwner}` : "";
  document.querySelector("#dayMapTitle").textContent = selectedScheduleId && task ? task.label : `Semana${ownerText}`;
  document.querySelector("#dayMapDescription").textContent = selectedScheduleId && task
    ? `${task.owner}: ${task.note} Horario: ${task.start} a ${task.end}. Dias: ${task.days.join(", ")}.`
    : `Selecciona una responsabilidad para ver en que dias se repite. ${selectedScheduleOwner ? "Estas viendo la semana de " + selectedScheduleOwner + "." : "Primero podes elegir una persona."}`;
  renderDayMap();
}

function renderDayOwnerFilter() {
  const preferredOrder = ["Direccion", "Operaciones", "Comercial", "Administracion", "Contador", "Calidad"];
  const owners = [...new Set(weeklyResponsibilities.map(item => item.owner))]
    .sort((a, b) => preferredOrder.indexOf(a) - preferredOrder.indexOf(b));
  const select = document.querySelector("#dayOwnerFilter");
  select.innerHTML = `<option value="">Todas las personas</option>${owners.map(owner => `<option value="${owner}">${owner}</option>`).join("")}`;
}

function selectScheduleOwner(owner) {
  selectedScheduleOwner = owner;
  selectedScheduleId = "";
  document.querySelector("#dayMapTitle").textContent = owner ? `Semana de ${owner}` : "Semana de todas las personas";
  document.querySelector("#dayMapDescription").textContent = owner
    ? `Estas viendo todas las responsabilidades asignadas a ${owner} durante la semana. Selecciona una tarjeta para resaltar su repeticion.`
    : "Selecciona una persona para ver todas las responsabilidades que tiene durante la semana.";
  renderDayMap();
}

function renderRelationOptions() {
  const relationSelect = document.querySelector("#nodeRelations");
  relationSelect.innerHTML = nodes
    .filter(node => node.id !== selectedNodeId)
    .map(node => `<option value="${node.id}">${node.type}: ${node.label}</option>`)
    .join("");
}

function selectNode(id) {
  selectedNodeId = id;
  const node = byId(id);
  document.querySelector("#editorTitle").textContent = node.label;
  document.querySelector("#nodeType").value = node.type;
  document.querySelector("#nodeLabel").value = node.label;
  document.querySelector("#nodeDescription").value = node.description;
  document.querySelector("#nodeOwner").value = node.owner;
  document.querySelector("#nodeNext").value = node.next;
  renderMap();
  [...document.querySelector("#nodeRelations").options].forEach(option => {
    option.selected = node.relations.includes(option.value);
  });
}

function drawLines() {
  const svg = document.querySelector("#relationLines");
  const canvas = document.querySelector("#mapCanvas");
  const selectedEl = document.querySelector(`.map-node[data-id="${selectedNodeId}"]`);
  const selected = byId(selectedNodeId);
  svg.innerHTML = "";
  if (!selectedEl || !selected) return;

  const canvasBox = canvas.getBoundingClientRect();
  const fromBox = selectedEl.getBoundingClientRect();
  const fromX = fromBox.left + fromBox.width / 2 - canvasBox.left + canvas.scrollLeft;
  const fromY = fromBox.top + fromBox.height / 2 - canvasBox.top + canvas.scrollTop;

  selected.relations.forEach(id => {
    const target = document.querySelector(`.map-node[data-id="${id}"]`);
    if (!target) return;
    const toBox = target.getBoundingClientRect();
    const toX = toBox.left + toBox.width / 2 - canvasBox.left + canvas.scrollLeft;
    const toY = toBox.top + toBox.height / 2 - canvasBox.top + canvas.scrollTop;
    const midX = (fromX + toX) / 2;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${fromX} ${fromY} C ${midX} ${fromY}, ${midX} ${toY}, ${toX} ${toY}`);
    svg.appendChild(path);
  });
}

function saveSelectedNode(event) {
  event.preventDefault();
  const node = byId(selectedNodeId);
  node.type = document.querySelector("#nodeType").value;
  node.label = document.querySelector("#nodeLabel").value.trim() || "Sin nombre";
  node.description = document.querySelector("#nodeDescription").value.trim();
  node.owner = document.querySelector("#nodeOwner").value.trim();
  node.next = document.querySelector("#nodeNext").value.trim();
  node.relations = [...document.querySelector("#nodeRelations").selectedOptions].map(option => option.value);
  selectNode(node.id);
}

function addNode() {
  const type = "proceso";
  const label = "Nuevo nodo";
  const id = `${type}-${slug(label)}-${Date.now().toString().slice(-4)}`;
  nodes.push({ id, type, label, description: "Describe que representa", owner: "Sin responsable", next: "Definir siguiente paso", relations: [] });
  selectNode(id);
}

function deleteNode() {
  if (nodes.length <= 1) return;
  nodes = nodes.filter(node => node.id !== selectedNodeId);
  nodes.forEach(node => {
    node.relations = node.relations.filter(id => id !== selectedNodeId);
  });
  selectNode(nodes[0].id);
}

async function setMapFullscreen(active) {
  mapFullscreen = active;
  if (active && dayMapFullscreen) {
    dayMapFullscreen = false;
    document.body.classList.remove("day-map-fullscreen");
    document.querySelector("#fullscreenDayMapBtn").textContent = "Pantalla completa";
  }
  document.body.classList.toggle("map-fullscreen", mapFullscreen);
  document.querySelector("#fullscreenMapBtn").textContent = mapFullscreen ? "Salir pantalla completa" : "Pantalla completa";

  if (mapFullscreen && document.documentElement.requestFullscreen) {
    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      // El modo web fijo queda activo aunque el navegador no permita fullscreen real.
    }
  }

  if (!mapFullscreen && document.fullscreenElement && document.exitFullscreen) {
    try {
      await document.exitFullscreen();
    } catch (error) {
      // Si el navegador ya salio del modo real, solo mantenemos el estado visual.
    }
  }

  requestAnimationFrame(drawLines);
}

async function setDayMapFullscreen(active) {
  dayMapFullscreen = active;
  if (active && mapFullscreen) {
    mapFullscreen = false;
    document.body.classList.remove("map-fullscreen");
    document.querySelector("#fullscreenMapBtn").textContent = "Pantalla completa";
  }
  document.body.classList.toggle("day-map-fullscreen", dayMapFullscreen);
  document.querySelector("#fullscreenDayMapBtn").textContent = dayMapFullscreen ? "Salir pantalla completa" : "Pantalla completa";

  if (dayMapFullscreen && document.documentElement.requestFullscreen) {
    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      // El modo web fijo queda activo aunque el navegador no permita fullscreen real.
    }
  }

  if (!dayMapFullscreen && document.fullscreenElement && document.exitFullscreen) {
    try {
      await document.exitFullscreen();
    } catch (error) {
      // Si el navegador ya salio del modo real, solo mantenemos el estado visual.
    }
  }
}

function editPerson(index) {
  const person = people[index];
  const name = prompt("Nombre", person.name);
  if (name === null) return;
  const role = prompt("Cargo / rol", person.role);
  if (role === null) return;
  const area = prompt("Area", person.area);
  if (area === null) return;
  const responsibilities = prompt("Responsabilidades separadas por coma", person.responsibilities.join(", "));
  if (responsibilities === null) return;
  people[index] = {
    ...person,
    name: name.trim() || person.name,
    role: role.trim() || person.role,
    area: area.trim() || person.area,
    responsibilities: responsibilities.split(",").map(item => item.trim()).filter(Boolean)
  };
  renderPeople();
}

function addPerson() {
  people.push({
    id: `persona-${Date.now()}`,
    initials: "NA",
    name: "Nueva persona",
    role: "Rol por definir",
    area: "Area",
    responsibilities: ["Definir responsabilidad principal"]
  });
  renderPeople();
}

const navItems = [...document.querySelectorAll("[data-view]")];
const views = [...document.querySelectorAll(".view")];

function showView(id) {
  views.forEach(view => view.classList.toggle("active", view.id === id));
  navItems.forEach(item => item.classList.toggle("active", item.dataset.view === id));
  history.replaceState(null, "", `#${id}`);
  requestAnimationFrame(drawLines);
}

navItems.forEach(item => {
  item.addEventListener("click", event => {
    event.preventDefault();
    showView(item.dataset.view);
  });
});

document.querySelectorAll("[data-view-target]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.viewTarget));
});

document.querySelectorAll("[data-jump-node]").forEach(button => {
  button.addEventListener("click", () => {
    showView("mapa");
    selectNode(button.dataset.jumpNode);
  });
});

document.querySelector("#nodeForm").addEventListener("submit", saveSelectedNode);
document.querySelector("#addNodeBtn").addEventListener("click", addNode);
document.querySelector("#deleteNodeBtn").addEventListener("click", deleteNode);
document.querySelector("#fullscreenMapBtn").addEventListener("click", () => setMapFullscreen(!mapFullscreen));
document.querySelector("#exitFullscreenMapBtn").addEventListener("click", () => setMapFullscreen(false));
document.querySelector("#fullscreenDayMapBtn").addEventListener("click", () => setDayMapFullscreen(!dayMapFullscreen));
document.querySelector("#exitDayFullscreenBtn").addEventListener("click", () => setDayMapFullscreen(false));
document.querySelector("#resetDayMapBtn").addEventListener("click", () => {
  document.querySelector("#dayOwnerFilter").value = "";
  selectScheduleOwner("");
});
document.querySelector("#dayOwnerFilter").addEventListener("change", event => selectScheduleOwner(event.target.value));
document.querySelector("#resetMapBtn").addEventListener("click", () => {
  selectedNodeId = "";
  renderMap();
  document.querySelector("#editorTitle").textContent = "Selecciona un nodo";
});
document.querySelector("#addPersonBtn").addEventListener("click", addPerson);
document.querySelector("#peopleGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-edit-person]");
  if (button) editPerson(Number(button.dataset.editPerson));
});

document.querySelector("#searchInput").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll("[data-search]").forEach(item => {
    const match = item.dataset.search.toLowerCase().includes(query);
    item.style.display = !query || match ? "" : "none";
  });
  drawLines();
});

window.addEventListener("resize", drawLines);
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && mapFullscreen) {
    document.body.classList.remove("map-fullscreen");
    mapFullscreen = false;
    document.querySelector("#fullscreenMapBtn").textContent = "Pantalla completa";
    requestAnimationFrame(drawLines);
  }
  if (!document.fullscreenElement && dayMapFullscreen) {
    document.body.classList.remove("day-map-fullscreen");
    dayMapFullscreen = false;
    document.querySelector("#fullscreenDayMapBtn").textContent = "Pantalla completa";
  }
});
document.querySelector("#mapCanvas").addEventListener("scroll", drawLines);

renderPeople();
renderMap();
renderDayOwnerFilter();
renderDayMap();
selectNode(selectedNodeId);

const initialView = location.hash.replace("#", "");
if (initialView && document.getElementById(initialView)) {
  showView(initialView);
}
