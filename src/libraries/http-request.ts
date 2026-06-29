const API_BASE_URL = "https://dummyjson.com"

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

export type HttpRequestConfig = {
  method?: HttpMethod
  headers?: Record<string, string>
  body?: unknown
  params?: Record<string, string | number | undefined>
  token?: string | null
}

function buildUrl(path: string, params?: HttpRequestConfig["params"]) {
  const url = path.startsWith("http") ? new URL(path) : new URL(path, API_BASE_URL)

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value))
      }
    }
  }

  return url.toString()
}

async function parseResponse<T>(response: Response): Promise<T> {
  const text = await response.text()
  const data = text ? (JSON.parse(text) as T) : ({} as T)

  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null && "message" in data
        ? String((data as { message: string }).message)
        : `Request failed with status ${response.status}`

    throw new Error(message)
  }

  return data
}

export async function httpRequest<T>(path: string, config: HttpRequestConfig = {}): Promise<T> {
  const { method = "GET", headers = {}, body, params, token } = config

  const response = await fetch(buildUrl(path, params), {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  return parseResponse<T>(response)
}

export function getAccessToken() {
  return localStorage.getItem("accessToken")
}

export function setAccessToken(token: string) {
  localStorage.setItem("accessToken", token)
}

export function clearAccessToken() {
  localStorage.removeItem("accessToken")
  localStorage.removeItem("refreshToken")
  localStorage.removeItem("user")
}

export { API_BASE_URL }
