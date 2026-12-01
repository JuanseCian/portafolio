# Arquitectura

## Direcciones

La aplicacion usa Inertia como frontera entre Laravel y React. Laravel conserva
las rutas, autorizacion, validacion y acceso a datos; React compone las vistas y
los layouts persistentes.

```text
routes -> Controllers -> Models / Policies / Requests
                    -> Inertia page props -> React pages
```

## Areas

- `Frontend`: paginas publicas y contenido comercial.
- `Backend`: administracion, CRM y operaciones internas.
- `Client`: portal privado con autorizacion por recurso.
- `Auth`: Fortify y flujos de acceso existentes.

En React, cada area tiene paginas, componentes y layouts propios. Los
componentes compartidos viven en `resources/js/components/shared`.

## Decisiones actuales

- Se conserva el starter kit de Fortify con equipos y Passkeys.
- Las rutas publicas usan el prefijo de componente `frontend/`.
- Wayfinder sigue siendo la fuente de URLs para rutas invocadas desde React.
- Los datos demo no se publican como casos comerciales reales.
- No se agrega una libreria 3D hasta que exista un caso que justifique su peso.
