const API_URL = "http://localhost:8000";

export async function ensureCsrfCookie() {
  await fetch(`${API_URL}/sanctum/csrf-cookie`, { credentials: "include" });
}

function getCookie(name) {
  return document.cookie
    .split("; ")
    .find((r) => r.startsWith(name + "="))
    ?.split("=")[1];
}

export async function apiFetch(path, { method = "GET", body, headers = {} } = {}) {
  const opts = { method, credentials: "include", headers: { ...headers } };

  if (method !== "GET" && method !== "HEAD") {
    await ensureCsrfCookie();
    const token = getCookie("XSRF-TOKEN");
    opts.headers["Content-Type"] = "application/json";
    opts.headers["X-XSRF-TOKEN"] = decodeURIComponent(token || "");
    if (body !== undefined) opts.body = JSON.stringify(body);
  }

  return fetch(`${API_URL}${path}`, opts);
}

export async function loginRequest({ user, pass }) {
  return apiFetch("/login", { method: "POST", body: { user, pass } });
}

export async function logoutRequest() {
  // IMPORTANTE: POST + credentials + XSRF
  return apiFetch("/logout", { method: "POST" });
}

export async function meRequest() {
  return fetch(`${API_URL}/api/me`, { credentials: "include" });
}
