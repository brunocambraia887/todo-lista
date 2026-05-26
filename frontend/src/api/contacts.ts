import type { Contact, ContactsResponse, Stats } from "../types/contact";

const API_BASE = "/api/contatos";

export async function fetchContacts(): Promise<ContactsResponse> {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error("Falha ao carregar contatos");
  return res.json();
}

export async function createContact(data: {
  nome: string;
  telefone: string;
  empresa: string;
}): Promise<{ contato: Contact; stats: Stats }> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.erro ?? "Falha ao criar contato");
  }
  return res.json();
}

export async function toggleCheck(
  id: string
): Promise<{ contato: Contact; stats: Stats }> {
  const res = await fetch(`${API_BASE}/${id}/check`, { method: "PATCH" });
  if (!res.ok) throw new Error("Falha ao atualizar check");
  return res.json();
}
