import { prisma } from "../lib/prisma.js";
import { getWeekStart, startOfDay } from "../utils/dates.js";

const APP_STATE_ID = 1;

export async function ensureAppState(): Promise<void> {
  const existing = await prisma.appState.findUnique({ where: { id: APP_STATE_ID } });
  if (existing) return;

  const now = new Date();
  await prisma.appState.create({
    data: {
      id: APP_STATE_ID,
      lastDailyResetAt: startOfDay(now),
      lastWeeklyResetAt: getWeekStart(now),
    },
  });
}

export async function getAppState() {
  await ensureAppState();
  return prisma.appState.findUniqueOrThrow({ where: { id: APP_STATE_ID } });
}

/** Zera concluidoHoje e grava timestamp do reset diário */
export async function runDailyReset(now: Date = new Date()): Promise<void> {
  const midnight = startOfDay(now);

  await prisma.contact.updateMany({
    data: { concluidoHoje: false },
  });

  await prisma.appState.upsert({
    where: { id: APP_STATE_ID },
    create: {
      id: APP_STATE_ID,
      lastDailyResetAt: midnight,
      lastWeeklyResetAt: getWeekStart(now),
    },
    update: { lastDailyResetAt: midnight },
  });

  console.log(`[Reset] Diário aplicado — ${midnight.toISOString()}`);
}

/** Grava início da nova semana (contagem semanal usa CheckEvent após esta data) */
export async function runWeeklyReset(now: Date = new Date()): Promise<void> {
  const weekStart = getWeekStart(now);

  await prisma.appState.upsert({
    where: { id: APP_STATE_ID },
    create: {
      id: APP_STATE_ID,
      lastDailyResetAt: startOfDay(now),
      lastWeeklyResetAt: weekStart,
    },
    update: { lastWeeklyResetAt: weekStart },
  });

  console.log(`[Reset] Semanal aplicado — ${weekStart.toISOString()}`);
}

/**
 * Ao subir o servidor, aplica resets que teriam ocorrido com o processo offline.
 */
export async function processMissedResets(): Promise<void> {
  await ensureAppState();
  const state = await getAppState();
  const now = new Date();
  const todayMidnight = startOfDay(now);
  const weekStart = getWeekStart(now);

  if (state.lastDailyResetAt < todayMidnight) {
    await runDailyReset(now);
  }

  if (state.lastWeeklyResetAt < weekStart) {
    await runWeeklyReset(now);
  }
}
