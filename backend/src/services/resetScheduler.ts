import cron from "node-cron";
import { runDailyReset, runWeeklyReset } from "./resetService.js";

/**
 * Resets agendados (persistidos no SQLite via AppState):
 * - 00:00 todo dia → zera concluidoHoje
 * - 00:00 segunda → marca início da semana para meta semanal
 */
export function startResetScheduler(): void {
  cron.schedule("0 0 * * *", () => {
    void runDailyReset();
  });

  cron.schedule("0 0 * * 1", () => {
    void runWeeklyReset();
  });

  console.log("[Scheduler] Resets: diário 00:00 | semanal segunda 00:00 (SQLite)");
}
