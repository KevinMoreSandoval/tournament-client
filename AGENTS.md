<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Tournament frontend conventions

- The public experience is a single page at `/`; do not add login pages or additional user-facing routes unless the product requirements change.
- Keep tournament-specific UI, API calls, types, and validation under `src/features/tournament/`. Keep `src/app/` focused on Next.js routing and application layout.
- Use the backend REST API for tournament data and registration. The frontend API base URL is `NEXT_PUBLIC_API_BASE_URL`; it may contain a public URL only, never secrets or credentials.
- Keep resource paths and payloads in the feature's API modules; use the shared HTTP client for transport. Do not duplicate backend business rules or add mock data as a success fallback.
- All features use the same backend base URL. Keep base URL configuration, HTTP transport, and generic API errors in `src/shared/api/`; keep resource endpoints and payloads in each feature's `api/` directory.
- Represent loading, empty, success, and error states explicitly. Surface API and network errors to the user rather than silently substituting data.
- Keep pages and components as Server Components by default. Add `"use client"` only to components that need browser state or event handlers.
- The frontend expects `GET /tournaments` to return `TournamentSummary[]`, `GET /tournaments/:id` to return `Tournament`, `GET /tournaments/:id/standings` to return `Standing[]`, `GET /tournaments/:id/results` to return `MatchResult[]`, and `POST /tournaments/:id/registrations` to accept `{ "name": string, "email": string }`.
- The backend remains responsible for validating registrations, enforcing capacity and duplicate-registration rules, and calculating standings.

## Estructura y legibilidad

- La prioridad actual es desarrollar el frontend. La integración con el backend está pendiente; no introduzcas peticiones automáticas al abrir la página sin un requerimiento que lo justifique.
- Mantén archivos pequeños, con nombres descriptivos y una responsabilidad clara. Divide por responsabilidad, sin imponer límites arbitrarios de líneas ni crear capas innecesarias.
- `src/app/`: rutas, layout, metadatos y composición de páginas. La experiencia pública continúa en `/`; `/home` solo redirige a `/`.
- `src/features/<feature>/`: código específico de una funcionalidad. Cada feature puede tener `components/`, `hooks/`, `api/`, `validation/`, `utils/` y `types.ts`, según lo necesite.
- `src/shared/components/`: componentes visuales compartidos, como Navbar y Footer. Mantén el CSS Module junto al componente.
- `src/shared/api/`: URL base única, transporte HTTP y errores genéricos para todas las features. No debe importar código de una feature ni contener reglas particulares de torneos.
- `hooks/`: coordinación de React, estado, efectos y acciones. Un hook puede llamar a un validador, pero las reglas puras del formulario pertenecen a `validation/`.
- `validation/`: validaciones puras de entrada para feedback del frontend. Las reglas de negocio y la validación definitiva pertenecen al backend.
- `utils/`: funciones puras, sin estado de React ni peticiones de red. Colócalas dentro de la feature si son específicas, o en `src/shared/utils/` si varias features las usan.
- `lib/`: nombre habitual para integraciones con librerías y servicios. Aquí el transporte HTTP ya vive en `shared/api/`; no crees un `lib/api/` paralelo. Añade otra carpeta de integración solo si hay una necesidad concreta.
- `types.ts`: contratos y modelos de la feature. Los tipos TypeScript no validan respuestas HTTP en ejecución.
- Usa imports directos. Las features pueden depender de `shared/`; `shared/` no debe depender de las features.
- No crees carpetas vacías, archivos por cada función trivial ni abstracciones sin uso.
- Actualiza la documentación si cambias la estructura. El mapa general está en [docs/architecture.md](docs/architecture.md); el ejemplo concreto está en [src/features/tournament/README.md](src/features/tournament/README.md).
