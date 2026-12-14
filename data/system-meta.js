/* Metadatos verificados y anonimizados de IT Assets Traceability App */
window.IT_ASSETS_DATA = {
  kpis: [
    { value: "4", label: "Capas en Google Workspace" },
    { value: "6", label: "Web Apps en Apps Script" },
    { value: "31", label: "Tablas en 2 libros (175 campos)" },
    { value: "S/ 0", label: "Costo adicional de licencia" }
  ],
  archNodes: [
    {
      id: "ti",
      zone: "external",
      tag: "Actor principal",
      title: "Personal de TI",
      sub: "Web / móvil · registro y subida PDF",
      accent: "#1b5e4a",
      x: 24, y: 58, w: 190, h: 108,
      summary: "Soporte TI y Jefatura de TI operan la aplicación desde escritorio o celular con la misma interfaz y menús.",
      bullets: [
        "Registra activos, asignaciones, colaboradores y cuentas de sistema desde oficina o sede.",
        "Actualiza manualmente el estado del activo tras la inspección física en cada devolución o incidencia.",
        "Una sola cuenta administradora puede eliminar registros; el resto opera sin permiso de borrado."
      ]
    },
    {
      id: "escaner",
      zone: "external",
      tag: "Digitalización",
      title: "Escáner PDF",
      sub: "Digitaliza cargos y protocolos",
      accent: "#546e7a",
      x: 24, y: 204, w: 190, h: 86,
      summary: "Convierte los documentos firmados en papel y con huella en archivos PDF legibles para archivo en Drive.",
      bullets: [
        "Digitaliza cargos individuales, cargos masivos y protocolos de informática firmados.",
        "Permite conservar en la misma asignación tanto la entrega como la devolución firmada."
      ]
    },
    {
      id: "colaborador",
      zone: "external",
      tag: "Responsable",
      title: "Colaborador",
      sub: "No usa la app · firma papel + huella",
      accent: "#546e7a",
      x: 24, y: 328, w: 190, h: 108,
      summary: "Recibe los equipos y formaliza la custodia o políticas mediante firma manuscrita y huella digital.",
      bullets: [
        "No requiere licencia ni acceso a AppSheet ni a las Web Apps.",
        "Firma el cargo de entrega con huella (y la devolución en el mismo documento sin repetir huella).",
        "Firma con huella el Protocolo de Informática y Comunicaciones tras la capacitación."
      ]
    },
    {
      id: "appsheet",
      zone: "workspace",
      tag: "Capa 01 · Interfaz móvil y web",
      title: "AppSheet",
      sub: "Formularios, validaciones y modo offline",
      accent: "#2f7db3",
      x: 280, y: 170, w: 224, h: 156,
      summary: "Aplicación operativa incluida en Google Workspace Core para gestión diaria, validaciones y trabajo sin conexión en sedes remotas.",
      bullets: [
        "Valida serie única obligatoria, activo En stock sin asignación abierta y colaborador Activo.",
        "Impide pasar a En reparación un equipo cuya asignación mantiene Cargo pendiente.",
        "Calcula automáticamente el estado del cargo (Pendiente → Subido → Cerrado) según archivos adjuntos.",
        "Incluye lector QR integrado para abrir la ficha editable y panel con totales de inventario."
      ]
    },
    {
      id: "sheets",
      zone: "workspace",
      tag: "Capa 02 · Persistencia relacional",
      title: "Google Sheets",
      sub: "2 libros · 31 tablas · 175 campos",
      accent: "#299765",
      x: 590, y: 48, w: 236, h: 112,
      summary: "Almacena todo el inventario, historial de asignaciones, cuentas, documentos vinculados y catálogos en dos libros separados.",
      bullets: [
        "Libro de Activos TI: 24 tablas y 145 campos (inventario, asignaciones, accesos, formatos y catálogos técnicos).",
        "Libro Organizacional: 7 tablas y 30 campos (empresas, sedes físicas, ubicaciones, áreas, puestos y colaboradores).",
        "Soporta operación multisede dentro de las licencias existentes sin servidor ni base de datos externa."
      ]
    },
    {
      id: "script",
      zone: "workspace",
      tag: "Capa 03 · Servicios documentales",
      title: "Google Apps Script",
      sub: "6 Web Apps · QR y PDF oficiales",
      accent: "#6d59b8",
      x: 590, y: 186, w: 236, h: 136,
      summary: "Seis aplicaciones web dedicadas que generan etiquetas QR, ficha digital de consulta y documentos oficiales en PDF.",
      bullets: [
        "5 Web Apps en solo lectura: etiquetas QR, consulta QR, cargos individuales, protocolo y alta/baja de cuentas.",
        "1 Web App con escritura controlada (cargos masivos): valida encabezado homogéneo y replica el PDF firmado a cada asignación.",
        "Valida correo corporativo de TI en Consulta QR y en Cargos masivos para evitar exposición de datos."
      ]
    },
    {
      id: "drive",
      zone: "workspace",
      tag: "Capa 04 · Plantillas y repositorio",
      title: "Google Drive",
      sub: "Plantillas oficiales y PDF escaneados",
      accent: "#c98a1c",
      x: 590, y: 348, w: 236, h: 102,
      summary: "Resguarda las plantillas oficiales vigentes por empresa y tipo de equipo, así como los PDF firmados y escaneados.",
      bullets: [
        "Plantillas de cargos individuales (10 tipos) y masivos (5 tipos) en hojas de cálculo oficiales sin modificar originales.",
        "Plantillas de protocolo y formatos de alta/baja en documentos oficiales por empresa.",
        "Carpetas restringidas al área de TI donde quedan vinculados los documentos de respaldo."
      ]
    },
    {
      id: "camara",
      zone: "device",
      tag: "Verificación en campo",
      title: "Celular con cámara",
      sub: "Escanea QR → Ficha digital TI",
      accent: "#1b5e4a",
      x: 892, y: 146, w: 194, h: 96,
      summary: "Permite consultar en segundos responsable, sede y estado de un activo físico rotulado sin abrir AppSheet.",
      bullets: [
        "Abre la Web App de consulta QR y valida que la sesión pertenezca al equipo de TI.",
        "Muestra ficha digital de solo lectura exportable como imagen."
      ]
    },
    {
      id: "impresora",
      zone: "device",
      tag: "Rotulado físico",
      title: "Impresora térmica",
      sub: "Imprime etiquetas adhesivas QR",
      accent: "#c98a1c",
      x: 892, y: 274, w: 194, h: 96,
      summary: "Emite las etiquetas físicas con código QR a partir del PDF generado por la Web App de etiquetas.",
      bullets: [
        "Impresión estandarizada en formato de etiqueta adhesiva para identificar cada activo en campo.",
        "Habilita tanto la consulta externa (ficha digital) como la búsqueda interna editable en AppSheet."
      ]
    }
  ],
  archLinks: [
    { id: "al1", from: "ti", to: "appsheet", bidir: true, label: "opera / consulta", labelAt: [218, 176], pts: [[214, 112], [242, 112], [242, 224], [280, 224]] },
    { id: "al2", from: "colaborador", to: "escaner", bidir: false, label: "papel firmado", labelAt: [119, 313], pts: [[119, 328], [119, 290]] },
    { id: "al3", from: "escaner", to: "ti", bidir: false, label: "PDF legible", labelAt: [119, 189], pts: [[119, 204], [119, 166]] },
    { id: "al4", from: "appsheet", to: "sheets", bidir: true, label: "lee y escribe", labelAt: [546, 94], pts: [[504, 214], [546, 214], [546, 104], [590, 104]] },
    { id: "al5", from: "appsheet", to: "script", bidir: false, label: "abre con ID", labelAt: [547, 245], pts: [[504, 254], [590, 254]] },
    { id: "al6", from: "appsheet", to: "drive", bidir: false, label: "archiva PDF", labelAt: [546, 415], pts: [[504, 294], [546, 294], [546, 399], [590, 399]] },
    { id: "al7", from: "sheets", to: "script", bidir: true, label: "solo lectura (salvo masivo)", labelAt: [708, 177], pts: [[708, 160], [708, 186]] },
    { id: "al8", from: "drive", to: "script", bidir: false, label: "copia plantilla", labelAt: [708, 339], pts: [[708, 348], [708, 322]] },
    { id: "al9", from: "script", to: "camara", bidir: true, label: "ficha QR TI", labelAt: [860, 184], pts: [[826, 224], [860, 224], [860, 194], [892, 194]] },
    { id: "al10", from: "script", to: "impresora", bidir: false, label: "PDF etiqueta", labelAt: [860, 338], pts: [[826, 286], [860, 286], [860, 322], [892, 322]] }
  ],
  circuits: [
    {
      id: "circuito-activo",
      tag: "Circuito A · Custodia patrimonial",
      title: "Ciclo de vida del activo físico y sus asignaciones",
      short: "Conecta el inventario técnico con las asignaciones y cargos firmados que respaldan la custodia del equipo.",
      steps: [
        "Registro con serie única",
        "Etiqueta QR",
        "Asignación validada",
        "Cargo físico + huella",
        "Escaneo y subida",
        "Consulta QR",
        "Devolución o cierre manual"
      ],
      bullets: [
        "Los cargos de entrega y devolución pertenecen a la asignación del activo físico.",
        "Equipos de infraestructura asignados a sede física no generan cargo personal.",
        "Al cerrar una asignación, Soporte TI inspecciona el equipo y cambia su estado a mano."
      ]
    },
    {
      id: "circuito-colaborador",
      tag: "Circuito B · Gobernanza de la persona",
      title: "Gobernanza documental del colaborador y cuentas",
      short: "Separa la documentación ligada al colaborador (protocolo y altas/bajas de accesos) de la custodia física.",
      steps: [
        "Ficha del colaborador",
        "Solicitud externa de ingreso",
        "Registro de cuentas",
        "PDF de alta (sin firma)",
        "Protocolo + huella",
        "Cese y PDF de baja"
      ],
      bullets: [
        "El Protocolo de Informática y Comunicaciones se vincula a la persona y exige capacitación, firma y huella.",
        "Las cuentas reales se crean o revocan fuera de la app; la aplicación documenta y emite PDF sin firma.",
        "En un reingreso se reactiva la ficha existente y se emiten nuevo alta y nuevo protocolo."
      ]
    }
  ],
  dataModel: [
    {
      book: "Libro 1 · Base de Activos TI",
      stats: "24 tablas · 145 campos",
      accent: "sheets",
      groups: [
        { name: "Inventario y jerarquía", detail: "ACTIVO_TI, especificaciones por categoría, accesorios incluidos, relación equipo principal/periférico y proveedores de alquiler." },
        { name: "Asignaciones y custodia", detail: "ASIGNACION (persona, sede o régimen operativo), fechas de inicio/cierre, observaciones, fotos y enlaces a cargos firmados." },
        { name: "Cuentas y documentos", detail: "USUARIOS_SISTEMA, DETALLE_USUARIOS_SISTEMA (17 tipos de acceso) y FORMATOS_PROCEDIMIENTO_ADICIONALES (protocolo, alta y baja)." },
        { name: "Catálogos técnicos", detail: "Categorías, tipos de activo, marcas, modelos dependientes, procedencias, estados del activo y compras auxiliares." }
      ]
    },
    {
      book: "Libro 2 · Base Organizacional",
      stats: "7 tablas · 30 campos",
      accent: "appsheet",
      groups: [
        { name: "Estructura empresarial", detail: "Empresas del grupo, sedes físicas y catálogo de ubicaciones operativas por empresa y sede." },
        { name: "Organigrama", detail: "Áreas definidas por tipo de empresa y puestos dependientes de cada área." },
        { name: "Directorio de colaboradores", detail: "EMPLEADO con identificación, empresa, sede, área, puesto, régimen (empleado u obrero) y estado (Activo o Inactivo)." }
      ]
    }
  ],
  governance: [
    {
      tag: "Roles y seguridad",
      title: "Control de acceso y protección de datos",
      items: [
        "Solo el personal autorizado de TI ingresa a AppSheet y a las Web Apps corporativas.",
        "Una única cuenta administradora puede eliminar registros; el resto de TI no puede borrar datos.",
        "Consulta QR y Cargos masivos validan el correo del dominio corporativo antes de mostrar información.",
        "Tratamiento de datos personales y huella respaldado por autorización formal vigente (Ley N.° 29733)."
      ]
    },
    {
      tag: "Automatización real",
      title: "Qué es automático y qué es manual",
      items: [
        "Automático: cálculo del estado del cargo (Pendiente → Subido → Cerrado) según archivos adjuntos.",
        "Automático: generación de PDF/QR y replicación del cargo masivo firmado a todas las asignaciones del lote.",
        "Manual: cambio de estado del activo tras devolución o siniestro, previa inspección física de TI.",
        "Sin bots ni correos: la aplicación no dispara notificaciones automáticas ni altera cuentas externas."
      ]
    },
    {
      tag: "Delimitaciones",
      title: "Fuera del alcance de la aplicación",
      items: [
        "Compra de equipos y gestión de órdenes de adquisición (área de Logística).",
        "Valorización, depreciación, centro de costo y baja contable en ERP (Contabilidad).",
        "Cálculo y ejecución de descuentos por planilla o liquidación (Recursos Humanos).",
        "Diagnóstico técnico, mantenimiento correctivo y creación real de cuentas en sistemas externos."
      ]
    }
  ]
};
