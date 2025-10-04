const BASE = "https://playground.4geeks.com/contact";

async function http(path, { method = "GET", body } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function ensureAgenda(slug) {
  try {
    await http(`/agendas/${encodeURIComponent(slug)}`, { method: "POST", body: { slug } });
  } catch (_) { /* si existe, ignorar */ }
}

export async function listContacts(slug) {
  const data = await http(`/agendas/${encodeURIComponent(slug)}/contacts`);
  return Array.isArray(data?.contacts) ? data.contacts : [];
}

export async function createContact(slug, payload) {
  return await http(`/agendas/${encodeURIComponent(slug)}/contacts`, {
    method: "POST",
    body: {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      address: payload.address || "",
    },
  });
}

export async function updateContact(slug, id, payload) {
  return await http(`/agendas/${encodeURIComponent(slug)}/contacts/${id}`, {
    method: "PUT",
    body: {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      address: payload.address || "",
    },
  });
}

export async function deleteContact(slug, id) {
  await http(`/agendas/${encodeURIComponent(slug)}/contacts/${id}`, { method: "DELETE" });
}
