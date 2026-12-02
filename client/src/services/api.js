import { API_URL } from "../config.js";
const BASE = API_URL.replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

async function request(path, { method = "GET", body, session } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (session) headers["X-Inbox-Session"] = session;
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(40000),
    });
  } catch {
    throw new ApiError("Tidak dapat terhubung ke server. Periksa koneksi internetmu.", 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.ok === false) {
    throw new ApiError((data && data.error) || `Permintaan gagal (${res.status})`, res.status);
  }
  return data;
}

export const api = {
  create: (name) => request("/inbox", { method: "POST", body: name ? { name } : {} }),
  getInbox: (session) => request("/inbox", { session }),
  getMessage: (session, id) => request(`/inbox/messages/${encodeURIComponent(id)}`, { session }),
  remove: (session) => request("/inbox", { method: "DELETE", session }),
};
