# Base de datos

## Estado auditado

Las migraciones existentes estan aplicadas en la base SQLite local:

- `users`, sesiones, tokens de password y passkeys.
- `teams`, membresias e invitaciones.
- Tablas de cache y jobs.

La configuracion efectiva no usa MySQL en esta sesion. No se cambia el driver
ni se ejecutan migraciones destructivas.

## Proxima capa

Las primeras tablas de dominio se agregaran por fases, con claves foraneas,
indices y estados acotados. El orden inicial sera:

1. Proyectos, categorias, tecnologias y galerias.
2. Servicios, FAQs y configuracion publica.
3. Contactos, leads y solicitudes de cotizacion.
4. Clientes, proyectos contratados y documentos privados.

Los importes usaran `decimal`, nunca `float`. Los archivos de clientes se
guardaran en un disk privado y se entregaran mediante autorizacion del servidor.
