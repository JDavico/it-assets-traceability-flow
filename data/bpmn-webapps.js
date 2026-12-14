/* Los 6 subflujos BPMN detallados de Google Apps Script (Inicio -> Fin), 100 % anonimizados y verificados */
window.IT_ASSETS_BPMN_WEBAPPS = {
  etiquetas: {
    id: "wa_etiquetas",
    tabCode: "01",
    tabLabel: "Etiquetas QR",
    title: "Web App 01 · Generador de etiquetas QR",
    size: [2260, 780],
    lanes: [
      { id: "appsheet", index: 0, label: "AppSheet", caption: "Selección del activo y acción", color: "#2f7db3", y: 24, h: 232 },
      { id: "script", index: 1, label: "Web App · Apps Script", caption: "Lectura de datos y vista previa", color: "#6d59b8", y: 268, h: 232 },
      { id: "fisico", index: 2, label: "PDF y Etiquetado físico", caption: "Descarga, impresora térmica y rotulado", color: "#1b5e4a", y: 512, h: 232 }
    ],
    views: {
      all: { label: "Flujo completo", mode: "all", x1: 0, x2: 2260 },
      app: { label: "1. AppSheet", mode: "zone", x1: 225, x2: 860, title: "Tramo 1 · Selección y envío desde AppSheet" },
      web: { label: "2. Web App", mode: "zone", x1: 880, x2: 1470, title: "Tramo 2 · Consulta en solo lectura y decisión" },
      print: { label: "3. Impresión y rotulado", mode: "zone", x1: 1490, x2: 2210, title: "Tramo 3 · PDF, impresora térmica y rotulado" }
    },
    nodes: [
      {
        id: "et_ini", type: "start", lane: "appsheet", zone: "app",
        x: 275, y: 140, w: 70, h: 70, lines: ["Inicio"],
        actor: "Personal de TI · AppSheet",
        summary: "El activo ya existe en el inventario con serie única obligatoria y requiere rotulado físico.",
        inputs: "Registro de activo disponible en AppSheet.",
        outputs: "Selección del equipo a etiquetar.",
        rules: ["Todo activo registrado tiene identificador único y serie irrepetible."]
      },
      {
        id: "et_sel", type: "task", lane: "appsheet", zone: "app",
        x: 480, y: 140, w: 196, h: 88, lines: ["Seleccionar activo", "registrado"],
        actor: "AppSheet",
        summary: "El integrante de Soporte TI ubica el activo en la vista de inventario de AppSheet.",
        inputs: "Búsqueda por serie, tipo o sede.",
        outputs: "Ficha del activo abierta.",
        rules: ["No requiere modificar ningún campo para emitir la etiqueta."]
      },
      {
        id: "et_acc", type: "task", lane: "appsheet", zone: "app",
        x: 740, y: 140, w: 196, h: 88, lines: ["Ejecutar acción", "Generar etiqueta"],
        actor: "AppSheet",
        summary: "La acción abre la URL de la Web App enviando como parámetro el identificador del activo.",
        inputs: "Clic en botón Generar etiqueta.",
        outputs: "Apertura de Web App con ID del activo.",
        rules: ["Comunicación de solo lectura mediante identificador."]
      },
      {
        id: "et_open", type: "task", lane: "script", zone: "web",
        x: 995, y: 384, w: 204, h: 90, lines: ["Leer activo en Sheets", "y mostrar resumen"],
        actor: "Web App 01 · Apps Script",
        summary: "Consulta ACTIVO_TI en Google Sheets y presenta en pantalla tipo, marca, modelo y serie del equipo.",
        inputs: "Identificador del activo recibido por URL.",
        outputs: "Vista previa verificable antes de imprimir.",
        rules: ["Esta Web App es independiente de la Web App de consulta QR."]
      },
      {
        id: "et_gw", type: "decision", lane: "script", zone: "web",
        x: 1290, y: 384, w: 174, h: 108, lines: ["¿Descargar", "etiqueta PDF?"],
        actor: "Personal de TI",
        summary: "El operador verifica que los datos coincidan con el equipo físico antes de descargar el archivo.",
        inputs: "Resumen visual en la Web App.",
        outputs: "Generación del PDF o permanencia en vista previa.",
        rules: ["Si detecta un dato erróneo, puede volver a AppSheet sin imprimir."]
      },
      {
        id: "et_stay", type: "task", lane: "script", zone: "web",
        x: 1290, y: 185, w: 184, h: 74, lines: ["Mantener vista", "sin descargar"],
        actor: "Web App 01",
        summary: "Si el usuario no confirma la descarga, la Web App permanece en la vista del activo sin generar archivos.",
        inputs: "Opción No / revisión.",
        outputs: "Retorno a vista de resumen.",
        rules: ["No altera registros ni contadores."]
      },
      {
        id: "et_pdf", type: "doc", lane: "fisico", zone: "print",
        x: 1580, y: 628, w: 196, h: 92, lines: ["Generar y descargar", "PDF con código QR"],
        actor: "Web App → Equipo local",
        summary: "Construye el PDF dimensionado para etiqueta con el código QR que apunta al enlace de consulta del activo.",
        inputs: "Confirmación de descarga.",
        outputs: "Archivo PDF nombrado con datos identificativos del equipo.",
        rules: ["El QR codifica el enlace hacia la ficha digital de consulta."]
      },
      {
        id: "et_imp", type: "task", lane: "fisico", zone: "print",
        x: 1835, y: 628, w: 196, h: 88, lines: ["Imprimir en", "impresora térmica"],
        actor: "Impresora de etiquetas",
        summary: "Se envía el PDF con las medidas oficiales de etiqueta a la impresora térmica del área de TI.",
        inputs: "PDF con QR.",
        outputs: "Etiqueta adhesiva impresa.",
        rules: ["Formato estandarizado resistente al uso operativo."]
      },
      {
        id: "et_rot", type: "task", lane: "fisico", zone: "print",
        x: 2055, y: 628, w: 174, h: 88, lines: ["Adherir etiqueta", "al equipo"],
        actor: "Personal de TI",
        summary: "Coloca la etiqueta física en un lugar visible del activo para habilitar escaneos futuros.",
        inputs: "Etiqueta impresa y activo físico.",
        outputs: "Equipo rotulado.",
        rules: ["Aquí concluye el proceso de etiquetado."]
      },
      {
        id: "et_fin", type: "end", lane: "fisico", zone: "print",
        x: 2195, y: 628, w: 68, h: 68, lines: ["Fin"],
        actor: "Cierre",
        summary: "Activo identificado físicamente con su código QR.",
        inputs: "Etiqueta adherida.",
        outputs: "Listo para consulta externa o búsqueda interna en AppSheet.",
        rules: ["No modifica estados de asignación."]
      }
    ],
    edges: [
      { id: "et_e1", from: "et_ini", to: "et_sel", zone: "app", pts: [[310, 140], [382, 140]] },
      { id: "et_e2", from: "et_sel", to: "et_acc", zone: "app", pts: [[578, 140], [642, 140]] },
      { id: "et_e3", from: "et_acc", to: "et_open", zone: "web", label: "ID activo", labelAt: [895, 122], pts: [[838, 140], [995, 140], [995, 339]] },
      { id: "et_e4", from: "et_open", to: "et_gw", zone: "web", pts: [[1097, 384], [1203, 384]] },
      { id: "et_e5", from: "et_gw", to: "et_stay", zone: "web", kind: "no", label: "No", labelAt: [1312, 285], pts: [[1290, 330], [1290, 222]] },
      { id: "et_e6", from: "et_stay", to: "et_open", zone: "web", kind: "no", pts: [[1198, 185], [1045, 185], [1045, 339]] },
      { id: "et_e7", from: "et_gw", to: "et_pdf", zone: "print", kind: "yes", label: "Sí", labelAt: [1435, 364], pts: [[1377, 384], [1580, 384], [1580, 582]] },
      { id: "et_e8", from: "et_pdf", to: "et_imp", zone: "print", pts: [[1678, 628], [1737, 628]] },
      { id: "et_e9", from: "et_imp", to: "et_rot", zone: "print", pts: [[1933, 628], [1968, 628]] },
      { id: "et_e10", from: "et_rot", to: "et_fin", zone: "print", kind: "yes", pts: [[2142, 628], [2161, 628]] }
    ],
    walkthroughs: [
      {
        id: "et_wt1",
        label: "Recorrido completo · Emisión y rotulado QR",
        steps: [
          { node: "et_ini", edge: null, note: "El equipo ya está dado de alta en AppSheet." },
          { node: "et_sel", edge: "et_e1", note: "Soporte TI abre el registro del activo." },
          { node: "et_acc", edge: "et_e2", note: "Pulsa Generar etiqueta para enviar el ID a la Web App." },
          { node: "et_open", edge: "et_e3", note: "La Web App muestra tipo, marca, modelo y serie en solo lectura." },
          { node: "et_gw", edge: "et_e4", note: "Confirma la descarga del PDF." },
          { node: "et_pdf", edge: "et_e7", note: "Se descarga la etiqueta PDF con el código QR." },
          { node: "et_imp", edge: "et_e8", note: "Se imprime en la impresora térmica de etiquetas." },
          { node: "et_rot", edge: "et_e9", note: "Se pega la etiqueta en el activo." },
          { node: "et_fin", edge: "et_e10", note: "Fin del etiquetado físico." }
        ]
      }
    ]
  },

  consulta: {
    id: "wa_consulta",
    tabCode: "02",
    tabLabel: "Consulta QR",
    title: "Web App 02 · Consulta de información por código QR",
    size: [2260, 780],
    lanes: [
      { id: "cam", index: 0, label: "Escaneo en sede", caption: "Cámara móvil o lector interno", color: "#1b5e4a", y: 24, h: 232 },
      { id: "script", index: 1, label: "Web App · Apps Script", caption: "Control de acceso TI y consulta", color: "#6d59b8", y: 268, h: 232 },
      { id: "ficha", index: 2, label: "Sheets y Ficha digital", caption: "Lectura de datos y exportación", color: "#299765", y: 512, h: 232 }
    ],
    views: {
      all: { label: "Flujo completo", mode: "all", x1: 0, x2: 2260 },
      acceso: { label: "1. Escaneo y validación TI", mode: "zone", x1: 225, x2: 1090, title: "Tramo 1 · Lectura QR y control de correo corporativo TI" },
      ficha: { label: "2. Ficha digital e imagen", mode: "zone", x1: 1110, x2: 2210, title: "Tramo 2 · Consulta en Sheets y exportación como imagen" }
    },
    nodes: [
      {
        id: "qr_ini", type: "start", lane: "cam", zone: "acceso",
        x: 275, y: 140, w: 70, h: 70, lines: ["Inicio"],
        actor: "Personal de TI en sede",
        summary: "Un integrante de TI necesita identificar al instante responsable, sede y estado de un equipo rotulado.",
        inputs: "Equipo físico con etiqueta QR adherida.",
        outputs: "Lectura óptica del código QR.",
        rules: ["Si necesita editar el activo, usa el lector QR interno dentro de AppSheet."]
      },
      {
        id: "qr_scan", type: "task", lane: "cam", zone: "acceso",
        x: 495, y: 140, w: 204, h: 88, lines: ["Escanear QR con", "cámara del celular"],
        actor: "Dispositivo móvil",
        summary: "Abre el enlace codificado en la etiqueta sin necesidad de abrir la aplicación completa de AppSheet.",
        inputs: "Código QR del equipo.",
        outputs: "Petición HTTPS con el ID del activo a la Web App 02.",
        rules: ["Funciona desde cualquier navegador móvil con sesión iniciada."]
      },
      {
        id: "qr_auth", type: "decision", lane: "script", zone: "acceso",
        x: 775, y: 384, w: 186, h: 112, lines: ["¿Correo corporativo", "de TI autorizado?"],
        actor: "Web App 02 · Seguridad",
        summary: "Valida la sesión de Google Workspace antes de exponer cualquier información del activo o del responsable.",
        inputs: "Sesión activa del navegador.",
        outputs: "Acceso autorizado o bloqueo inmediato.",
        rules: ["Terceros o cuentas fuera de TI no pueden ver el nombre del responsable ni datos internos."]
      },
      {
        id: "qr_deny", type: "task", lane: "cam", zone: "acceso",
        x: 1015, y: 140, w: 196, h: 84, lines: ["Bloquear vista", "(acceso restringido)"],
        actor: "Web App 02",
        summary: "Rechaza la consulta y oculta por completo los datos del colaborador y del inventario.",
        inputs: "Sesión no autorizada.",
        outputs: "Aviso de acceso restringido sin fuga de datos.",
        rules: ["Protección de datos personales conforme a política interna."]
      },
      {
        id: "qr_db", type: "db", lane: "ficha", zone: "ficha",
        x: 1190, y: 628, w: 194, h: 88, lines: ["Consultar ACTIVO_TI", "y ASIGNACION"],
        actor: "Google Sheets",
        summary: "Recupera en tiempo real ficha técnica, estado del activo y responsable de la asignación vigente.",
        inputs: "ID del activo validado.",
        outputs: "Datos consolidados en solo lectura.",
        rules: ["No realiza ninguna escritura sobre las hojas."]
      },
      {
        id: "qr_view", type: "task", lane: "script", zone: "ficha",
        x: 1455, y: 384, w: 208, h: 92, lines: ["Mostrar ficha digital", "(solo lectura)"],
        actor: "Web App 02",
        summary: "Presenta tipo, marca, modelo, serie, responsable, área, cargo, empresa, sede, estado y especificaciones.",
        inputs: "Registro consolidado desde Sheets.",
        outputs: "Ficha digital clara en pantalla móvil.",
        rules: ["El término ficha digital corresponde exclusivamente a esta vista QR."]
      },
      {
        id: "qr_gw_img", type: "decision", lane: "script", zone: "ficha",
        x: 1745, y: 384, w: 178, h: 108, lines: ["¿Compartir ficha", "como imagen?"],
        actor: "Personal de TI",
        summary: "Permite generar una captura limpia de la ficha digital cuando soporte necesita enviar constancia visual.",
        inputs: "Botón Compartir ficha.",
        outputs: "Imagen generada o cierre directo.",
        rules: ["Evita tomar capturas manuales incompletas."]
      },
      {
        id: "qr_img", type: "doc", lane: "ficha", zone: "ficha",
        x: 1985, y: 628, w: 194, h: 88, lines: ["Exportar imagen", "de la ficha digital"],
        actor: "Web App 02",
        summary: "Renderiza y descarga o comparte la ficha del activo en formato de imagen lista para enviar.",
        inputs: "Acción Compartir ficha.",
        outputs: "Imagen de la ficha digital.",
        rules: ["Solo disponible para personal de TI autenticado."]
      },
      {
        id: "qr_fin", type: "end", lane: "script", zone: "ficha",
        x: 2175, y: 384, w: 70, h: 70, lines: ["Fin"],
        actor: "Cierre de consulta",
        summary: "Consulta completada en segundos sin alterar datos operativos.",
        inputs: "Lectura en pantalla o imagen compartida.",
        outputs: "Verificación en campo concluida.",
        rules: ["Reduce drásticamente el tiempo de consulta frente a hojas dispersas."]
      }
    ],
    edges: [
      { id: "qr_e1", from: "qr_ini", to: "qr_scan", zone: "acceso", pts: [[310, 140], [393, 140]] },
      { id: "qr_e2", from: "qr_scan", to: "qr_auth", zone: "acceso", pts: [[597, 140], [775, 140], [775, 328]] },
      { id: "qr_e3", from: "qr_auth", to: "qr_deny", zone: "acceso", kind: "no", label: "No", labelAt: [855, 225], pts: [[868, 384], [890, 384], [890, 140], [917, 140]] },
      { id: "qr_e4", from: "qr_auth", to: "qr_db", zone: "ficha", kind: "yes", label: "Sí (TI)", labelAt: [975, 608], pts: [[775, 440], [775, 628], [1093, 628]] },
      { id: "qr_e5", from: "qr_db", to: "qr_view", zone: "ficha", pts: [[1287, 628], [1455, 628], [1455, 430]] },
      { id: "qr_e6", from: "qr_view", to: "qr_gw_img", zone: "ficha", pts: [[1559, 384], [1656, 384]] },
      { id: "qr_e7", from: "qr_gw_img", to: "qr_fin", zone: "ficha", kind: "no", label: "No", labelAt: [1960, 364], pts: [[1834, 384], [2140, 384]] },
      { id: "qr_e8", from: "qr_gw_img", to: "qr_img", zone: "ficha", kind: "yes", label: "Sí", labelAt: [1790, 520], pts: [[1745, 438], [1745, 628], [1888, 628]] },
      { id: "qr_e9", from: "qr_img", to: "qr_fin", zone: "ficha", kind: "yes", pts: [[2082, 628], [2175, 628], [2175, 419]] }
    ],
    walkthroughs: [
      {
        id: "qr_wt1",
        label: "Recorrido 1 · Consulta autorizada y exportación",
        steps: [
          { node: "qr_ini", edge: null, note: "Soporte TI encuentra un equipo en sede y quiere verificar su custodia." },
          { node: "qr_scan", edge: "qr_e1", note: "Escanea el QR con la cámara del celular." },
          { node: "qr_auth", edge: "qr_e2", note: "La Web App comprueba que su correo pertenece al equipo de TI." },
          { node: "qr_db", edge: "qr_e4", note: "Consulta activo y asignación activa en Google Sheets." },
          { node: "qr_view", edge: "qr_e5", note: "Muestra la ficha digital completa de solo lectura." },
          { node: "qr_gw_img", edge: "qr_e6", note: "Elige compartir la ficha como imagen." },
          { node: "qr_img", edge: "qr_e8", note: "Descarga o envía la imagen generada." },
          { node: "qr_fin", edge: "qr_e9", note: "Fin de la consulta." }
        ]
      },
      {
        id: "qr_wt2",
        label: "Recorrido 2 · Bloqueo ante cuenta no autorizada",
        steps: [
          { node: "qr_ini", edge: null, note: "Un tercero sin permisos de TI escanea la etiqueta." },
          { node: "qr_scan", edge: "qr_e1", note: "Se abre el enlace de la Web App." },
          { node: "qr_auth", edge: "qr_e2", note: "La validación detecta que no es una cuenta autorizada de TI." },
          { node: "qr_deny", edge: "qr_e3", note: "Se bloquea la vista sin exponer datos personales del responsable." }
        ]
      }
    ]
  },

  cargos: {
    id: "wa_cargos",
    tabCode: "03",
    tabLabel: "Cargos individuales",
    title: "Web App 03 · Generador y descarga de cargos individuales (Entrega y Devolución)",
    size: [2620, 960],
    filters: [
      { id: "all", label: "Entrega + Devolución" },
      { id: "entrega", label: "Solo Entrega" },
      { id: "devolucion", label: "Solo Devolución" }
    ],
    lanes: [
      { id: "org", index: 0, label: "Colaborador", caption: "Firma manuscrita y huella", color: "#546e7a", y: 24, h: 218 },
      { id: "appsheet", index: 1, label: "AppSheet", caption: "Asignación y estados automáticos", color: "#2f7db3", y: 254, h: 218 },
      { id: "script", index: 2, label: "Web App · Apps Script", caption: "Plantilla por empresa y tipo de activo", color: "#6d59b8", y: 484, h: 218 },
      { id: "drive", index: 3, label: "Drive y Escáner", caption: "Plantillas oficiales y PDF firmados", color: "#c98a1c", y: 714, h: 218 }
    ],
    views: {
      all: { label: "Flujo completo", mode: "all", x1: 0, x2: 2620 },
      entrega: { label: "1. Emisión y entrega", mode: "zone", x1: 225, x2: 1620, title: "Fase 1 · Emisión del cargo, firma con huella y Cargo subido" },
      devolucion: { label: "2. Devolución en mismo cargo", mode: "zone", x1: 1640, x2: 2575, title: "Fase 2 · Devolución sin nueva huella, fecha de fin y Cargo cerrado" }
    },
    nodes: [
      {
        id: "cg_ini", type: "start", lane: "appsheet", circuit: "both", zone: "entrega",
        x: 270, y: 363, w: 70, h: 70, lines: ["Inicio"],
        actor: "AppSheet · Soporte TI",
        summary: "Existe una asignación registrada a una persona con estado inicial automático Cargo pendiente.",
        inputs: "Activo En stock asignado a colaborador Activo.",
        outputs: "Asignación lista para emitir cargo.",
        rules: ["Asignaciones de infraestructura a sede no usan esta Web App."]
      },
      {
        id: "cg_btn", type: "task", lane: "appsheet", circuit: "entrega", zone: "entrega",
        x: 475, y: 363, w: 196, h: 88, lines: ["Pulsar Generar cargo", "en la asignación"],
        actor: "AppSheet",
        summary: "Envía el identificador de la asignación a la Web App 03.",
        inputs: "Vista de la asignación en AppSheet.",
        outputs: "Apertura de Web App con ID de asignación.",
        rules: ["Si se reemplazó un periférico, se actualiza su vínculo antes de generar."]
      },
      {
        id: "cg_gw_tipo", type: "decision", lane: "script", circuit: "entrega", zone: "entrega",
        x: 745, y: 593, w: 184, h: 110, lines: ["¿Tipo de activo", "entre los 10 con cargo?"],
        actor: "Web App 03 · Validación",
        summary: "Verifica que el equipo corresponda a uno de los diez tipos con plantilla oficial e incorpora sus periféricos vinculados.",
        inputs: "Datos del activo, empresa propietaria y periféricos.",
        outputs: "Selección de plantilla oficial en Drive.",
        rules: [
          "Usa siempre la empresa y sede del activo, no las del colaborador.",
          "Los periféricos van incluidos en el cargo del equipo principal."
        ]
      },
      {
        id: "cg_tpl", type: "doc", lane: "drive", circuit: "entrega", zone: "entrega",
        x: 1015, y: 823, w: 204, h: 90, lines: ["Copiar plantilla Drive", "y generar PDF"],
        actor: "Google Drive → Web App",
        summary: "Completa sin alterar el original los datos de entrega, equipo, accesorios y el acta de compromiso.",
        inputs: "Plantilla oficial por empresa y tipo de dispositivo.",
        outputs: "PDF descargable listo para imprimir.",
        rules: ["Incluye cláusulas de custodia y reposición o descuento ante pérdida o daño."]
      },
      {
        id: "cg_firma_e", type: "task", lane: "org", circuit: "entrega", zone: "entrega",
        x: 1275, y: 133, w: 200, h: 88, lines: ["Firmar entrega a", "mano y con huella"],
        actor: "Colaborador responsable",
        summary: "Firma de puño y letra y estampa su huella digital sobre el cargo impreso.",
        inputs: "Cargo PDF impreso.",
        outputs: "Cargo físico de entrega formalizado.",
        rules: ["Si no firma, se deja constancia del motivo en observaciones."]
      },
      {
        id: "cg_sub_e", type: "task", lane: "appsheet", circuit: "entrega", zone: "entrega",
        x: 1515, y: 363, w: 204, h: 92, lines: ["Subir escaneo →", "Cargo subido"], badge: "Auto",
        actor: "AppSheet + Drive",
        summary: "Soporte digitaliza el documento y lo adjunta en Cargo de entrega; AppSheet recalcula el estado a Cargo subido.",
        inputs: "PDF firmado y escaneado.",
        outputs: "Evidencia archivada en la asignación.",
        rules: ["Se envía copia a Gestión Humana para el legajo personal."]
      },
      {
        id: "cg_abrir_d", type: "doc", lane: "drive", circuit: "devolucion", zone: "devolucion",
        x: 1790, y: 823, w: 202, h: 90, lines: ["Recuperar mismo", "cargo de entrega"],
        actor: "Drive / AppSheet",
        summary: "Al devolver el equipo se reutiliza el mismo documento firmado en la entrega (no se crea otro formato).",
        inputs: "Archivo guardado en Cargo de entrega.",
        outputs: "Documento listo para completar el bloque inferior de devolución.",
        rules: ["Garantiza que entrega y devolución consten en una sola pieza documental."]
      },
      {
        id: "cg_firma_d", type: "task", lane: "org", circuit: "devolucion", zone: "devolucion",
        x: 2040, y: 133, w: 204, h: 88, lines: ["Firmar devolución", "(sin nueva huella)"],
        actor: "Colaborador y Soporte TI",
        summary: "Firman colaborador y soporte receptor con fecha de devolución, sin volver a pedir huella.",
        inputs: "Equipo devuelto y cargo original.",
        outputs: "Sección de devolución completada.",
        rules: ["En pérdida o robo se sube el mismo cargo anotando el siniestro en observaciones."]
      },
      {
        id: "cg_sub_d", type: "task", lane: "appsheet", circuit: "devolucion", zone: "devolucion",
        x: 2305, y: 363, w: 212, h: 94, lines: ["Adjuntar devolución +", "FECHA_FIN → Cerrado"], badge: "Auto",
        actor: "AppSheet + Drive",
        summary: "Se sube el nuevo escaneado en Cargo de devolución y se registra la fecha de fin; pasa a Cargo cerrado.",
        inputs: "PDF con devolución firmada y fecha de fin.",
        outputs: "Asignación cerrada; TI cambia estado del activo a mano.",
        rules: ["Ambos archivos (entrega y devolución) permanecen en la misma asignación."]
      },
      {
        id: "cg_fin", type: "end", lane: "appsheet", circuit: "both", zone: "devolucion",
        x: 2535, y: 363, w: 70, h: 70, lines: ["Fin"],
        actor: "Ciclo documental cerrado",
        summary: "Custodia de entrega y devolución respaldada de extremo a extremo.",
        inputs: "Cargo cerrado y estado del activo actualizado.",
        outputs: "Evidencia lista para auditoría.",
        rules: ["Estado calculado sin intervención manual."]
      }
    ],
    edges: [
      { id: "cg_e1", from: "cg_ini", to: "cg_btn", circuit: "entrega", zone: "entrega", pts: [[305, 363], [377, 363]] },
      { id: "cg_e2", from: "cg_btn", to: "cg_gw_tipo", circuit: "entrega", zone: "entrega", pts: [[573, 363], [745, 363], [745, 538]] },
      { id: "cg_e3", from: "cg_gw_tipo", to: "cg_tpl", circuit: "entrega", zone: "entrega", kind: "yes", label: "Válido", labelAt: [895, 575], pts: [[837, 593], [1015, 593], [1015, 778]] },
      { id: "cg_e4", from: "cg_tpl", to: "cg_firma_e", circuit: "entrega", zone: "entrega", label: "PDF impreso", labelAt: [1205, 800], pts: [[1117, 823], [1275, 823], [1275, 177]] },
      { id: "cg_e5", from: "cg_firma_e", to: "cg_sub_e", circuit: "entrega", zone: "entrega", label: "Firma + huella", labelAt: [1445, 114], pts: [[1375, 133], [1515, 133], [1515, 317]] },
      { id: "cg_e6", from: "cg_sub_e", to: "cg_abrir_d", circuit: "devolucion", zone: "devolucion", kind: "dashed", label: "Al devolver equipo", labelAt: [1685, 343], pts: [[1617, 363], [1790, 363], [1790, 778]] },
      { id: "cg_e7", from: "cg_abrir_d", to: "cg_firma_d", circuit: "devolucion", zone: "devolucion", pts: [[1891, 823], [2040, 823], [2040, 177]] },
      { id: "cg_e8", from: "cg_firma_d", to: "cg_sub_d", circuit: "devolucion", zone: "devolucion", label: "Mismo documento", labelAt: [2215, 114], pts: [[2142, 133], [2305, 133], [2305, 316]] },
      { id: "cg_e9", from: "cg_sub_d", to: "cg_fin", circuit: "both", zone: "devolucion", kind: "yes", pts: [[2411, 363], [2500, 363]] }
    ],
    walkthroughs: [
      {
        id: "cg_wt1",
        label: "Recorrido completo · Entrega y posterior devolución",
        steps: [
          { node: "cg_ini", edge: null, note: "Asignación creada en AppSheet con estado Cargo pendiente." },
          { node: "cg_btn", edge: "cg_e1", note: "Soporte pulsa Generar cargo desde la asignación." },
          { node: "cg_gw_tipo", edge: "cg_e2", note: "La Web App valida el tipo de equipo y reúne periféricos." },
          { node: "cg_tpl", edge: "cg_e3", note: "Toma la plantilla oficial de Drive según empresa del activo y emite el PDF." },
          { node: "cg_firma_e", edge: "cg_e4", note: "El colaborador firma la entrega y pone su huella." },
          { node: "cg_sub_e", edge: "cg_e5", note: "Se escanea y sube a AppSheet → pasa automáticamente a Cargo subido." },
          { node: "cg_abrir_d", edge: "cg_e6", note: "Cuando termina el uso, se recupera ese mismo cargo." },
          { node: "cg_firma_d", edge: "cg_e7", note: "Firman colaborador y soporte receptor en devolución, sin nueva huella." },
          { node: "cg_sub_d", edge: "cg_e8", note: "Se sube en Cargo de devolución con FECHA_FIN → pasa a Cargo cerrado." },
          { node: "cg_fin", edge: "cg_e9", note: "Fin del ciclo documental en la misma asignación." }
        ]
      }
    ]
  },

  masivos: {
    id: "wa_masivos",
    tabCode: "04",
    tabLabel: "Cargos masivos",
    title: "Web App 04 · Generación y subida automática de cargos masivos",
    size: [2640, 960],
    lanes: [
      { id: "ti", index: 0, label: "Personal de TI", caption: "Acceso DNI, filtros y selección", color: "#1b5e4a", y: 24, h: 218 },
      { id: "script", index: 1, label: "Web App · Cargos masivos", caption: "Validación homogénea y distribución", color: "#6d59b8", y: 254, h: 218 },
      { id: "org", index: 2, label: "Colaborador responsable", caption: "Firma única con huella y devolución", color: "#546e7a", y: 484, h: 218 },
      { id: "datos", index: 3, label: "Sheets y Drive", caption: "Plantillas múltiples y actualización", color: "#299765", y: 714, h: 218 }
    ],
    views: {
      all: { label: "Flujo completo", mode: "all", x1: 0, x2: 2640 },
      seleccion: { label: "1. Acceso y validación homogénea", mode: "zone", x1: 225, x2: 1290, title: "Fase 1 · Login TI, filtros y regla de encabezado idéntico" },
      emision: { label: "2. PDF único y subida masiva", mode: "zone", x1: 1310, x2: 2050, title: "Fase 2 · Firma única y distribución automática a cada asignación" },
      devol: { label: "3. Devolución masiva o individual", mode: "zone", x1: 2060, x2: 2595, title: "Fase 3 · Modalidades de cierre de equipos de flota" }
    },
    nodes: [
      {
        id: "cm_ini", type: "start", lane: "ti", zone: "seleccion",
        x: 270, y: 133, w: 70, h: 70, lines: ["Inicio"],
        actor: "Personal de TI",
        summary: "Un solo responsable recibe varios equipos del mismo tipo (por ejemplo, flota operativa) registrados en AppSheet.",
        inputs: "Múltiples asignaciones abiertas para una persona.",
        outputs: "Ingreso a la Web App 04.",
        rules: ["Disponible para todo el equipo de TI, incluido el jefe de TI."]
      },
      {
        id: "cm_login", type: "task", lane: "script", zone: "seleccion",
        x: 495, y: 363, w: 204, h: 90, lines: ["Validar DNI y correo", "corporativo + Sincronizar"],
        actor: "Web App 04 · Acceso",
        summary: "Completa el nombre por DNI, verifica cuenta del dominio corporativo y carga asignaciones (auto cada hora o al instante).",
        inputs: "DNI del operador TI y sesión corporativa.",
        outputs: "Tabla de asignaciones filtrable.",
        rules: ["Si el correo no pertenece al dominio autorizado, bloquea el ingreso."]
      },
      {
        id: "cm_sel", type: "task", lane: "ti", zone: "seleccion",
        x: 775, y: 133, w: 208, h: 90, lines: ["Filtrar y marcar", "selección múltiple"],
        actor: "Personal de TI",
        summary: "Filtra por responsable, empresa, sede, tipo, fechas o campaña/flota y marca las asignaciones a agrupar.",
        inputs: "13 criterios de filtro disponibles.",
        outputs: "Lote de equipos seleccionados.",
        rules: ["También permite exportar la vista filtrada a CSV."]
      },
      {
        id: "cm_gw_hom", type: "decision", lane: "script", zone: "seleccion",
        x: 1085, y: 363, w: 196, h: 116, lines: ["¿Mismo responsable,", "empresa, sede, TI y tipo?"],
        actor: "Web App 04 · Regla estricta",
        summary: "Comprueba que todos los registros marcados compartan exactamente los cinco datos del encabezado del cargo.",
        inputs: "Filas marcadas en selección múltiple.",
        outputs: "Habilitación o bloqueo del botón Generar cargo.",
        rules: ["Cinco tipos cuentan con formato oficial de varios equipos (celulares, tablets, PDA, impresoras y radios)."]
      },
      {
        id: "cm_fix", type: "task", lane: "ti", zone: "seleccion",
        x: 1085, y: 133, w: 194, h: 80, lines: ["Botón deshabilitado:", "ajustar selección"],
        actor: "Personal de TI",
        summary: "Si hay mezcla de empresas, sedes, responsables o tipos, corrige los filtros antes de emitir.",
        inputs: "Selección heterogénea.",
        outputs: "Nueva selección depurada.",
        rules: ["Impide emitir cargos con encabezados inconsistentes."]
      },
      {
        id: "cm_pdf", type: "doc", lane: "datos", zone: "emision",
        x: 1410, y: 823, w: 204, h: 92, lines: ["Generar un solo PDF", "con todos los equipos"],
        actor: "Drive → Web App 04",
        summary: "Llena la plantilla oficial de varios equipos listando cada serie e identificador bajo una sola acta.",
        inputs: "Selección homogénea validada.",
        outputs: "PDF único de cargo masivo.",
        rules: ["Evita firmar decenas de hojas separadas para una misma entrega."]
      },
      {
        id: "cm_firma", type: "task", lane: "org", zone: "emision",
        x: 1675, y: 593, w: 198, h: 88, lines: ["Firmar una sola vez", "a mano y con huella"],
        actor: "Colaborador responsable",
        summary: "El responsable firma y pone su huella en el cargo consolidado.",
        inputs: "PDF masivo impreso.",
        outputs: "Documento firmado y escaneado.",
        rules: ["Mismo valor probatorio que un cargo individual."]
      },
      {
        id: "cm_upload", type: "db", lane: "datos", zone: "emision",
        x: 1940, y: 823, w: 214, h: 94, lines: ["Subida única → copia", "a cada ASIGNACION"], badge: "Auto",
        actor: "Web App 04 → Sheets y Drive",
        summary: "Al pulsar Subir cargos, la Web App archiva el PDF y lo vincula automáticamente en la asignación de cada activo incluido.",
        inputs: "Escaneo del cargo masivo firmado.",
        outputs: "Todas las asignaciones del lote pasan a Cargo subido.",
        rules: ["Única Web App autorizada a escribir el vínculo del archivo en las asignaciones seleccionadas."]
      },
      {
        id: "cm_gw_dev", type: "decision", lane: "ti", zone: "devol",
        x: 2195, y: 133, w: 184, h: 110, lines: ["¿Devolución masiva", "o individual?"],
        actor: "Personal de TI",
        summary: "Al retorno de los equipos permite cerrar todo el lote junto o equipo por equipo.",
        inputs: "Equipos devueltos por el responsable.",
        outputs: "Cierre masivo (mismo documento) o individual (documento nuevo).",
        rules: ["Si algún equipo del lote no se devuelve, no se le sube devolución y sigue el flujo de pérdida."]
      },
      {
        id: "cm_cierre", type: "doc", lane: "org", zone: "devol",
        x: 2380, y: 593, w: 214, h: 94, lines: ["Masiva (sin huella) o", "Individual (con huella)"], badge: "Cargo cerrado",
        actor: "Colaborador + AppSheet",
        summary: "En masiva se firma el mismo cargo sin nueva huella anotando faltantes; en individual se emite cargo por equipo con firma y huella.",
        inputs: "Equipos verificados y fecha de fin.",
        outputs: "Asignaciones devueltas en Cargo cerrado.",
        rules: ["Soporte TI actualiza a mano el estado de cada activo devuelto."]
      },
      {
        id: "cm_fin", type: "end", lane: "ti", zone: "devol",
        x: 2565, y: 133, w: 70, h: 70, lines: ["Fin"],
        actor: "Cierre de lote",
        summary: "Flota entregada y cerrada con trazabilidad individual por activo en la base de datos.",
        inputs: "Evidencias vinculadas por equipo.",
        outputs: "Inventario listo para siguiente campaña o asignación.",
        rules: ["Conserva historial por cada serie individual."]
      }
    ],
    edges: [
      { id: "cm_e1", from: "cm_ini", to: "cm_login", zone: "seleccion", pts: [[305, 133], [495, 133], [495, 318]] },
      { id: "cm_e2", from: "cm_login", to: "cm_sel", zone: "seleccion", pts: [[597, 363], [640, 363], [640, 133], [671, 133]] },
      { id: "cm_e3", from: "cm_sel", to: "cm_gw_hom", zone: "seleccion", pts: [[879, 133], [945, 133], [945, 363], [987, 363]] },
      { id: "cm_e4", from: "cm_gw_hom", to: "cm_fix", zone: "seleccion", kind: "no", label: "No", labelAt: [1108, 245], pts: [[1085, 305], [1085, 173]] },
      { id: "cm_e5", from: "cm_fix", to: "cm_sel", zone: "seleccion", kind: "no", pts: [[988, 112], [879, 112]] },
      { id: "cm_e6", from: "cm_gw_hom", to: "cm_pdf", zone: "emision", kind: "yes", label: "Sí (homogéneo)", labelAt: [1300, 343], pts: [[1183, 363], [1410, 363], [1410, 777]] },
      { id: "cm_e7", from: "cm_pdf", to: "cm_firma", zone: "emision", pts: [[1512, 823], [1675, 823], [1675, 637]] },
      { id: "cm_e8", from: "cm_firma", to: "cm_upload", zone: "emision", label: "1 escaneo", labelAt: [1855, 573], pts: [[1774, 593], [1940, 593], [1940, 776]] },
      { id: "cm_e9", from: "cm_upload", to: "cm_gw_dev", zone: "devol", kind: "dashed", label: "Al devolver", labelAt: [2125, 800], pts: [[2047, 823], [2195, 823], [2195, 188]] },
      { id: "cm_e10", from: "cm_gw_dev", to: "cm_cierre", zone: "devol", kind: "yes", label: "2 opciones", labelAt: [2335, 114], pts: [[2287, 133], [2380, 133], [2380, 546]] },
      { id: "cm_e11", from: "cm_cierre", to: "cm_fin", zone: "devol", kind: "yes", pts: [[2487, 593], [2565, 593], [2565, 168]] }
    ],
    walkthroughs: [
      {
        id: "cm_wt1",
        label: "Recorrido completo · Entrega masiva y cierre",
        steps: [
          { node: "cm_ini", edge: null, note: "Se requiere entregar varios equipos del mismo tipo a un responsable." },
          { node: "cm_login", edge: "cm_e1", note: "Soporte ingresa con DNI, valida correo corporativo y sincroniza datos." },
          { node: "cm_sel", edge: "cm_e2", note: "Filtra y selecciona el lote de equipos." },
          { node: "cm_gw_hom", edge: "cm_e3", note: "La Web App comprueba mismo responsable, empresa, sede, soporte y tipo." },
          { node: "cm_pdf", edge: "cm_e6", note: "Genera un solo PDF con todos los activos seleccionados." },
          { node: "cm_firma", edge: "cm_e7", note: "El colaborador firma una sola vez con su huella." },
          { node: "cm_upload", edge: "cm_e8", note: "Una sola subida replica el archivo a cada asignación → Cargo subido." },
          { node: "cm_gw_dev", edge: "cm_e9", note: "Al término del uso se elige devolución masiva o individual." },
          { node: "cm_cierre", edge: "cm_e10", note: "Se archiva la devolución en los equipos devueltos → Cargo cerrado." },
          { node: "cm_fin", edge: "cm_e11", note: "Fin del ciclo masivo." }
        ]
      }
    ]
  },

  protocolo: {
    id: "wa_protocolo",
    tabCode: "05",
    tabLabel: "Protocolo TI",
    title: "Web App 05 · Protocolo de informática y comunicaciones",
    size: [2260, 780],
    lanes: [
      { id: "appsheet", index: 0, label: "AppSheet", caption: "Vista del colaborador y archivo", color: "#2f7db3", y: 24, h: 232 },
      { id: "script", index: 1, label: "Web App y Drive", caption: "Plantilla oficial y PDF personalizado", color: "#6d59b8", y: 268, h: 232 },
      { id: "org", index: 2, label: "Capacitación y Firma", caption: "Colaborador: firma manuscrita y huella", color: "#1b5e4a", y: 512, h: 232 }
    ],
    views: {
      all: { label: "Flujo completo", mode: "all", x1: 0, x2: 2260 },
      emision: { label: "1. Emisión desde colaborador", mode: "zone", x1: 225, x2: 1210, title: "Tramo 1 · Selección del colaborador y generación del PDF" },
      firma: { label: "2. Capacitación, huella y archivo", mode: "zone", x1: 1230, x2: 2210, title: "Tramo 2 · Inducción, firma con huella y registro en AppSheet" }
    },
    nodes: [
      {
        id: "pr_ini", type: "start", lane: "appsheet", zone: "emision",
        x: 275, y: 140, w: 70, h: 70, lines: ["Inicio"],
        actor: "AppSheet · Soporte TI",
        summary: "Colaborador registrado en EMPLEADO (ingreso nuevo o reingreso) pendiente de formalizar políticas de TI.",
        inputs: "Ficha activa del colaborador.",
        outputs: "Apertura de vista del colaborador.",
        rules: ["Este documento pertenece a la persona, no a un activo físico."]
      },
      {
        id: "pr_acc", type: "task", lane: "appsheet", zone: "emision",
        x: 510, y: 140, w: 204, h: 88, lines: ["Ejecutar Generar", "protocolo en ficha"],
        actor: "AppSheet",
        summary: "Envía el identificador del colaborador desde su vista en AppSheet hacia la Web App 05.",
        inputs: "Botón Generar protocolo.",
        outputs: "Apertura de Web App con datos del colaborador.",
        rules: ["Usa la empresa del registro del colaborador."]
      },
      {
        id: "pr_web", type: "task", lane: "script", zone: "emision",
        x: 800, y: 384, w: 206, h: 90, lines: ["Mostrar datos y", "tomar plantilla Drive"],
        actor: "Web App 05 + Google Drive",
        summary: "Presenta el resumen del colaborador y carga la plantilla oficial de políticas de informática y comunicaciones.",
        inputs: "ID del colaborador y plantilla oficial en Drive.",
        outputs: "Documento personalizado listo para generar.",
        rules: ["El original en Drive permanece intacto."]
      },
      {
        id: "pr_pdf", type: "doc", lane: "script", zone: "emision",
        x: 1090, y: 384, w: 198, h: 90, lines: ["Generar y descargar", "Protocolo en PDF"],
        actor: "Web App 05",
        summary: "Produce el PDF personalizado con las normas de uso exclusivo laboral y prohibición de alterar hardware o software.",
        inputs: "Confirmación en Web App.",
        outputs: "PDF descargado e impreso.",
        rules: ["Opera en solo lectura respecto a Google Sheets."]
      },
      {
        id: "pr_cap", type: "task", lane: "org", zone: "firma",
        x: 1375, y: 628, w: 204, h: 88, lines: ["Capacitar y recabar", "firma + huella"],
        actor: "Soporte TI y Colaborador",
        summary: "Se explican las políticas de seguridad y uso aceptable, y el colaborador firma a mano con su huella digital.",
        inputs: "Protocolo impreso.",
        outputs: "Protocolo físico firmado con huella.",
        rules: ["Único documento del colaborador que exige firma manuscrita y huella."]
      },
      {
        id: "pr_scan", type: "doc", lane: "org", zone: "firma",
        x: 1655, y: 628, w: 192, h: 88, lines: ["Escanear documento", "en formato PDF"],
        actor: "Personal de TI · Escáner",
        summary: "Digitaliza el protocolo completo verificando legibilidad de datos, firma y huella.",
        inputs: "Documento firmado.",
        outputs: "Archivo PDF legible.",
        rules: ["Respaldo exigido en auditorías internas y externas."]
      },
      {
        id: "pr_arch", type: "task", lane: "appsheet", zone: "firma",
        x: 1935, y: 140, w: 214, h: 92, lines: ["Registrar en Formatos", "adicionales (AppSheet)"],
        actor: "AppSheet + Google Drive",
        summary: "Se crea el registro en FORMATOS_PROCEDIMIENTO_ADICIONALES del colaborador adjuntando el PDF escaneado.",
        inputs: "PDF escaneado y tipo Protocolo.",
        outputs: "Evidencia vinculada permanentemente al colaborador.",
        rules: ["En un reingreso futuro se archiva un nuevo protocolo actualizado."]
      },
      {
        id: "pr_fin", type: "end", lane: "appsheet", zone: "firma",
        x: 2175, y: 140, w: 70, h: 70, lines: ["Fin"],
        actor: "Cierre documental",
        summary: "Colaborador formalizado con políticas de TI aceptadas y archivadas.",
        inputs: "Registro guardado en AppSheet.",
        outputs: "Cumplimiento verificable por colaborador activo.",
        rules: ["Vinculado por ID_EMPLEADO."]
      }
    ],
    edges: [
      { id: "pr_e1", from: "pr_ini", to: "pr_acc", zone: "emision", pts: [[310, 140], [408, 140]] },
      { id: "pr_e2", from: "pr_acc", to: "pr_web", zone: "emision", pts: [[612, 140], [800, 140], [800, 339]] },
      { id: "pr_e3", from: "pr_web", to: "pr_pdf", zone: "emision", pts: [[903, 384], [991, 384]] },
      { id: "pr_e4", from: "pr_pdf", to: "pr_cap", zone: "firma", label: "Impreso", labelAt: [1255, 364], pts: [[1189, 384], [1375, 384], [1375, 584]] },
      { id: "pr_e5", from: "pr_cap", to: "pr_scan", zone: "firma", pts: [[1477, 628], [1559, 628]] },
      { id: "pr_e6", from: "pr_scan", to: "pr_arch", zone: "firma", label: "PDF firmado", labelAt: [1815, 606], pts: [[1751, 628], [1935, 628], [1935, 186]] },
      { id: "pr_e7", from: "pr_arch", to: "pr_fin", zone: "firma", kind: "yes", pts: [[2042, 140], [2140, 140]] }
    ],
    walkthroughs: [
      {
        id: "pr_wt1",
        label: "Recorrido completo · Emisión, firma y archivo del protocolo",
        steps: [
          { node: "pr_ini", edge: null, note: "Se abre la ficha del colaborador activo en AppSheet." },
          { node: "pr_acc", edge: "pr_e1", note: "Soporte pulsa Generar protocolo." },
          { node: "pr_web", edge: "pr_e2", note: "La Web App 05 toma los datos y la plantilla oficial de Drive." },
          { node: "pr_pdf", edge: "pr_e3", note: "Se descarga e imprime el PDF personalizado." },
          { node: "pr_cap", edge: "pr_e4", note: "Se capacita al colaborador y se recaba firma manuscrita y huella." },
          { node: "pr_scan", edge: "pr_e5", note: "Se escanea el documento completo." },
          { node: "pr_arch", edge: "pr_e6", note: "Se adjunta en Formatos adicionales del colaborador en AppSheet." },
          { node: "pr_fin", edge: "pr_e7", note: "Fin: protocolo archivado para auditoría." }
        ]
      }
    ]
  },

  usuarios: {
    id: "wa_usuarios",
    tabCode: "06",
    tabLabel: "Alta y baja cuentas",
    title: "Web App 06 · Formatos PDF de alta y baja de cuentas de usuario",
    size: [2420, 780],
    filters: [
      { id: "all", label: "Alta + Baja" },
      { id: "alta", label: "Solo Alta" },
      { id: "baja", label: "Solo Baja" }
    ],
    lanes: [
      { id: "sistemas", index: 0, label: "Sistemas externos y TI", caption: "Ejecución real de cuentas fuera de la app", color: "#546e7a", y: 24, h: 232 },
      { id: "appsheet", index: 1, label: "AppSheet", caption: "Documentación de cuentas y archivo", color: "#2f7db3", y: 268, h: 232 },
      { id: "script", index: 2, label: "Web App y Drive", caption: "Detección automática Alta / Baja y PDF", color: "#6d59b8", y: 512, h: 232 }
    ],
    views: {
      all: { label: "Flujo completo", mode: "all", x1: 0, x2: 2420 },
      registro: { label: "1. Cuentas y registro en AppSheet", mode: "zone", x1: 225, x2: 1180, title: "Tramo 1 · Acción en sistemas reales y documentación en AppSheet" },
      emision: { label: "2. Detección Alta/Baja y archivo", mode: "zone", x1: 1200, x2: 2370, title: "Tramo 2 · Criterio FECHA_SOLICITUD_BAJA, PDF sin firma y archivo" }
    },
    nodes: [
      {
        id: "us_ini", type: "start", lane: "sistemas", circuit: "both", zone: "registro",
        x: 275, y: 140, w: 70, h: 70, lines: ["Inicio"],
        actor: "Soporte TI / RR. HH.",
        summary: "Ingreso o cese comunicado por Recursos Humanos y validado con la jefatura del área.",
        inputs: "Solicitud externa de accesos o aviso de fecha de cese.",
        outputs: "Ejecución técnica sobre los sistemas corporativos.",
        rules: ["El formato inicial de requerimiento de RR. HH. es externo a la app."]
      },
      {
        id: "us_ext", type: "task", lane: "sistemas", circuit: "both", zone: "registro",
        x: 515, y: 140, w: 214, h: 90, lines: ["Crear o desactivar cuentas", "en sistemas reales"],
        actor: "Soporte TI (fuera de la app)",
        summary: "Crea o revoca accesos en correo corporativo, dominio, VPN y sistemas de gestión.",
        inputs: "Listado aprobado de accesos (entre 17 tipos catalogados).",
        outputs: "Cuentas operativas o desactivadas.",
        rules: ["La aplicación no crea ni desactiva cuentas reales: documenta la gestión."]
      },
      {
        id: "us_reg_a", type: "task", lane: "appsheet", circuit: "alta", zone: "registro",
        x: 825, y: 332, w: 208, h: 76, lines: ["Alta: registrar solicitud", "y cuentas Activas"],
        actor: "AppSheet · USUARIOS_SISTEMA",
        summary: "Registra aprobador, grupo de red, fecha de alta y el detalle de cada cuenta creada.",
        inputs: "Cuentas dadas de alta.",
        outputs: "Solicitud sin fecha de baja.",
        rules: ["FECHA_SOLICITUD_BAJA permanece vacía en un trámite de alta."]
      },
      {
        id: "us_reg_b", type: "task", lane: "appsheet", circuit: "baja", zone: "registro",
        x: 825, y: 438, w: 208, h: 76, lines: ["Baja: cuentas Inactivas", "+ fecha solicitud baja"],
        actor: "AppSheet · USUARIOS_SISTEMA",
        summary: "Soporte pasa manualmente las cuentas y al colaborador a Inactivo y anota FECHA_SOLICITUD_BAJA.",
        inputs: "Cese del colaborador.",
        outputs: "Solicitud marcada con fecha de baja.",
        rules: ["El campo FECHA_SOLICITUD_BAJA define automáticamente que el formato es de baja."]
      },
      {
        id: "us_btn", type: "task", lane: "appsheet", circuit: "both", zone: "registro",
        x: 1095, y: 384, w: 186, h: 86, lines: ["Pulsar acción única", "Generar formato"],
        actor: "AppSheet",
        summary: "Un mismo botón en AppSheet sirve tanto para el formato de alta como para el de baja.",
        inputs: "Registro actualizado en USUARIOS_SISTEMA.",
        outputs: "Envío de datos a la Web App 06.",
        rules: ["Simplifica la interfaz operativa con una sola acción."]
      },
      {
        id: "us_gw", type: "decision", lane: "script", circuit: "both", zone: "emision",
        x: 1365, y: 628, w: 192, h: 114, lines: ["¿Tiene registrada", "fecha de baja?"],
        actor: "Web App 06 · Criterio",
        summary: "Evalúa FECHA_SOLICITUD_BAJA y el estado actual de las cuentas para elegir la plantilla oficial.",
        inputs: "Datos recibidos desde AppSheet.",
        outputs: "Formato PDF de Alta o Formato PDF de Baja.",
        rules: ["Refleja exactamente los estados actuales del detalle de cuentas."]
      },
      {
        id: "us_pdf_a", type: "doc", lane: "script", circuit: "alta", zone: "emision",
        x: 1680, y: 572, w: 200, h: 78, lines: ["Generar PDF Alta", "(sin firma)"],
        actor: "Web App 06 + Drive",
        summary: "Emite el formato oficial de alta de cuentas listo para descargar.",
        inputs: "Plantilla de alta por empresa.",
        outputs: "PDF de alta descargado.",
        rules: ["Las plantillas oficiales de alta y baja no llevan firma manuscrita."]
      },
      {
        id: "us_pdf_b", type: "doc", lane: "script", circuit: "baja", zone: "emision",
        x: 1680, y: 684, w: 200, h: 78, lines: ["Generar PDF Baja", "(sin firma)"],
        actor: "Web App 06 + Drive",
        summary: "Emite el formato oficial de baja dejando constancia de la revocación de accesos.",
        inputs: "Plantilla de baja por empresa.",
        outputs: "PDF de baja descargado.",
        rules: ["No requiere firma del colaborador."]
      },
      {
        id: "us_arch", type: "task", lane: "appsheet", circuit: "both", zone: "emision",
        x: 2015, y: 384, w: 214, h: 92, lines: ["Adjuntar PDF en Formatos", "adicionales (AppSheet)"],
        actor: "AppSheet + Google Drive",
        summary: "Soporte guarda el PDF descargado en FORMATOS_PROCEDIMIENTO_ADICIONALES vinculado al colaborador.",
        inputs: "PDF de alta o de baja.",
        outputs: "Evidencia de control de accesos archivada en Drive.",
        rules: ["La tabla almacena el nombre descriptivo del formato vinculado a la persona."]
      },
      {
        id: "us_fin", type: "end", lane: "appsheet", circuit: "both", zone: "emision",
        x: 2295, y: 384, w: 70, h: 70, lines: ["Fin"],
        actor: "Control de cuentas cerrado",
        summary: "Accesos lógicos documentados y respaldados en el expediente del colaborador.",
        inputs: "PDF archivado en AppSheet.",
        outputs: "Trazabilidad completa de altas y bajas.",
        rules: ["Complementa la recuperación de equipos físicos en un cese."]
      }
    ],
    edges: [
      { id: "us_e1", from: "us_ini", to: "us_ext", circuit: "both", zone: "registro", pts: [[310, 140], [408, 140]] },
      { id: "us_e2a", from: "us_ext", to: "us_reg_a", circuit: "alta", zone: "registro", kind: "yes", label: "Alta", labelAt: [665, 314], pts: [[622, 140], [665, 140], [665, 332], [721, 332]] },
      { id: "us_e2b", from: "us_ext", to: "us_reg_b", circuit: "baja", zone: "registro", kind: "no", label: "Baja", labelAt: [665, 456], pts: [[622, 140], [665, 140], [665, 438], [721, 438]] },
      { id: "us_e3a", from: "us_reg_a", to: "us_btn", circuit: "alta", zone: "registro", pts: [[929, 332], [965, 332], [965, 368], [1002, 368]] },
      { id: "us_e3b", from: "us_reg_b", to: "us_btn", circuit: "baja", zone: "registro", pts: [[929, 438], [965, 438], [965, 400], [1002, 400]] },
      { id: "us_e4", from: "us_btn", to: "us_gw", circuit: "both", zone: "emision", pts: [[1188, 384], [1365, 384], [1365, 571]] },
      { id: "us_e5a", from: "us_gw", to: "us_pdf_a", circuit: "alta", zone: "emision", kind: "yes", label: "No (Alta)", labelAt: [1515, 554], pts: [[1461, 610], [1515, 610], [1515, 572], [1580, 572]] },
      { id: "us_e5b", from: "us_gw", to: "us_pdf_b", circuit: "baja", zone: "emision", kind: "no", label: "Sí (Baja)", labelAt: [1515, 702], pts: [[1461, 646], [1515, 646], [1515, 684], [1580, 684]] },
      { id: "us_e6a", from: "us_pdf_a", to: "us_arch", circuit: "alta", zone: "emision", pts: [[1780, 572], [1860, 572], [1860, 372], [1908, 372]] },
      { id: "us_e6b", from: "us_pdf_b", to: "us_arch", circuit: "baja", zone: "emision", pts: [[1780, 684], [1880, 684], [1880, 398], [1908, 398]] },
      { id: "us_e7", from: "us_arch", to: "us_fin", circuit: "both", zone: "emision", kind: "yes", pts: [[2122, 384], [2260, 384]] }
    ],
    walkthroughs: [
      {
        id: "us_wt_alta",
        label: "Recorrido 1 · Alta de cuentas de usuario",
        steps: [
          { node: "us_ini", edge: null, note: "RR. HH. envía el requerimiento aprobado de accesos para un ingreso." },
          { node: "us_ext", edge: "us_e1", note: "Soporte TI crea las cuentas reales en correo, dominio y sistemas." },
          { node: "us_reg_a", edge: "us_e2a", note: "Documenta la solicitud y cada cuenta activa en AppSheet." },
          { node: "us_btn", edge: "us_e3a", note: "Pulsa Generar formato." },
          { node: "us_gw", edge: "us_e4", note: "Al no existir fecha de baja, la Web App selecciona el trámite de Alta." },
          { node: "us_pdf_a", edge: "us_e5a", note: "Genera y descarga el PDF de alta (sin firma)." },
          { node: "us_arch", edge: "us_e6a", note: "Se archiva en Formatos adicionales del colaborador." },
          { node: "us_fin", edge: "us_e7", note: "Fin del registro de alta." }
        ]
      },
      {
        id: "us_wt_baja",
        label: "Recorrido 2 · Baja de cuentas al cese",
        steps: [
          { node: "us_ini", edge: null, note: "RR. HH. comunica el cese del colaborador." },
          { node: "us_ext", edge: "us_e1", note: "Soporte TI revoca los accesos en los sistemas corporativos." },
          { node: "us_reg_b", edge: "us_e2b", note: "Marca cuentas en Inactivo y registra FECHA_SOLICITUD_BAJA en AppSheet." },
          { node: "us_btn", edge: "us_e3b", note: "Pulsa el mismo botón Generar formato." },
          { node: "us_gw", edge: "us_e4", note: "Al detectar fecha de baja, la Web App prepara el formato de Baja." },
          { node: "us_pdf_b", edge: "us_e5b", note: "Descarga el PDF de baja (sin firma)." },
          { node: "us_arch", edge: "us_e6b", note: "Lo adjunta en Formatos adicionales del colaborador." },
          { node: "us_fin", edge: "us_e7", note: "Fin del registro de baja." }
        ]
      }
    ]
  }
};
