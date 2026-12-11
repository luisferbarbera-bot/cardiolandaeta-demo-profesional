# Inventario de funcionalidades · Plan Profesional

Estado al 2026-12-10. «Funcional» = se puede usar de punta a punta dentro de la demo (datos ficticios en el navegador). «Simulado» = reproduce la experiencia sin conectar el servicio real.

| Funcionalidad | Estado | Detalle |
|---|---|---|
| Landing ampliada | Funcional | Todo lo del Esencial + secciones Presencial/Online, recursos educativos para pacientes, bloque de reseñas verificables (sin reseñas inventadas), medición simulada de clics. |
| Agenda automatizada | Funcional (datos en el navegador) | Disponibilidad real según configuración, reserva confirmada al instante, sin duplicados (horario y paciente/día), bloqueos, reglas de cancelación, zona America/Caracas, reprogramar/cancelar por el paciente. |
| Confirmación y recordatorios automáticos | Simulado (no se envía nada) | Confirmación inmediata; recordatorios 24 h y 2 h programados; botón para simular el paso del tiempo. |
| WhatsApp automatizado | Simulador con reglas | Menú numerado (servicios, ubicación, horarios de ejemplo, presencial, online, agendar dentro del chat, secretaria). Etiquetado «no es IA». |
| Preconsulta móvil | Funcional | Por enlace, desde la confirmación o con QR. Borrador por pasos, envío, asociación a la cita, estado visible en el panel. |
| CRM ligero | Funcional (datos ficticios) | Directorio, búsqueda, filtros, segmentos, consentimiento con fecha, historial de citas y comunicaciones, alta de contactos, CSV de demo. Sin datos clínicos. |
| Panel operativo por rol | Simulado | Doctor (agenda y preconsultas), secretaria (operación), gerente (agregados sin datos clínicos). |
| Configuración de agenda | Funcional | Días, horarios presencial/online, duración, regla de cancelación y recordatorios. |
| Redes y analítica | Maqueta + datos simulados | Calendario de 12 piezas/mes, posts, carrusel, storyboard de reel, comunidad, embudo de conversión y solicitudes por canal. |

## Funcionalidades simuladas (decirlo en la reunión)
- Envío de WhatsApp, correo y recordatorios: se registran en «comunicaciones» y se muestran como aviso; **no sale ningún mensaje**.
- Roles: el selector «Ver como» cambia la vista; **no hay autenticación**. En producción, cada persona tiene su usuario y los permisos se aplican en el servidor.
- Google Calendar, Google Business Profile, analítica: no conectados.
- Métricas de redes y visitas web: números de ejemplo, rotulados en pantalla.

## Fuera del alcance comercial (conceptual)
Los paneles de exposición, el recorrido guiado y el botón de reinicio son herramientas de presentación, no compromisos de producción. Las funciones del siguiente plan no aparecen en esta demo.

## Limitaciones técnicas
- Estado en `localStorage`: cada navegador tiene su propia copia; no es multiusuario real. La prevención de duplicados funciona dentro de ese estado; en producción la garantiza el servidor con bloqueo transaccional.
- Abierto como archivo (`file://`), el QR apunta a una ruta local; para escanearlo desde otro dispositivo hace falta servirlo (ver README).
- Probado con jsdom (estructura, flujos y consola). Las capturas visuales en Chromium se generan con `tools/capturas.sh` en el espacio de trabajo (requiere ejecutarse fuera del sandbox de Claude).
