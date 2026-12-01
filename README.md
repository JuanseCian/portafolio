# Juanse Cian

Plataforma digital para Juanse Cian: portfolio publico, captacion comercial,
administracion de contenidos y portal privado de clientes.

## Stack actual

- Laravel 13.44.1 y PHP 8.4.
- Inertia Laravel 3.8 con React 19 y TypeScript.
- Tailwind CSS 4 y Vite Plus.
- Fortify, Passkeys y Wayfinder.
- Pest 5, Pint y Larastan.

## Desarrollo local

```bash
composer install
npm install
php artisan serve
npm run dev
```

Verificaciones principales:

```bash
php artisan route:list --except-vendor
php artisan migrate:status
npm run types:check
npm run build
php artisan test --compact
```

La configuracion efectiva auditada usa SQLite local. No se modifican `.env`,
credenciales ni la base de datos sin una decision explicita.

## Documentacion

- [Arquitectura](docs/ARCHITECTURE.md)
- [Sistema de diseno](docs/DESIGN_SYSTEM.md)
- [Base de datos](docs/DATABASE.md)
- [Roadmap](docs/ROADMAP.md)
- [Progreso](docs/PROGRESS.md)
- [Despliegue](docs/DEPLOYMENT.md)
- [Seguridad](docs/SECURITY.md)
