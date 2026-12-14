/* Metadatos verificados y anonimizados de IT Assets Traceability App */
window.IT_ASSETS_DATA = {
  kpis: [
    { value: "4", label: "Capas en Google Workspace" },
    { value: "6", label: "Web Apps en Apps Script" },
    { value: "31", label: "Tablas en 2 libros (175 campos)" },
    { value: "27", label: "Casos de uso confirmados" }
  ],
  layers: [
    {
      id: "appsheet",
      accent: "appsheet",
      tag: "Capa 01 · Interfaz móvil y web",
      title: "AppSheet",
      short: "Aplicación operativa usada por Soporte TI y Jefatura de TI desde web o celular, con validaciones de captura y trabajo sin conexión.",
      bullets: [
        "Todos los integrantes de TI ven los mismos menús para registrar activos, asignaciones, colaboradores y cuentas.",
        "Solo una cuenta administradora puede eliminar registros; el resto opera con privilegios de consulta, creación y actualización.",
        "Incluye lector QR integrado para abrir la ficha editable del equipo y un panel con totales de activos y asignaciones.",
        "No envía correos ni ejecuta bots automáticos: el estado del cargo se calcula por fórmula según los archivos adjuntos."
      ]
    },
    {
      id: "sheets",
      accent: "sheets",
      tag: "Capa 02 · Persistencia relacional",
      title: "Google Sheets",
      short: "Dos libros estructurados que concentran el inventario, las asignaciones, los documentos y los catálogos maestros.",
      bullets: [
        "Libro de Activos TI: 24 tablas y 145 campos (activos, asignaciones, cuentas de sistema, documentos y catálogos técnicos).",
        "Libro Organizacional: 7 tablas y 30 campos (empresas, sedes físicas, áreas, puestos y directorio de colaboradores).",
        "Total verificado: 31 tablas y 175 campos con serie única obligatoria por activo y relaciones por identificador.",
        "Capacidad operativa dentro de las licencias corporativas existentes de Google Workspace (costo adicional cero)."
      ]
    },
    {
      id: "script",
      accent: "script",
      tag: "Capa 03 · Servicios documentales y QR",
      title: "Google Apps Script",
      short: "Seis aplicaciones web que generan etiquetas QR, ficha digital de consulta y documentos oficiales en PDF listos para imprimir o archivar.",
      bullets: [
        "Cinco Web Apps trabajan en solo lectura frente a los libros: etiquetas, consulta QR, cargos individuales, protocolo y alta/baja de cuentas.",
        "La sexta Web App (cargos masivos) agrupa varios equipos homogéneos en un solo PDF y distribuye el archivo firmado a cada asignación.",
        "La consulta por QR y los cargos masivos validan la cuenta de correo corporativa del personal de TI autorizado.",
        "Ninguna Web App crea o desactiva cuentas reales en sistemas externos ni cambia automáticamente el estado del activo."
      ]
    },
    {
      id: "drive",
      accent: "drive",
      tag: "Capa 04 · Plantillas y repositorio",
      title: "Google Drive",
      short: "Almacena las plantillas oficiales vigentes por empresa y tipo de equipo, además de los PDF firmados y escaneados.",
      bullets: [
        "Plantillas de cargos individuales y masivos en formato hoja de cálculo, respetando la razón social del activo.",
        "Plantillas del Protocolo de Informática y Comunicaciones y de formatos de alta y baja en documentos oficiales.",
        "Carpetas de custodia con acceso restringido al área de TI donde se archivan entregas, devoluciones, protocolos y formatos.",
        "Cada archivo subido queda vinculado directamente al registro de la asignación o del colaborador correspondiente."
      ]
    }
  ],
  circuits: [
    {
      id: "circuito-activo",
      tag: "Circuito A · Custodia patrimonial",
      title: "Ciclo de vida del activo físico y sus asignaciones",
      short: "Abarca desde el alta del equipo con serie única hasta su asignación, rotulado QR, control de cargos firmados y cierre o baja definitiva.",
      steps: [
        "Registro con serie única",
        "Etiqueta QR",
        "Asignación validada",
        "Cargo físico + huella",
        "Escaneo y subida",
        "Consulta QR",
        "Devolución o cierre"
      ],
      bullets: [
        "Los cargos de entrega y devolución pertenecen a la asignación del activo físico y respaldan la custodia patrimonial.",
        "Un equipo principal puede vincular periféricos propios y listar accesorios incluidos sin mezclarlos con el inventario base.",
        "Los equipos de infraestructura asignados a una sede física no generan cargo personal ni guardan estado de cargo.",
        "Al cerrar una asignación, Soporte TI verifica el estado físico del equipo y actualiza manualmente el estado del activo."
      ]
    },
    {
      id: "circuito-colaborador",
      tag: "Circuito B · Gobernanza de la persona",
      title: "Gobernanza documental del colaborador y cuentas de sistema",
      short: "Separa los documentos propios de la persona (protocolo de políticas y altas o bajas de accesos lógicos) de la custodia de equipos físicos.",
      steps: [
        "Ficha del colaborador",
        "Solicitud externa de ingreso",
        "Registro de cuentas",
        "PDF de alta (sin firma)",
        "Protocolo + huella",
        "Cese y PDF de baja"
      ],
      bullets: [
        "El Protocolo de Informática y Comunicaciones se vincula al colaborador y requiere capacitación, firma manuscrita y huella.",
        "Las cuentas en correo, dominio, VPN y sistemas corporativos se crean fuera de la app; la aplicación documenta y emite el PDF de alta o baja.",
        "Los formatos de alta y baja de cuentas se archivan en formato PDF sin requerir firma manuscrita.",
        "En un reingreso se reactiva la ficha del colaborador y se generan un nuevo formato de alta y un nuevo protocolo."
      ]
    }
  ],
  webApps: [
    {
      code: "Web App 01",
      title: "Generador de etiquetas QR",
      summary: "Recibe el identificador desde AppSheet, muestra datos clave del equipo y genera el PDF con código QR para impresión térmica y rotulado físico.",
      tags: ["Solo lectura", "PDF con QR", "Rotulado físico"]
    },
    {
      code: "Web App 02",
      title: "Consulta de información QR",
      summary: "Al escanear la etiqueta externa valida correo corporativo de TI y despliega la ficha digital de solo lectura exportable como imagen.",
      tags: ["Validación TI", "Ficha digital", "Solo lectura"]
    },
    {
      code: "Web App 03",
      title: "Generador y descarga de cargos",
      summary: "Genera el cargo individual según la empresa y tipo del activo. Entrega con firma y huella; devolución sobre el mismo documento sin nueva huella.",
      tags: ["10 tipos de equipo", "Firma y huella", "Entrega y devolución"]
    },
    {
      code: "Web App 04",
      title: "Generación de cargos masivo",
      summary: "Permite filtrar y seleccionar varios equipos homogéneos para una sola persona, emitir un único PDF y distribuir el escaneo firmado a todas las asignaciones.",
      tags: ["Acceso TI", "Validación de encabezado", "Subida masiva automática"]
    },
    {
      code: "Web App 05",
      title: "Protocolo de informática y comunicaciones",
      summary: "Emite el documento normativo ligado al colaborador para capacitación presencial, firma manuscrita con huella y archivo en documentos adicionales.",
      tags: ["Ligado al colaborador", "Firma y huella", "Política interna"]
    },
    {
      code: "Web App 06",
      title: "Formatos de alta y baja de usuarios",
      summary: "Desde una misma acción genera el PDF de alta o de baja de cuentas de sistema documentadas en la app, para archivo directo sin firma.",
      tags: ["Alta y baja", "Sin firma", "Accesos lógicos"]
    }
  ],
  assetStates: [
    "En stock",
    "Asignado",
    "En reparación",
    "Malogrado",
    "Baja definitiva",
    "Devuelto (solo alquilados)"
  ],
  cargoStates: [
    "Cargo pendiente (sin archivo de entrega)",
    "Cargo subido (entrega firmada adjunta)",
    "Cargo cerrado (devolución adjunta)"
  ],
  keyRules: [
    "Solo se asigna un activo en estado En stock, sin asignación abierta y a un colaborador Activo.",
    "La serie del equipo es obligatoria y única en todo el inventario.",
    "Un equipo con Cargo pendiente no puede pasar al estado En reparación.",
    "Cerrar una asignación no cambia el estado del activo de forma automática: Soporte TI lo actualiza tras inspección física.",
    "Las asignaciones a sede física solo admiten activos de infraestructura y no llevan cargo personal."
  ],
  scenarios: [
    { code: "Escenario 01", title: "Ingreso completo de colaborador", summary: "Registro de ficha, documentación de cuentas de alta, firma de protocolo y asignación de laptop con etiqueta QR y cargo firmado." },
    { code: "Escenario 02", title: "Entrega masiva de flota y devolución parcial", summary: "Selección homogénea en Web App de cargos masivos, subida automática del PDF firmado y cierre individual de equipos devueltos." },
    { code: "Escenario 03", title: "Reparación con equipo de respaldo", summary: "Paso a En reparación (bloqueado si falta cargo), préstamo temporal de respaldo con cargo propio y cierre al retorno del equipo original." },
    { code: "Escenario 04", title: "Traslado de sede, cambio de puesto o empresa", summary: "Reglas diferenciadas entre visita temporal, traslado definitivo dentro de la misma empresa y cambio de razón social." },
    { code: "Escenario 05", title: "Cese con devolución frente a pérdida o robo", summary: "Devolución en el mismo cargo sin nueva huella y baja de cuentas; o cierre documentado para valoración y descuento externo." },
    { code: "Escenario 06", title: "Consulta operativa rápida por QR", summary: "Búsqueda de responsable y estado en segundos mediante cámara externa (ficha digital) o lector interno de AppSheet (edición)." }
  ],
  dataSummary: {
    books: [
      { title: "Libro 1 · Base de Activos TI", detail: "24 tablas y 145 campos: inventario principal, asignaciones, cuentas de sistema, documentos adicionales, especificaciones y catálogos operativos." },
      { title: "Libro 2 · Base Organizacional", detail: "7 tablas y 30 campos: empresas, sedes físicas, ubicaciones operativas, áreas, puestos y directorio de colaboradores." }
    ],
    outOfScope: [
      "Compra de equipos y órdenes de adquisición (gestión de Logística).",
      "Valor contable, depreciación y baja financiera en ERP (gestión de Contabilidad).",
      "Cálculo y aplicación de descuentos por planilla (gestión de Recursos Humanos).",
      "Diagnóstico técnico y mantenimiento correctivo (procedimiento de mantenimiento).",
      "Creación o desactivación directa de cuentas en correo, directorio activo o ERP."
    ]
  }
};
