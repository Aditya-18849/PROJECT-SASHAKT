// src/lib/api.ts
// ─────────────────────────────────────────────────────────────
// Centralized fetch wrapper for the Project Sashakt backend.
// Automatically injects the auth token and provides strict
// error handling so consumers never need to check res.ok.
// ─────────────────────────────────────────────────────────────

const BASE_URL = "http://localhost:8000/api/v1";

/**
 * Shape of a failed response from the backend.
 * The backend always returns `{ success: false, error: string }` on failure.
 */
interface ApiError {
  success: false;
  error: string;
}

/**
 * Build common request headers, attaching the Bearer token if one exists.
 */
function authHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (typeof window !== "undefined") {
    const token = localStorage.getItem("sashakt_token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
}

/**
 * Process a fetch Response. Throws a readable error on non-2xx status.
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    // Attempt to parse the backend error body
    let message = `Request failed with status ${response.status}`;
    try {
      const body: ApiError = await response.json();
      if (body.error) {
        message = body.error;
      }
    } catch {
      // Body wasn't JSON — use the status text
      message = response.statusText || message;
    }

    if (response.status === 401) {
      throw new Error("Unauthorized — your session may have expired. Please log in again.");
    }
    if (response.status === 403) {
      throw new Error("Forbidden — you do not have permission to access this resource.");
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

/**
 * Centralized API client. All methods return the parsed JSON body
 * and throw human-readable errors on failure.
 *
 * Usage:
 *   const { data } = await api.get<{ data: Dept[] }>("/grievance/audit");
 */
export const api = {
  get: async <T = unknown>(endpoint: string): Promise<T> => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "GET",
      headers: authHeaders(),
    });
    return handleResponse<T>(res);
  },

  post: async <T = unknown>(endpoint: string, body?: unknown): Promise<T> => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "POST",
      headers: authHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(res);
  },

  patch: async <T = unknown>(endpoint: string, body?: unknown): Promise<T> => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "PATCH",
      headers: authHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(res);
  },

  delete: async <T = unknown>(endpoint: string): Promise<T> => {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    return handleResponse<T>(res);
  },
};