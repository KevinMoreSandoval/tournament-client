import { getApiUrl } from "./api-config";
import { getApiError } from "./api-error";

// Transporte compartido por las APIs de todas las features.
export async function sendRequest(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(getApiUrl(path), {
    ...init,
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    throw await getApiError(response);
  }

  return response;
}

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await sendRequest(path, { method: "GET", signal });

  try {
    // El tipo esperado no sustituye la validación del JSON en ejecución.
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("El backend devolvió una respuesta JSON inválida.");
    }

    throw error;
  }
}
