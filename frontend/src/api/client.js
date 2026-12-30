const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://localhost:8000" : "")).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiRequest(path, options = {}) {
  const hasBody = options.body !== undefined && options.body !== null;
  const headers = new Headers(options.headers || {});
  if (hasBody && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      credentials: "include",
    });
  } catch {
    throw new ApiError("Cannot reach the Hamro Sahar API. Check that the backend is running on port 8000.", 0);
  }

  const contentType = response.headers.get("content-type") || "";
  let payload;
  if (contentType.includes("application/json")) {
    payload = await response.json().catch(() => ({}));
  } else {
    payload = await response.text().catch(() => "");
  }

  if (!response.ok) {
    const message = payload && typeof payload === "object"
      ? payload.message || "The request could not be completed."
      : payload || "The request could not be completed.";
    throw new ApiError(message, response.status);
  }

  return payload;
}

export { API_BASE_URL };

/**
 * Checks whether the Hamro Sahar backend is reachable and reports the result
 * in the browser Developer Tools console. This intentionally uses the existing
 * backend root route rather than a dedicated /api/health endpoint.
 */
export async function logServerStatus() {
  const serverUrl = `${API_BASE_URL}/`;

  try {
    const response = await fetch(serverUrl, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Backend returned HTTP ${response.status}.`);
    }

    const serverMessage = await response.text();

    console.log("%c[Hamro Sahar] Server Status: HEALTHY", "color: #16a34a; font-weight: bold;");
    console.info("Backend status details:", {
      status: "healthy",
      server: "running",
      url: serverUrl,
      response: serverMessage.trim(),
    });

    return { status: "healthy", server: "running" };
  } catch (error) {
    console.error("%c[Hamro Sahar] Server Status: UNHEALTHY", "color: #dc2626; font-weight: bold;");
    console.error("Backend status details:", {
      status: "unhealthy",
      server: "unreachable",
      url: serverUrl,
      message: error.message,
    });

    return { status: "unhealthy", server: "unreachable" };
  }
}
