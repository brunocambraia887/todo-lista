import cors from "cors";
import express from "express";
import { prisma } from "./lib/prisma.js";
import { contactsRouter } from "./routes/contacts.js";
import { processMissedResets } from "./services/resetService.js";
import { startResetScheduler } from "./services/resetScheduler.js";

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/contatos", contactsRouter);

async function bootstrap() {
  await prisma.$connect();
  await processMissedResets();
  startResetScheduler();

  app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT} (SQLite)`);
  });
}

bootstrap().catch((err) => {
  console.error("Falha ao iniciar servidor:", err);
  process.exit(1);
});
