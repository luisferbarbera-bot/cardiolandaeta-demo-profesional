/* Generado por tools/build.mjs · no editar a mano. Alcance de esta demo. */
window.CL_PLAN = {
  "id": "profesional",
  "level": 2,
  "name": "Plan Profesional",
  "concept": "Automatización y ahorro de tiempo",
  "recommended": true,
  "tagline": "Agenda automática, WhatsApp guiado, preconsulta móvil y base de pacientes organizada.",
  "price": {
    "impl": "$850",
    "monthly": "$280 / mes",
    "start": "$1,130"
  },
  "f": {
    "booking": "auto",
    "whatsapp": "auto",
    "preconsulta": 1,
    "crm": 1,
    "dashboard": 2,
    "roles": 2,
    "tele": 2,
    "assistant": false,
    "reports": false,
    "followup": 2,
    "reminders": "auto",
    "posts": 12,
    "networks": [
      "Instagram",
      "Facebook"
    ],
    "reviews": true,
    "articles": true,
    "conversions": true
  },
  "views": [
    {
      "id": "web",
      "label": "Vista del paciente (web)",
      "href": "index.html",
      "icon": "home",
      "min": 1
    },
    {
      "id": "citas",
      "label": "Sistema de citas",
      "href": "citas/index.html",
      "icon": "calendar",
      "min": 1
    },
    {
      "id": "whatsapp",
      "label": "Simulador de WhatsApp",
      "href": "whatsapp/index.html",
      "icon": "chat",
      "min": 1
    },
    {
      "id": "preconsulta",
      "label": "Preconsulta móvil",
      "href": "preconsulta/index.html",
      "icon": "clipboard",
      "min": 2
    },
    {
      "id": "secretaria",
      "label": "Panel · Secretaria",
      "href": "panel/index.html?rol=secretaria#/inicio",
      "icon": "inbox",
      "min": 1
    },
    {
      "id": "doctor",
      "label": "Panel · Doctor",
      "href": "panel/index.html?rol=doctor#/inicio",
      "icon": "steth",
      "min": 1
    },
    {
      "id": "gerente",
      "label": "Panel · Gerente",
      "href": "panel/index.html?rol=gerente#/inicio",
      "icon": "chart",
      "min": 1
    },
    {
      "id": "crm",
      "label": "CRM de pacientes",
      "href": "panel/index.html?rol=secretaria#/pacientes",
      "icon": "users",
      "min": 2
    },
    {
      "id": "redes",
      "label": "Redes sociales y contenido",
      "href": "panel/index.html?rol=gerente#/redes",
      "icon": "megaphone",
      "min": 1
    },
    {
      "id": "metricas",
      "label": "Métricas",
      "href": "panel/index.html?rol=gerente#/metricas",
      "icon": "chart",
      "min": 1
    },
    {
      "id": "integraciones",
      "label": "Integraciones (simuladas)",
      "href": "panel/index.html?rol=gerente#/integraciones",
      "icon": "link",
      "min": 1
    },
    {
      "id": "planes",
      "label": "Qué incluye este plan",
      "href": "planes/index.html",
      "icon": "layers",
      "min": 1
    }
  ],
  "tour": [
    {
      "title": "La web, ampliada",
      "text": "Consultas presenciales y online diferenciadas, recursos educativos y acceso directo a la agenda.",
      "href": "index.html#modalidades"
    },
    {
      "title": "Reserva automática",
      "text": "El paciente ve la disponibilidad real y su cita queda confirmada al instante. Sin duplicados.",
      "href": "citas/index.html"
    },
    {
      "title": "Confirmación y recordatorios",
      "text": "El sistema envía la confirmación y programa recordatorios 24 h y 2 h antes.",
      "href": "panel/index.html?rol=secretaria#/recordatorios"
    },
    {
      "title": "Preconsulta desde el celular",
      "text": "Por enlace o QR en sala de espera, el paciente actualiza sus datos y el motivo de consulta.",
      "href": "preconsulta/index.html?cita={cita}"
    },
    {
      "title": "CRM de pacientes",
      "text": "Contactos organizados, segmentos, consentimiento y comunicaciones en un solo lugar.",
      "href": "panel/index.html?rol=secretaria#/pacientes"
    },
    {
      "title": "Panel operativo",
      "text": "Citas del día, preconsultas, cancelaciones e inasistencias de un vistazo.",
      "href": "panel/index.html?rol=secretaria#/inicio"
    },
    {
      "title": "WhatsApp automatizado",
      "text": "Menú guiado con respuestas configuradas que lleva al paciente a la agenda.",
      "href": "whatsapp/index.html"
    },
    {
      "title": "Redes y métricas",
      "text": "12 publicaciones al mes y solicitudes de cita por canal.",
      "href": "panel/index.html?rol=gerente#/metricas"
    },
    {
      "title": "Qué incluye el Plan Profesional",
      "text": "Resumen del alcance y comparación con los otros planes.",
      "href": "planes/index.html"
    }
  ],
  "matrix": [
    [
      "Landing page existente",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "Identidad gráfica y fotografías",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "Google Maps",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "Google Business Profile",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "WhatsApp Business",
      "Básico",
      "Automatizado",
      "Agente administrativo IA"
    ],
    [
      "Solicitud de citas",
      "Manual",
      "Automática simulada",
      "Automática simulada"
    ],
    [
      "Calendario",
      "Básico",
      "Avanzado",
      "Avanzado"
    ],
    [
      "Confirmación de citas",
      "Manual",
      "Automatizada",
      "Automatizada"
    ],
    [
      "Recordatorios",
      "Básicos/manuales",
      "Automáticos simulados",
      "Automáticos simulados"
    ],
    [
      "Preconsulta",
      "No",
      "Básica",
      "Ampliada"
    ],
    [
      "CRM",
      "No",
      "Ligero",
      "Avanzado"
    ],
    [
      "Dashboard",
      "Básico",
      "Operativo",
      "Integral"
    ],
    [
      "Acceso por roles",
      "Básico",
      "Simulado",
      "Ampliado"
    ],
    [
      "Consultas online",
      "Solicitud",
      "Gestión de citas",
      "Flujo avanzado"
    ],
    [
      "Agente de inteligencia artificial",
      "No",
      "No",
      "Sí"
    ],
    [
      "Generación de informes médicos",
      "No",
      "No",
      "Sí"
    ],
    [
      "Exportación de informes PDF",
      "No",
      "No",
      "Sí"
    ],
    [
      "Seguimiento administrativo",
      "Básico",
      "Intermedio",
      "Avanzado"
    ],
    [
      "Publicaciones mensuales",
      "8",
      "12",
      "16"
    ]
  ],
  "plans": [
    {
      "id": "esencial",
      "name": "Plan Esencial",
      "concept": "Presencia digital y accesibilidad",
      "level": 1,
      "recommended": false
    },
    {
      "id": "profesional",
      "name": "Plan Profesional",
      "concept": "Automatización y ahorro de tiempo",
      "level": 2,
      "recommended": true
    },
    {
      "id": "integral",
      "name": "Plan Integral",
      "concept": "Transformación digital del consultorio",
      "level": 3,
      "recommended": false
    }
  ]
};
