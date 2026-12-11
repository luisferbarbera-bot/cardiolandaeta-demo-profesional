# Integraciones · Plan Profesional

Ninguna integración está conectada en la demo. No se usaron credenciales ni cuentas del cliente.

| Integración | Estado en la demo | Requisitos para activarla |
|---|---|---|
| Google Calendar | Simulada | Cuenta de Google Workspace, calendario dedicado, OAuth con cuenta de servicio, backend con bloqueo de horarios. |
| WhatsApp Business | Simulada | WhatsApp Business Platform (Meta) o proveedor autorizado, plantillas aprobadas, número dedicado, costo por conversación. |
| Google Business Profile | Simulada | Acceso de administrador al perfil; confirmar dirección, teléfono y horario. |
| Correo (confirmaciones) | Simulada | Dominio en Google Workspace; SPF/DKIM. |
| Base de pacientes / preconsulta | Simulada | Entorno privado (Workspace o base de datos), permisos por usuario, formulario validado por el doctor, política de privacidad. |
| Analítica de conversiones | Simulada | Herramienta respetuosa de la privacidad, aviso de cookies si aplica, enlaces con parámetros por red. |

Variables previstas: ver `.env.example` (sólo nombres; ningún valor real).

> Usar Google Workspace o servicios privados no garantiza por sí solo el cumplimiento de las obligaciones de confidencialidad médica: se definen permisos, acuerdos de tratamiento y procedimientos en la implementación.
