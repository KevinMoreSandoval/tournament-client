# Frontend de torneos

Aplicación con Next.js, React y TypeScript. La experiencia pública está en `/`.
El foco actual es construir el frontend; la integración con el backend está
pendiente. El ejemplo consulta la API únicamente al pulsar **Cargar torneos**.

## Para entender el proyecto

1. Lee el [mapa de arquitectura](docs/architecture.md): qué hace cada carpeta y dónde colocar código nuevo.
2. Revisa la [feature de torneos](src/features/tournament/README.md): archivos concretos y flujo de una petición.
3. Consulta la [API compartida](src/shared/api/README.md): URL única y cliente HTTP.
4. Sigue las [convenciones de trabajo](AGENTS.md) al modificar el proyecto.

## Desarrollo

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`. Para comprobar el código:

```bash
npm run lint
npx tsc --noEmit --incremental false
```

## Backend futuro

Todas las features usan `NEXT_PUBLIC_API_BASE_URL`. Cuando haya un backend,
configura su URL pública en `.env.local` en la raíz del proyecto; usa
[.env.example](.env.example) como referencia. No incluyas credenciales.

No hace falta configurar un backend para abrir la interfaz. Si pulsas el botón
de consulta sin una API disponible, se mostrará el error correspondiente.
