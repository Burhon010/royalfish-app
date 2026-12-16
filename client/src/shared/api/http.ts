/** Ошибка API с сообщением от сервера (поле `error` в JSON-ответе). */
export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = "ApiError";
  }
}

/** Бросается после перенаправления на страницу входа — показывать её не нужно. */
export class UnauthorizedError extends ApiError {
  constructor() {
    super("unauthorized", 401);
    this.name = "UnauthorizedError";
  }
}

interface ClientOptions {
  /** Что делать при 401 (обычно — перейти на страницу входа). */
  onUnauthorized?: () => void;
  /** Сообщение, если сервер не прислал своё. */
  fallbackError?: string;
}

async function request<T>(method: string, url: string, body: unknown, opts: ClientOptions): Promise<T> {
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(url, {
    method,
    credentials: "same-origin",
    headers: body === undefined || isForm ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : isForm ? (body as FormData) : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && opts.onUnauthorized) {
    opts.onUnauthorized();
    throw new UnauthorizedError();
  }
  if (!res.ok) {
    const message = (data && typeof data.error === "string" && data.error) || opts.fallbackError || "Ошибка запроса.";
    throw new ApiError(message, res.status);
  }
  return data as T;
}

export function createApiClient(opts: ClientOptions = {}) {
  return {
    get: <T>(url: string) => request<T>("GET", url, undefined, opts),
    post: <T>(url: string, body?: unknown) => request<T>("POST", url, body ?? {}, opts),
    put: <T>(url: string, body?: unknown) => request<T>("PUT", url, body ?? {}, opts),
    patch: <T>(url: string, body?: unknown) => request<T>("PATCH", url, body ?? {}, opts),
    del: <T>(url: string) => request<T>("DELETE", url, undefined, opts),
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;

/** Публичный клиент без авторизации. */
export const http = createApiClient({ fallbackError: "Ошибка сети" });

export const isUnauthorized = (err: unknown) => err instanceof UnauthorizedError;
