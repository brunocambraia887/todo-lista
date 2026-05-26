import { Router, type Request, type Response } from "express";
import {
  createContact,
  getAllContacts,
  toggleContactCheck,
} from "../repository/contactRepository.js";
import { getStats } from "../services/statsService.js";
import type { CreateContactBody } from "../types/contact.js";

export const contactsRouter = Router();

contactsRouter.get("/", async (_req: Request, res: Response) => {
  const [contatos, stats] = await Promise.all([getAllContacts(), getStats()]);
  res.json({ contatos, stats });
});

contactsRouter.get("/stats", async (_req: Request, res: Response) => {
  res.json(await getStats());
});

contactsRouter.post("/", async (req: Request, res: Response) => {
  const { nome, telefone, empresa } = req.body as CreateContactBody;

  if (!nome?.trim() || !telefone?.trim() || !empresa?.trim()) {
    res.status(400).json({ erro: "Nome, telefone e empresa são obrigatórios." });
    return;
  }

  const contato = await createContact({ nome, telefone, empresa });
  const stats = await getStats();
  res.status(201).json({ contato, stats });
});

contactsRouter.patch("/:id/check", async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const contato = await toggleContactCheck(id);

  if (!contato) {
    res.status(404).json({ erro: "Contato não encontrado." });
    return;
  }

  const stats = await getStats();
  res.json({ contato, stats });
});
