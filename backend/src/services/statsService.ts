import { metas } from "../config/metas.js";
import { prisma } from "../lib/prisma.js";
import type { StatsResponse } from "../types/contact.js";
import { getWeekStart } from "../utils/dates.js";
export { getWeekStart } from "../utils/dates.js";

export async function getStats(): Promise<StatsResponse> {
  const weekStart = getWeekStart();

  const [concluidosHoje, concluidosSemana] = await Promise.all([
    prisma.contact.count({ where: { concluidoHoje: true } }),
    prisma.checkEvent
      .groupBy({
        by: ["contactId"],
        where: { checkedAt: { gte: weekStart } },
      })
      .then((groups) => groups.length),
  ]);

  return {
    concluidosHoje,
    concluidosSemana,
    metaDia: metas.metaDia,
    metaSemana: metas.metaSemana,
  };
}
