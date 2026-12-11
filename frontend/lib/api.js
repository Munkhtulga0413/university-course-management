const API = process.env.NEXT_PUBLIC_API_URL;

// Client талд: токентой хүсэлт
export async function api(path, options = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  const body = await res.json().catch(() => ({}));

  // Лаб 8: MongoDB API нь { success, data } хэлбэрээр буцаадаг тул data-г задлана
  const data = body && typeof body === "object" && "success" in body && "data" in body
    ? body.data
    : body;

  return { status: res.status, ok: res.ok, data };
}