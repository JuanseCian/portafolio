# Despliegue

El proyecto todavia no esta conectado a infraestructura externa. Antes de
publicar, confirmar el proveedor, el driver MySQL de produccion, almacenamiento
privado, correo, colas, scheduler y variables de entorno.

Checklist minimo:

- `APP_ENV=production`, `APP_DEBUG=false` y `APP_URL` correcto.
- `php artisan migrate --force` solo despues de revisar migraciones pendientes.
- `php artisan storage:link` si se habilita contenido publico.
- `npm run build` y `php artisan optimize`.
- Worker de cola y scheduler configurados.
- HTTPS, backups, logs sin secretos y permisos de storage verificados.

No se ejecutaron despliegues ni se modifico infraestructura en esta fase.
