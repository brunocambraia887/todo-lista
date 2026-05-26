export interface Contact {
  id: string;
  nome: string;
  telefone: string;
  empresa: string;
  concluidoHoje: boolean;
  /** ISO 8601 — usado para contagem semanal */
  dataUltimoCheck: string | null;
  criadoEm: string;
}

export interface MetasConfig {
  metaDia: number;
  metaSemana: number;
}

export interface StatsResponse {
  concluidosHoje: number;
  concluidosSemana: number;
  metaDia: number;
  metaSemana: number;
}

export interface CreateContactBody {
  nome: string;
  telefone: string;
  empresa: string;
}
