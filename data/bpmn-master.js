/* Diagrama maestro BPMN (Inicio -> Fin) anonimizado y verificado de IT Assets Traceability App */
window.IT_ASSETS_BPMN_MASTER = {
  id: "master",
  title: "Flujo maestro de extremo a extremo (BPMN)",
  subtitle: "Del registro inicial al cierre y cambio de estado · 6 carriles · 6 Web Apps · Inicio a Fin",
  size: [3240, 1170],
  lanes: [
    { id: "org", index: 0, label: "Colaborador / Jefatura", caption: "Solicitudes, firma física y huella", color: "#546e7a", y: 24, h: 176 },
    { id: "ti", index: 1, label: "Personal de TI", caption: "Operación, inspección y decisiones", color: "#1b5e4a", y: 210, h: 176 },
    { id: "appsheet", index: 2, label: "AppSheet", caption: "Interfaz web/móvil y validaciones", color: "#2f7db3", y: 396, h: 176 },
    { id: "script", index: 3, label: "Apps Script", caption: "6 Web Apps documentales y QR", color: "#6d59b8", y: 582, h: 176 },
    { id: "sheets", index: 4, label: "Google Sheets", caption: "2 libros · 31 tablas · 175 campos", color: "#299765", y: 768, h: 176 },
    { id: "drive", index: 5, label: "Drive / Físico", caption: "Plantillas, PDF, QR, impresora y escáner", color: "#c98a1c", y: 954, h: 176 }
  ],
  /* Las zonas definen el rango horizontal real de sus nodos; el motor ajusta el zoom al aspecto real de pantalla manteniendo los 6 carriles alineados */
  views: {
    all: { label: "Flujo completo", mode: "all", x1: 0, x2: 3240 },
    ingreso: { label: "1. Colaborador y cuentas", mode: "zone", x1: 220, x2: 1030, title: "Etapa 1 · Ingreso de colaborador, cuentas y protocolo" },
    activo: { label: "2. Alta de activo y QR", mode: "zone", x1: 1040, x2: 1535, title: "Etapa 2 · Registro de activo y etiquetado QR" },
    asignacion: { label: "3. Asignación y cargos", mode: "zone", x1: 1545, x2: 2295, title: "Etapa 3 · Validación de asignación y cargos firmados" },
    operacion: { label: "4. Operación, QR y cierre", mode: "zone", x1: 2305, x2: 3210, title: "Etapa 4 · Consulta QR, incidencias, devolución y cierre" }
  },
  nodes: [
    /* --- INICIO Y BIFURCACIÓN --- */
    {
      id: "n_inicio", type: "start", lane: "ti", circuit: "both", zone: "ingreso",
      x: 270, y: 298, w: 72, h: 72, lines: ["Inicio"],
      actor: "Personal de TI",
      summary: "Arranca el ciclo operativo ante un ingreso de colaborador, un equipo nuevo o una necesidad de asignación.",
      inputs: "Requerimiento de Jefatura, Recursos Humanos o inventario TI.",
      outputs: "Activación del circuito de colaborador o del circuito de activo físico.",
      rules: ["Todo acceso a la aplicación requiere cuenta corporativa autorizada del área de TI."]
    },
    {
      id: "n_gw_origen", type: "decision", lane: "ti", circuit: "both", zone: "ingreso",
      x: 445, y: 298, w: 164, h: 104, lines: ["¿Qué proceso", "inicia?"],
      actor: "Personal de TI",
      summary: "Separa de forma estricta la gobernanza documental del colaborador (persona) de la custodia patrimonial del equipo físico.",
      inputs: "Tipo de solicitud recibida por soporte.",
      outputs: "Rama Colaborador (alta, cuentas y protocolo) o Rama Activo (registro y QR).",
      rules: [
        "Protocolo y formatos de alta/baja pertenecen al colaborador.",
        "Cargos de entrega y devolución pertenecen a la asignación del activo físico."
      ]
    },

    /* --- TRAMO 1: CIRCUITO COLABORADOR --- */
    {
      id: "n_sol_ingreso", type: "task", lane: "org", circuit: "colaborador", zone: "ingreso",
      x: 665, y: 112, w: 196, h: 86, lines: ["Solicitud externa", "de ingreso / accesos"],
      actor: "Jefatura y Recursos Humanos",
      summary: "Recursos Humanos valida el requerimiento de la jefatura y comunica qué accesos y equipos necesita la persona.",
      inputs: "Formato externo de ingreso (fuera de la aplicación).",
      outputs: "Aprobación para crear cuentas externas y registrar al colaborador.",
      rules: ["El formato de solicitud es externo; la aplicación no asocia puestos a perfiles automáticos de equipos."]
    },
    {
      id: "n_reg_colab", type: "task", lane: "appsheet", circuit: "colaborador", zone: "ingreso",
      x: 665, y: 484, w: 196, h: 90, lines: ["Registrar colaborador", "y cuentas creadas"],
      actor: "AppSheet · Soporte TI",
      summary: "Soporte TI registra la ficha del colaborador (régimen empleado u obrero) y documenta las cuentas creadas fuera de la app.",
      inputs: "Datos del colaborador, aprobador y cuentas activas en sistemas.",
      outputs: "Registro activo en el libro organizacional y detalle de cuentas.",
      rules: [
        "Las cuentas de correo, dominio, VPN y ERP se crean fuera de la app; la aplicación solo las documenta.",
        "En un reingreso se reactiva la ficha existente y se emiten un nuevo alta y un nuevo protocolo."
      ]
    },
    {
      id: "n_db_colab", type: "db", lane: "sheets", circuit: "colaborador", zone: "ingreso",
      x: 665, y: 856, w: 184, h: 86, lines: ["EMPLEADO y", "USUARIOS_SISTEMA"],
      actor: "Google Sheets (2 libros)",
      summary: "Persiste al colaborador en estado Activo, su estructura organizacional y las cuentas documentadas por tipo.",
      inputs: "Escritura directa desde AppSheet.",
      outputs: "Colaborador habilitado para recibir asignaciones de activos.",
      rules: ["Solo los colaboradores en estado Activo pueden recibir equipos en AppSheet."]
    },
    {
      id: "n_wa_colab", type: "subprocess", lane: "script", circuit: "colaborador", zone: "ingreso",
      x: 905, y: 670, w: 204, h: 96, lines: ["Web Apps: Alta", "y Protocolo TI"], badge: "Web Apps 05 y 06",
      webAppLinks: [
        { key: "protocolo", label: "Abrir 05 · Protocolo TI →" },
        { key: "usuarios", label: "Abrir 06 · Alta y baja cuentas →" }
      ],
      actor: "Google Apps Script",
      summary: "Genera el PDF de alta de cuentas (sin firma) y el Protocolo de Informática y Comunicaciones con la plantilla oficial de la empresa.",
      inputs: "Identificador del colaborador y cuentas registradas en Sheets.",
      outputs: "PDF de formato de alta y PDF del protocolo listo para capacitación.",
      rules: [
        "El formato de alta de cuentas no requiere firma manuscrita.",
        "El protocolo sí exige capacitación presencial, firma manuscrita y huella digital."
      ]
    },
    {
      id: "n_doc_colab", type: "doc", lane: "drive", circuit: "colaborador", zone: "ingreso",
      x: 905, y: 1042, w: 198, h: 92, lines: ["PDF Alta (sin firma)", "+ Protocolo firmado"],
      actor: "Google Drive · Escáner",
      summary: "Archiva el PDF de alta directamente y el protocolo escaneado tras la firma y huella del colaborador, vinculados a su ficha.",
      inputs: "Plantillas oficiales en Drive y protocolo firmado por el colaborador.",
      outputs: "Evidencia documental archivada en FORMATOS_PROCEDIMIENTO_ADICIONALES.",
      rules: ["Todo archivo escaneado queda en carpetas de acceso restringido al área de TI."]
    },

    /* --- TRAMO 2: ALTA DE ACTIVO Y ETIQUETA QR --- */
    {
      id: "n_reg_activo", type: "task", lane: "appsheet", circuit: "activo", zone: "activo",
      x: 1165, y: 484, w: 206, h: 94, lines: ["Registrar activo", "con serie única"],
      actor: "AppSheet · Soporte TI",
      summary: "Da de alta el equipo indicando empresa y sede del activo, categoría, tipo, marca, modelo, procedencia y jerarquía.",
      inputs: "Datos físicos del equipo, foto de evidencia y proveedor si es alquilado.",
      outputs: "Activo registrado en inventario disponible (En stock).",
      rules: [
        "La serie es obligatoria y única en todo el inventario.",
        "Empresa, sede, procedencia, marca, modelo y ubicación operativa son obligatorios.",
        "Periféricos se vinculan al equipo principal; accesorios se listan en la ficha sin crear otro activo."
      ]
    },
    {
      id: "n_db_activo", type: "db", lane: "sheets", circuit: "activo", zone: "activo",
      x: 1165, y: 856, w: 184, h: 86, lines: ["ACTIVO_TI", "(En stock)"],
      actor: "Google Sheets · Libro Activos",
      summary: "Almacena la ficha técnica del activo, sus especificaciones resumidas y su relación con equipos principales o proveedores.",
      inputs: "Formulario validado en AppSheet.",
      outputs: "Registro maestro único listo para etiquetado y asignación.",
      rules: ["La empresa y la sede del activo no cambian automáticamente si el colaborador rota."]
    },
    {
      id: "n_wa_etiqueta", type: "subprocess", lane: "script", circuit: "activo", zone: "activo",
      x: 1410, y: 670, w: 198, h: 94, lines: ["Web App: Generador", "de etiquetas QR"], badge: "Web App 01",
      webAppLinks: [{ key: "etiquetas", label: "Abrir 01 · Etiquetas QR →" }],
      actor: "Google Apps Script",
      summary: "Recibe el ID del activo desde AppSheet, muestra sus datos identificativos y genera la etiqueta PDF con código QR.",
      inputs: "Acción desde la ficha del activo en AppSheet.",
      outputs: "Archivo PDF con código QR listo para impresión.",
      rules: ["Opera en solo lectura frente a la base de datos."]
    },
    {
      id: "n_doc_qr", type: "doc", lane: "drive", circuit: "activo", zone: "activo",
      x: 1410, y: 1042, w: 192, h: 90, lines: ["Imprimir etiqueta", "y rotular equipo"],
      actor: "Impresora térmica · Físico",
      summary: "Imprime la etiqueta en impresora térmica configurada y la adhiere físicamente al equipo para habilitar su trazabilidad.",
      inputs: "PDF con código QR descargado de la Web App.",
      outputs: "Equipo rotulado e identificable por escaneo externo o interno.",
      rules: ["El etiquetado concluye al rotular el equipo; la consulta QR es una Web App independiente."]
    },

    /* --- TRAMO 3: ASIGNACIÓN Y CARGOS --- */
    {
      id: "n_gw_destino", type: "decision", lane: "appsheet", circuit: "activo", zone: "asignacion",
      x: 1655, y: 484, w: 176, h: 110, lines: ["¿Asignación a", "persona o sede?"],
      actor: "AppSheet · Validación",
      summary: "Evalúa el tipo de asignación y aplica las reglas de disponibilidad del equipo y vigencia del colaborador.",
      inputs: "Activo En stock sin asignación abierta + destino seleccionado.",
      outputs: "Asignación a persona (con cargo) o asignación de infraestructura a sede (sin cargo).",
      rules: [
        "No se puede asignar un activo que no esté En stock o ya tenga asignación abierta.",
        "No se puede asignar un equipo a un colaborador en estado Inactivo.",
        "La asignación a sede física solo admite activos de infraestructura y no lleva cargo."
      ]
    },
    {
      id: "n_asig_sede", type: "task", lane: "ti", circuit: "activo", zone: "asignacion",
      x: 1895, y: 298, w: 194, h: 84, lines: ["Asignar infraestructura", "a sede (sin cargo)"],
      actor: "Personal de TI · AppSheet",
      summary: "Registra la ubicación de equipos de red e infraestructura asignados a una sede física, sin emitir cargo personal.",
      inputs: "Activo de infraestructura y sede destino.",
      outputs: "Asignación registrada sin estado de cargo; equipo pasa a operación.",
      rules: ["Restricción del sistema: solo categoría Infraestructura puede asignarse a sede."]
    },
    {
      id: "n_reg_asig", type: "task", lane: "appsheet", circuit: "activo", zone: "asignacion",
      x: 1895, y: 484, w: 198, h: 90, lines: ["Crear asignación", "(Cargo pendiente)"], badge: "Auto",
      actor: "AppSheet · Soporte TI",
      summary: "Registra responsable, solicitante, soporte de TI y fecha de entrega; AppSheet calcula automáticamente el estado Cargo pendiente.",
      inputs: "Activo En stock, colaborador Activo y datos de entrega.",
      outputs: "Asignación abierta en espera de evidencia firmada.",
      rules: [
        "El estado del cargo se calcula por fórmula; ningún usuario lo edita a mano.",
        "Mientras el cargo siga pendiente, el equipo no puede pasar a En reparación."
      ]
    },
    {
      id: "n_gw_cargo", type: "decision", lane: "script", circuit: "activo", zone: "asignacion",
      x: 1895, y: 670, w: 176, h: 108, lines: ["¿Cargo individual", "o masivo?"],
      actor: "Apps Script · Selección",
      summary: "Define si se emite un cargo para un equipo puntual desde AppSheet o un solo cargo para varios equipos homogéneos.",
      inputs: "Una o varias asignaciones registradas para un responsable.",
      outputs: "Web App de cargos individuales o Web App de cargos masivos.",
      rules: ["Diez tipos de equipo generan cargo individual; cinco tipos admiten formato masivo."]
    },
    {
      id: "n_wa_cargo", type: "subprocess", lane: "script", circuit: "activo", zone: "asignacion",
      x: 2150, y: 670, w: 204, h: 96, lines: ["Web Apps: Cargo", "individual / masivo"], badge: "Web Apps 03 y 04",
      webAppLinks: [
        { key: "cargos", label: "Abrir 03 · Cargos individuales →" },
        { key: "masivos", label: "Abrir 04 · Cargos masivos →" }
      ],
      actor: "Google Apps Script",
      summary: "Toma la plantilla oficial de Drive según empresa y tipo del activo y genera el PDF con el acta de compromiso incluida.",
      inputs: "Datos de asignación (individual) o selección homogénea filtrada (masivo).",
      outputs: "PDF de cargo listo para firma manuscrita y huella.",
      rules: [
        "En cargos masivos se exige mismo responsable, empresa, sede, soporte y tipo de equipo.",
        "El cargo siempre usa la empresa y la sede del activo."
      ]
    },
    {
      id: "n_firma_entrega", type: "task", lane: "org", circuit: "activo", zone: "asignacion",
      x: 2150, y: 112, w: 198, h: 86, lines: ["Firmar cargo en", "papel y con huella"],
      actor: "Colaborador responsable",
      summary: "El colaborador revisa los datos del equipo y el acta de compromiso, firma de puño y letra y estampa su huella digital.",
      inputs: "PDF de cargo impreso por Soporte TI.",
      outputs: "Cargo físico firmado con respaldo legal para custodia patrimonial.",
      rules: ["Requisito de política interna: la firma y la huella son obligatorias en la entrega."]
    },
    {
      id: "n_subir_cargo", type: "doc", lane: "drive", circuit: "activo", zone: "asignacion",
      x: 2150, y: 1042, w: 204, h: 92, lines: ["Escanear y subir PDF", "→ Cargo subido"], badge: "Auto",
      actor: "Drive · AppSheet / Web App",
      summary: "Soporte TI escanea y sube el archivo (en cargos masivos la Web App lo copia automáticamente a todas las asignaciones).",
      inputs: "Cargo firmado y escaneado en PDF.",
      outputs: "Archivo guardado en Drive y estado automático Cargo subido en ASIGNACION.",
      rules: ["Una copia del cargo firmado se remite a Gestión Humana para el legajo del trabajador."]
    },
    {
      id: "n_db_asig", type: "db", lane: "sheets", circuit: "activo", zone: "asignacion",
      x: 2150, y: 856, w: 184, h: 84, lines: ["ASIGNACION", "(Cargo subido)"],
      actor: "Google Sheets · Libro Activos",
      summary: "Registra el vínculo directo al PDF en Drive y actualiza el estado calculado de la asignación.",
      inputs: "Subida desde AppSheet o Web App de cargos masivos.",
      outputs: "Asignación formalizada y auditable.",
      rules: ["Soporte TI actualiza el estado del activo a Asignado."]
    },

    /* --- TRAMO 4: OPERACIÓN, CONSULTA QR, INCIDENCIAS Y CIERRE --- */
    {
      id: "n_wa_qr", type: "subprocess", lane: "script", circuit: "activo", zone: "operacion",
      x: 2430, y: 670, w: 202, h: 96, lines: ["Operación y Web App", "Consulta QR"], badge: "Web App 02",
      webAppLinks: [{ key: "consulta", label: "Abrir 02 · Consulta QR →" }],
      actor: "Apps Script / AppSheet",
      summary: "Durante el uso del equipo, TI consulta al instante responsable, sede y estado mediante ficha digital QR (o abre edición en AppSheet).",
      inputs: "Escaneo del código QR adherido al equipo.",
      outputs: "Ficha digital de solo lectura exportable como imagen (validando correo corporativo TI).",
      rules: [
        "Quien escanee sin cuenta autorizada de TI no puede ver datos del responsable.",
        "El lector QR interno de AppSheet abre el registro editable."
      ]
    },
    {
      id: "n_gw_evento", type: "decision", lane: "ti", circuit: "both", zone: "operacion",
      x: 2430, y: 298, w: 182, h: 112, lines: ["¿Evento durante", "el ciclo de vida?"],
      actor: "Personal de TI",
      summary: "Gestiona los eventos operativos posteriores: reparación con posible respaldo, devolución por traslado o cese, o pérdida/robo.",
      inputs: "Incidencia técnica, rotación, traslado definitivo, cese o siniestro.",
      outputs: "Rama Reparación (continúa abierto) o Rama Cierre y devolución.",
      rules: [
        "Visitas temporales a otra sede no modifican la asignación ni el cargo.",
        "Si un equipo en uso entra en reparación, la asignación sigue abierta y puede prestarse un respaldo con cargo propio."
      ]
    },
    {
      id: "n_reparacion", type: "task", lane: "appsheet", circuit: "activo", zone: "operacion",
      x: 2430, y: 484, w: 204, h: 88, lines: ["En reparación", "(bloqueo sin cargo)"],
      actor: "AppSheet · Regla activa",
      summary: "Cambia el activo a En reparación manteniendo la asignación abierta hasta definir si retorna reparado o pasa a baja.",
      inputs: "Equipo averiado con cargo de entrega ya subido.",
      outputs: "Retorno a Operación (Asignado) o paso a cierre por baja definitiva.",
      rules: [
        "Bloqueo activo: no permite pasar a En reparación si la asignación tiene Cargo pendiente.",
        "El diagnóstico y mantenimiento técnico se gestionan fuera de la app."
      ]
    },
    {
      id: "n_cierre_doc", type: "doc", lane: "drive", circuit: "both", zone: "operacion",
      x: 2715, y: 1042, w: 210, h: 96, lines: ["Devolución (sin huella)", "o Baja de cuentas"], badge: "Cargo cerrado",
      actor: "Drive · Colaborador / TI",
      summary: "En devolución se firma el mismo cargo sin nueva huella y se registra fecha de fin; en pérdida se anota el hecho en el mismo cargo; en cese se emite además el PDF de baja de cuentas sin firma.",
      inputs: "Mismo cargo de entrega (o cargo individual en devolución parcial) y fecha de cierre.",
      outputs: "PDF archivado en Drive y estado automático Cargo cerrado en la asignación.",
      rules: [
        "La devolución usa el mismo documento de entrega, sin repetir la huella digital.",
        "En robo o pérdida se adjunta observación en el mismo cargo para valoración contable y descuento externo."
      ]
    },
    {
      id: "n_estado_manual", type: "task", lane: "ti", circuit: "activo", zone: "operacion",
      x: 2970, y: 298, w: 206, h: 94, lines: ["Inspeccionar equipo y", "cambiar estado manual"], badge: "Manual",
      actor: "Personal de TI → AppSheet",
      summary: "Al cerrar la asignación, Soporte TI verifica el estado físico y operativo del equipo y lo actualiza a mano en AppSheet.",
      inputs: "Equipo devuelto o reporte de siniestro / baja.",
      outputs: "Activo actualizado en Sheets: En stock, Malogrado, Baja definitiva o Devuelto (alquilados).",
      rules: [
        "Cerrar una asignación nunca cambia automáticamente el estado del activo (decisión de gerencia).",
        "El estado Devuelto aplica exclusivamente a equipos de procedencia alquilada."
      ]
    },
    {
      id: "n_db_cierre", type: "db", lane: "sheets", circuit: "both", zone: "operacion",
      x: 2970, y: 856, w: 188, h: 86, lines: ["Historial auditable", "en Google Sheets"],
      actor: "Google Sheets (2 libros)",
      summary: "Conserva la trazabilidad completa de asignaciones cerradas, cambios de estado y evidencias documentales vinculadas.",
      inputs: "Actualización manual de estado y cierre documental.",
      outputs: "Base lista para consultas futuras, auditorías y nuevos ciclos de asignación.",
      rules: ["Un mismo activo conserva todo su historial de asignaciones a lo largo de su vida útil."]
    },
    {
      id: "n_fin", type: "end", lane: "ti", circuit: "both", zone: "operacion",
      x: 3160, y: 298, w: 74, h: 74, lines: ["Fin"],
      actor: "Cierre de ciclo",
      summary: "El proceso queda documentado con evidencia verificable en Drive y estado consistente en la base de datos.",
      inputs: "Asignación cerrada, documentos archivados y estado del activo actualizado.",
      outputs: "Trazabilidad completa disponible para control interno o reasignación.",
      rules: ["Si el equipo vuelve a En stock, queda listo para iniciar un nuevo ciclo de asignación."]
    }
  ],
  edges: [
    /* Inicio -> Decisión */
    { id: "e_start", from: "n_inicio", to: "n_gw_origen", circuit: "both", zone: "ingreso", pts: [[306, 298], [363, 298]] },

    /* Rama Colaborador */
    { id: "e_to_colab", from: "n_gw_origen", to: "n_sol_ingreso", circuit: "colaborador", zone: "ingreso", kind: "yes", label: "Colaborador", labelAt: [498, 112], pts: [[445, 246], [445, 112], [567, 112]] },
    { id: "e_sol_reg", from: "n_sol_ingreso", to: "n_reg_colab", circuit: "colaborador", zone: "ingreso", pts: [[665, 155], [665, 439]] },
    { id: "e_regc_db", from: "n_reg_colab", to: "n_db_colab", circuit: "colaborador", zone: "ingreso", pts: [[665, 529], [665, 813]] },
    { id: "e_regc_wa", from: "n_reg_colab", to: "n_wa_colab", circuit: "colaborador", zone: "ingreso", pts: [[763, 484], [905, 484], [905, 622]] },
    { id: "e_wac_doc", from: "n_wa_colab", to: "n_doc_colab", circuit: "colaborador", zone: "ingreso", label: "PDF / firma", labelAt: [960, 860], pts: [[905, 718], [905, 996]] },
    { id: "e_colab_habilita", from: "n_db_colab", to: "n_gw_destino", circuit: "colaborador", zone: "asignacion", kind: "dashed", label: "Colaborador Activo habilita asignación", labelAt: [1305, 932], pts: [[757, 892], [1035, 892], [1035, 944], [1560, 944], [1560, 512], [1587, 512]] },

    /* Rama Activo físico */
    { id: "e_to_activo", from: "n_gw_origen", to: "n_reg_activo", circuit: "activo", zone: "activo", kind: "yes", label: "Activo físico", labelAt: [535, 368], pts: [[527, 298], [545, 298], [545, 390], [1165, 390], [1165, 437]] },
    { id: "e_rega_db", from: "n_reg_activo", to: "n_db_activo", circuit: "activo", zone: "activo", pts: [[1165, 531], [1165, 813]] },
    { id: "e_rega_etq", from: "n_reg_activo", to: "n_wa_etiqueta", circuit: "activo", zone: "activo", pts: [[1268, 484], [1410, 484], [1410, 623]] },
    { id: "e_etq_qr", from: "n_wa_etiqueta", to: "n_doc_qr", circuit: "activo", zone: "activo", pts: [[1410, 717], [1410, 997]] },
    { id: "e_qr_dest", from: "n_doc_qr", to: "n_gw_destino", circuit: "activo", zone: "asignacion", label: "Rotulado", labelAt: [1525, 1020], pts: [[1506, 1042], [1545, 1042], [1545, 484], [1567, 484]] },

    /* Decisión Persona vs Sede */
    { id: "e_dest_sede", from: "n_gw_destino", to: "n_asig_sede", circuit: "activo", zone: "asignacion", kind: "no", label: "Sede (Infraestructura)", labelAt: [1730, 298], pts: [[1655, 429], [1655, 298], [1798, 298]] },
    { id: "e_sede_op", from: "n_asig_sede", to: "n_wa_qr", circuit: "activo", zone: "operacion", kind: "no", label: "Sin cargo", labelAt: [2285, 275], pts: [[1992, 298], [2305, 298], [2305, 650], [2329, 650]] },
    { id: "e_dest_pers", from: "n_gw_destino", to: "n_reg_asig", circuit: "activo", zone: "asignacion", kind: "yes", label: "Persona", labelAt: [1770, 466], pts: [[1743, 484], [1796, 484]] },

    /* Asignación -> Cargos -> Firma -> Subida */
    { id: "e_asig_gwc", from: "n_reg_asig", to: "n_gw_cargo", circuit: "activo", zone: "asignacion", pts: [[1895, 529], [1895, 616]] },
    { id: "e_gwc_wa", from: "n_gw_cargo", to: "n_wa_cargo", circuit: "activo", zone: "asignacion", kind: "yes", label: "Indiv. / Masivo", labelAt: [2016, 650], pts: [[1983, 670], [2048, 670]] },
    { id: "e_wa_firma", from: "n_wa_cargo", to: "n_firma_entrega", circuit: "activo", zone: "asignacion", label: "PDF impreso", labelAt: [2198, 200], pts: [[2150, 622], [2150, 155]] },
    { id: "e_firma_sub", from: "n_firma_entrega", to: "n_subir_cargo", circuit: "activo", zone: "asignacion", label: "Firmado + huella", labelAt: [2258, 175], pts: [[2249, 112], [2280, 112], [2280, 1042], [2252, 1042]] },
    { id: "e_sub_db", from: "n_subir_cargo", to: "n_db_asig", circuit: "activo", zone: "asignacion", pts: [[2150, 996], [2150, 898]] },
    { id: "e_db_op", from: "n_db_asig", to: "n_wa_qr", circuit: "activo", zone: "operacion", kind: "yes", label: "En uso", labelAt: [2325, 836], pts: [[2242, 856], [2430, 856], [2430, 718]] },

    /* Operación -> Eventos -> Reparación o Cierre */
    { id: "e_op_ev", from: "n_wa_qr", to: "n_gw_evento", circuit: "activo", zone: "operacion", pts: [[2531, 670], [2575, 670], [2575, 326], [2512, 326]] },
    { id: "e_ev_rep", from: "n_gw_evento", to: "n_reparacion", circuit: "activo", zone: "operacion", kind: "no", label: "Reparación", labelAt: [2480, 412], pts: [[2430, 354], [2430, 440]] },
    { id: "e_rep_op", from: "n_reparacion", to: "n_wa_qr", circuit: "activo", zone: "operacion", kind: "yes", label: "Reparado", labelAt: [2380, 580], pts: [[2430, 528], [2430, 622]] },
    { id: "e_ev_cierre", from: "n_gw_evento", to: "n_cierre_doc", circuit: "both", zone: "operacion", kind: "yes", label: "Devolución / Cese / Pérdida", labelAt: [2715, 275], pts: [[2521, 298], [2715, 298], [2715, 994]] },
    { id: "e_cierre_man", from: "n_cierre_doc", to: "n_estado_manual", circuit: "activo", zone: "operacion", label: "Cargo cerrado", labelAt: [2842, 1020], pts: [[2820, 1042], [2848, 1042], [2848, 298], [2867, 298]] },
    { id: "e_man_db", from: "n_estado_manual", to: "n_db_cierre", circuit: "both", zone: "operacion", pts: [[2970, 345], [2970, 813]] },
    { id: "e_man_fin", from: "n_estado_manual", to: "n_fin", circuit: "both", zone: "operacion", kind: "yes", pts: [[3073, 298], [3123, 298]] }
  ],
  walkthroughs: [
    {
      id: "wt_entrega",
      label: "Recorrido 1 · Alta, QR y asignación individual",
      steps: [
        { node: "n_inicio", edge: null, note: "El equipo de soporte recibe un equipo nuevo para ingresar al inventario y asignarlo." },
        { node: "n_gw_origen", edge: "e_start", note: "Se toma la rama de Activo físico para registrar el equipo y rotularlo." },
        { node: "n_reg_activo", edge: "e_to_activo", note: "En AppSheet se cargan serie única, empresa, sede, procedencia, marca, modelo y ubicación." },
        { node: "n_db_activo", edge: "e_rega_db", note: "El equipo queda guardado en ACTIVO_TI con estado inicial En stock." },
        { node: "n_wa_etiqueta", edge: "e_rega_etq", note: "Desde AppSheet se abre la Web App 01 para generar la etiqueta PDF con código QR." },
        { node: "n_doc_qr", edge: "e_etq_qr", note: "Se imprime la etiqueta en la impresora térmica y se adhiere al equipo." },
        { node: "n_gw_destino", edge: "e_qr_dest", note: "AppSheet valida que el activo esté En stock, libre y el colaborador Activo." },
        { node: "n_reg_asig", edge: "e_dest_pers", note: "Se crea la asignación a persona; el estado del cargo nace automáticamente como Cargo pendiente." },
        { node: "n_gw_cargo", edge: "e_asig_gwc", note: "Al ser un equipo individual, se invoca el generador de cargos individuales." },
        { node: "n_wa_cargo", edge: "e_gwc_wa", note: "La Web App 03 toma la plantilla de Drive según empresa y tipo de equipo y emite el PDF." },
        { node: "n_firma_entrega", edge: "e_wa_firma", note: "El colaborador lee el acta de compromiso y firma el documento con su huella." },
        { node: "n_subir_cargo", edge: "e_firma_sub", note: "Soporte escanea y sube el PDF; AppSheet cambia automáticamente el estado a Cargo subido." },
        { node: "n_db_asig", edge: "e_sub_db", note: "La evidencia queda vinculada en ASIGNACION y el activo queda Asignado." },
        { node: "n_wa_qr", edge: "e_db_op", note: "Durante toda la operación el equipo puede consultarse en segundos escaneando su QR." }
      ]
    },
    {
      id: "wt_colaborador",
      label: "Recorrido 2 · Ingreso, cuentas y protocolo del colaborador",
      steps: [
        { node: "n_inicio", edge: null, note: "Llega un aviso de ingreso de un nuevo colaborador." },
        { node: "n_gw_origen", edge: "e_start", note: "Se sigue la rama de Colaborador para formalizar su ficha y documentos personales." },
        { node: "n_sol_ingreso", edge: "e_to_colab", note: "Jefatura y Recursos Humanos definen en formato externo los accesos y equipos requeridos." },
        { node: "n_reg_colab", edge: "e_sol_reg", note: "TI crea las cuentas fuera de la app y documenta al colaborador y sus cuentas en AppSheet." },
        { node: "n_db_colab", edge: "e_regc_db", note: "Queda guardado en EMPLEADO (Activo) y USUARIOS_SISTEMA." },
        { node: "n_wa_colab", edge: "e_regc_wa", note: "Las Web Apps 05 y 06 generan el PDF de alta de cuentas y el Protocolo de Informática." },
        { node: "n_doc_colab", edge: "e_wac_doc", note: "El alta se archiva sin firma; el protocolo se archiva escaneado tras capacitación, firma y huella." },
        { node: "n_gw_destino", edge: "e_colab_habilita", note: "Con su ficha en estado Activo, el colaborador queda habilitado para recibir activos." }
      ]
    },
    {
      id: "wt_infra",
      label: "Recorrido 3 · Infraestructura asignada a sede (sin cargo)",
      steps: [
        { node: "n_reg_activo", edge: null, note: "Se registra un equipo de categoría Infraestructura (switch, AP, router o NVR) con serie única." },
        { node: "n_wa_etiqueta", edge: "e_rega_etq", note: "Se genera su etiqueta QR y se rotula el equipo." },
        { node: "n_gw_destino", edge: "e_qr_dest", note: "Al asignar, el destino es una sede física (restringido exclusivamente a Infraestructura)." },
        { node: "n_asig_sede", edge: "e_dest_sede", note: "Se asigna a la sede sin emitir cargo personal ni guardar estado de cargo." },
        { node: "n_wa_qr", edge: "e_sede_op", note: "El equipo pasa directo a operación y queda consultable por QR." }
      ]
    },
    {
      id: "wt_cierre",
      label: "Recorrido 4 · Reparación, devolución o cese hasta Fin",
      steps: [
        { node: "n_wa_qr", edge: null, note: "El equipo está asignado en operación y ocurre un evento de ciclo de vida." },
        { node: "n_gw_evento", edge: "e_op_ev", note: "Soporte TI evalúa si entra a reparación o si corresponde cerrar la asignación." },
        { node: "n_reparacion", edge: "e_ev_rep", note: "Si va a reparación, AppSheet exige que no tenga Cargo pendiente; la asignación sigue abierta." },
        { node: "n_cierre_doc", edge: "e_ev_cierre", note: "En devolución o cese se firma el mismo cargo sin huella nueva (y en cese se emite PDF de baja de cuentas) → Cargo cerrado." },
        { node: "n_estado_manual", edge: "e_cierre_man", note: "Soporte TI inspecciona físicamente el equipo y cambia a mano su estado (En stock, Baja o Devuelto)." },
        { node: "n_db_cierre", edge: "e_man_db", note: "Google Sheets conserva el historial completo de asignaciones y estados para auditoría." },
        { node: "n_fin", edge: "e_man_fin", note: "Fin del ciclo: trazabilidad completa cerrada y verificable." }
      ]
    }
  ]
};
