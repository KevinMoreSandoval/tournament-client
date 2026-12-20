# API compartida

Todas las features usan `NEXT_PUBLIC_API_BASE_URL` y este transporte HTTP.
Esta carpeta no depende de React ni importa tipos o reglas de una feature.
Para el mapa completo, consulta la [guía de estructura](../../../docs/architecture.md).

| Archivo | Responsabilidad |
| --- | --- |
| `api-config.ts` | Leer la URL pública del backend y construir la URL completa. |
| `http-client.ts` | Enviar peticiones, configurar cabeceras y leer JSON. |
| `api-error.ts` | Conservar el código HTTP y el mensaje de error. |

En el archivo API de cada feature, importa el cliente y declara la ruta relativa:

```ts
import { getJson } from "@/shared/api/http-client";
import type { TournamentSummary } from "../types";

export function getTournaments(signal?: AbortSignal) {
  return getJson<TournamentSummary[]>("/tournaments", signal);
}
```

Configura `NEXT_PUBLIC_API_BASE_URL` en `.env.local` en la raíz del proyecto.
No copies esta variable ni el cliente en cada feature. Los endpoints, payloads
y mensajes específicos del dominio pertenecen a la feature correspondiente.

El flujo común es `API de la feature → http-client → api-config / api-error`.
Las validaciones de formularios pertenecen a `validation/` en la feature;
los hooks pueden ejecutarlas antes de llamar a su API.

En otros proyectos este transporte podría vivir en `lib/api/`. Aquí se usa
`shared/api/` como ubicación única, por lo que no hace falta duplicarlo en `lib/`.
