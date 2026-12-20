# Guía de estructura

Una **feature** agrupa todo lo específico de una funcionalidad del producto.
`tournament` es el ejemplo actual. `shared` contiene lo que pueden usar varias
features. `app` conecta esas piezas con las rutas de Next.js.

## Mapa actual

```text
src/
├── app/                         Rutas y estructura de la aplicación
│   ├── layout.tsx               HTML, fuentes y metadatos generales
│   ├── page.tsx                 Composición de la página pública /
│   ├── page.module.css          Estilos exclusivos de esa página
│   ├── globals.css              Estilos globales
│   └── home/page.tsx            Redirección de /home a /
├── shared/
│   ├── api/                     Una configuración HTTP para todas las features
│   └── components/              Navbar, Footer y sus estilos
└── features/
    └── tournament/
        ├── api/                 Endpoints y payloads de torneos
        ├── components/          Interfaz específica de torneos
        ├── hooks/               Estado y acciones de React
        ├── validation/          Comprobaciones puras del formulario
        ├── types.ts             Modelos y estados de la feature
        └── README.md            Guía concreta de la funcionalidad
```

`Navbar` y `Footer` son componentes iniciales compartidos; su existencia no
implica que ya estén incluidos en el layout. El archivo `index.ts` existente
solo agrupa sus exportaciones; no es necesario crear uno en cada carpeta.

## Dónde colocar código nuevo

| Necesidad | Ubicación | Motivo |
| --- | --- | --- |
| Componer la página principal | `app/page.tsx` | La ruta decide qué funcionalidad mostrar. |
| Mostrar una tarjeta de torneo | `features/tournament/components/TournamentCard.tsx` | Es UI específica de torneos. |
| Gestionar carga, error y reintento | `features/tournament/hooks/use-tournaments.ts` | Coordina el estado de React. |
| Declarar `GET /tournaments` | `features/tournament/api/tournament-api.ts` | La feature conoce sus endpoints y respuestas. |
| Cambiar la URL base | `shared/api/api-config.ts` | Todas las features consultan el mismo backend. |
| Ajustar cabeceras comunes | `shared/api/http-client.ts` | Es comportamiento HTTP compartido. |
| Leer mensajes de errores HTTP | `shared/api/api-error.ts` | No depende de un recurso específico. |
| Comprobar el formato del correo | `features/tournament/validation/registration-validation.ts` | Es una regla de entrada que puede ejecutarse sin React. |
| Definir `Tournament` | `features/tournament/types.ts` | Es el contrato de datos de la feature. |

## Componente, hook y validación

Cada parte responde una pregunta:

- **Componente:** ¿qué ve el usuario y con qué interactúa?
- **Hook:** ¿qué acción se ejecuta y cómo cambia el estado?
- **Validador:** ¿los datos de entrada tienen un formato aceptable?
- **API de la feature:** ¿qué ruta se consulta y qué datos se envían?
- **Cliente compartido:** ¿cómo se realiza la petición HTTP?

En un formulario, el componente recoge los campos y llama al hook. El hook
ejecuta `validateRegistration(input)`, guarda el mensaje si hay un error y,
si los datos pasan la comprobación, llama a `registerForTournament`. Después
gestiona el estado pendiente, el éxito o el error. El validador devuelve un
resultado sin usar `useState`, modificar la UI ni hacer peticiones.

Ese formulario y su hook de inscripción son un ejemplo para una futura
implementación; actualmente existen el validador y la función API. En un
formulario pequeño también se puede llamar al validador desde el componente.

El backend vuelve a validar los datos y decide cupos, duplicados y posiciones.
Comprobar un correo en el frontend permite dar feedback antes del envío.

## Cuándo usar utils y lib

Son nombres de organización, no carpetas obligatorias de Next.js.
Todavía no existen en este proyecto porque no hay código que lo requiera.

| Carpeta posible | Qué colocar | Ejemplo |
| --- | --- | --- |
| `features/tournament/utils/` | Funciones puras específicas de torneos. | `format-round.ts`: formatear el nombre de una ronda. |
| `shared/utils/` | Funciones puras usadas por varias features. | `format-date.ts`: dar formato a fechas con una zona horaria explícita. |
| `shared/lib/` | Integraciones comunes con herramientas externas, si aparecen. | Configuración de un cliente de almacenamiento. |

Una función pura recibe valores y devuelve un resultado sin peticiones ni
cambios de estado. Las validaciones también pueden ser puras, pero se agrupan
en `validation/` para que su finalidad sea evidente.

El cliente HTTP ya está en `shared/api/`: esa es su ubicación en este proyecto.
No crees otro cliente en `lib/api/` ni copies la URL base en las features.

## Cómo leer el flujo existente

```text
app/page.tsx
  → TournamentDashboard                Composición estática
    → TournamentList                   Botón y estados visibles
      → useTournaments                 Carga manual y cancelación
        → tournament-api.ts            GET /tournaments
          → shared/api/http-client.ts  Transporte HTTP
            → api-config.ts            URL base única
            → api-error.ts             Error si la respuesta falla
```

`TournamentDashboard` permanece como Server Component. `TournamentList`
necesita `"use client"` por sus eventos y su hook. Los módulos que importa,
incluido `TournamentCard`, forman parte del árbol cliente aunque no repitan
esa directiva. Evita convertir páginas o layouts completos en componentes
cliente cuando solo una parte necesita interacción.

Para ampliar la estructura, empieza dentro de la feature y extrae a `shared`
cuando el código sea común. Separa un archivo cuando mezcle responsabilidades
o resulte difícil de leer; no hace falta un archivo por cada función.

Consulta los [archivos concretos de torneos](../src/features/tournament/README.md)
y la [configuración HTTP compartida](../src/shared/api/README.md).
