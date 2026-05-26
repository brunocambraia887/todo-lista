export interface Contact {
  id: string;
  nome: string;
  telefone: string;
  empresa: string;
  concluidoHoje: boolean;
  dataUltimoCheck: string | null;
  criadoEm: string;
}

export interface Stats {
  concluidosHoje: number;
  concluidosSemana: number;
  metaDia: number;
  metaSemana: number;
}

export interface ContactsResponse {
  contatos: Contact[];
  stats: Stats;
}
