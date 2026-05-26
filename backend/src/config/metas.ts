import type { MetasConfig } from "../types/contact.js";

export const metas: MetasConfig = {
  metaDia: Number(process.env.META_DIA ?? 5),
  metaSemana: Number(process.env.META_SEMANA ?? 25),
};
