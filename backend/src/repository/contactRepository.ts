import { prisma } from "../lib/prisma.js";
import type { Contact, CreateContactBody } from "../types/contact.js";
import { toContactDate } from "../utils/dates.js";

function mapContact(row: {
  id: string;
  nome: string;
  telefone: string;
  empresa: string;
  concluidoHoje: boolean;
  dataUltimoCheck: Date | null;
  criadoEm: Date;
}): Contact {
  return {
    id: row.id,
    nome: row.nome,
    telefone: row.telefone,
    empresa: row.empresa,
    concluidoHoje: row.concluidoHoje,
    dataUltimoCheck: toContactDate(row.dataUltimoCheck),
    criadoEm: row.criadoEm.toISOString(),
  };
}

export async function getAllContacts(): Promise<Contact[]> {
  const rows = await prisma.contact.findMany({
    orderBy: { criadoEm: "desc" },
  });
  return rows.map(mapContact);
}

export async function findContactById(id: string): Promise<Contact | null> {
  const row = await prisma.contact.findUnique({ where: { id } });
  return row ? mapContact(row) : null;
}

export async function createContact(data: CreateContactBody): Promise<Contact> {
  const row = await prisma.contact.create({
    data: {
      nome: data.nome.trim(),
      telefone: data.telefone.trim(),
      empresa: data.empresa.trim(),
    },
  });
  return mapContact(row);
}

export async function toggleContactCheck(id: string): Promise<Contact | null> {
  const existing = await prisma.contact.findUnique({ where: { id } });
  if (!existing) return null;

  if (existing.concluidoHoje) {
    const row = await prisma.contact.update({
      where: { id },
      data: { concluidoHoje: false },
    });
    return mapContact(row);
  }

  const now = new Date();
  const [row] = await prisma.$transaction([
    prisma.contact.update({
      where: { id },
      data: { concluidoHoje: true, dataUltimoCheck: now },
    }),
    prisma.checkEvent.create({
      data: { contactId: id, checkedAt: now },
    }),
  ]);

  return mapContact(row);
}
