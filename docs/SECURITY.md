# Seguridad

## Reglas base

- Fortify gestiona el acceso; no se agregan roles desde el registro publico.
- Las mutaciones futuras requieren Form Requests, policies y middleware.
- Los documentos de clientes deben usar almacenamiento privado y autorizacion
  por recurso para evitar IDOR.
- Adjuntos deben limitar extension, MIME, tamano y nombre almacenado.
- Nunca registrar passwords, tokens, secretos o contenido sensible.
- Los formularios publicos tendran rate limiting y proteccion anti-spam.
- El contenido enriquecido del blog se sanitizara antes de renderizar.

## Verificacion

Antes de cada fase comercial se agregaran tests de autenticacion, autorizacion,
aislamiento por cliente y validacion de archivos. No se usara la base principal
para tests destructivos.
