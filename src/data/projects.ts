export type Project = {
  slug: string;
  name: string;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  proofPoints: string[];
  technologies: string[];
  challenges: string[];
  links?: {
    repository?: string;
    demo?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "ocr-financial-documents-api",
    name: "OCR Financial Documents API",
    status: "En desarrollo",
    summary:
      "Servicio API para recibir comprobantes de transferencias bancarias, extraer informacion clave y devolver un JSON estructurado.",
    problem:
      "Los comprobantes financieros suelen llegar como imagenes o documentos no estructurados, lo que obliga a validar banco, monto, fecha, referencia y beneficiario de forma manual.",
    solution:
      "Pipeline de OCR y normalizacion que convierte documentos financieros en datos consumibles por otros sistemas.",
    architecture: [
      "API HTTP con FastAPI para recibir documentos.",
      "Procesamiento OCR con PaddleOCR.",
      "Capa de extraccion y normalizacion para campos financieros.",
      "Respuesta JSON pensada para integracion con flujos de conciliacion o validacion.",
    ],
    proofPoints: ["OCR", "JSON estructurado", "API-first"],
    technologies: ["Python", "FastAPI", "PaddleOCR", "IA", "APIs REST"],
    challenges: [
      "Variacion visual entre bancos y formatos de comprobantes.",
      "Normalizacion confiable de montos, fechas y referencias.",
      "Separar lectura OCR de reglas de negocio para mantener el sistema extensible.",
    ],
  },
  {
    slug: "dashboard-farmacias",
    name: "Dashboard de Farmacias",
    status: "Proyecto aplicado",
    summary:
      "Dashboard operativo para analizar ventas, medios de pago, productos, presentismo e indicadores internos.",
    problem:
      "La operacion necesitaba convertir datos dispersos en indicadores faciles de consultar para tomar decisiones.",
    solution:
      "Interfaz web con metricas, graficos y vistas orientadas a seguimiento operativo.",
    architecture: [
      "Frontend React para vistas analiticas.",
      "Backend Django para exponer datos e indicadores.",
      "Separacion por modulos de metricas, ventas y reportes.",
    ],
    proofPoints: ["Metricas", "Graficos", "Operacion"],
    technologies: ["React", "Django", "APIs REST", "Graficos"],
    challenges: [
      "Presentar informacion densa sin volver lenta la lectura.",
      "Definir indicadores que respondan a preguntas reales del negocio.",
      "Mantener consistencia entre datos agregados y detalle operativo.",
    ],
  },
  {
    slug: "sistema-inventario",
    name: "Sistema de Inventario",
    status: "Backend Django",
    summary:
      "Sistema para gestionar ubicaciones, racks, lotes, vencimientos y alertas automaticas.",
    problem:
      "El control manual de inventario vuelve dificil detectar vencimientos, ubicaciones y movimientos criticos a tiempo.",
    solution:
      "Backend modular para registrar estructura fisica, lotes y reglas de alerta.",
    architecture: [
      "Modelado de ubicaciones, racks, productos y lotes.",
      "Jobs programados para alertas automaticas.",
      "APIs para consulta y mantenimiento de datos.",
    ],
    proofPoints: ["Lotes", "Vencimientos", "Alertas"],
    technologies: ["Python", "Django", "Cron jobs", "APIs REST"],
    challenges: [
      "Modelar el inventario de forma flexible sin perder trazabilidad.",
      "Automatizar alertas sin introducir procesos innecesarios.",
      "Evitar reglas duplicadas entre vistas y backend.",
    ],
  },
  {
    slug: "compras-internas",
    name: "Sistema de Compras Internas",
    status: "Aplicacion empresarial",
    summary:
      "Aplicacion interna para carrito, ordenes, pedidos, mails automaticos y exportaciones a Excel.",
    problem:
      "Los pedidos internos requieren trazabilidad, aprobaciones implicitas y comunicacion ordenada entre areas.",
    solution:
      "Sistema web que estructura solicitudes, ordenes y salida de datos para operacion administrativa.",
    architecture: [
      "Aplicacion desplegada sobre entorno Windows/IIS.",
      "Base de datos SQL Server.",
      "Automatizacion de mails y exportacion Excel.",
    ],
    proofPoints: ["Pedidos", "Excel", "Mails"],
    technologies: ["SQL Server", "IIS", "Excel", "Automatizacion"],
    challenges: [
      "Integrar flujos internos con herramientas ya usadas por la empresa.",
      "Mantener exportaciones utiles para usuarios no tecnicos.",
      "Diseñar un flujo claro sin sobredimensionar el sistema.",
    ],
  },
  {
    slug: "conciliacion-bancaria",
    name: "Conciliacion Bancaria",
    status: "Sistema financiero",
    summary:
      "Sistema para comparar movimientos financieros, detectar diferencias y consultar historial.",
    problem:
      "La comparacion manual de movimientos aumenta errores y consume tiempo en procesos financieros.",
    solution:
      "Herramienta para cruzar datos, registrar diferencias e integrar informacion mediante APIs.",
    architecture: [
      "Frontend React para revision y consulta.",
      "Backend Django para reglas de comparacion e historial.",
      "APIs para integracion con fuentes financieras.",
    ],
    proofPoints: ["Movimientos", "Diferencias", "Historial"],
    technologies: ["React", "Django", "APIs", "Sistemas financieros"],
    challenges: [
      "Definir reglas de match suficientemente claras para datos financieros.",
      "Conservar historial auditable de diferencias.",
      "Diseñar vistas que ayuden a revisar excepciones rapidamente.",
    ],
  },
];
