# Agenda de Contatos e Metas

Sistema full stack para gerenciar contatos comerciais e acompanhar metas diárias e semanais de conversas realizadas.

## Estrutura

```
├── backend/          # API Node.js + TypeScript + Express + Prisma + SQLite
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── dev.db          # gerado localmente (gitignored)
│   └── src/
└── frontend/         # React + Vite + Tailwind CSS v4
```

## Banco de dados (SQLite + Prisma)

| Modelo | Função |
|--------|--------|
| `Contact` | Contatos com `concluidoHoje` e `dataUltimoCheck` |
| `CheckEvent` | Histórico de cada check — base da **meta semanal** |
| `AppState` | `lastDailyResetAt` e `lastWeeklyResetAt` (singleton) |

### Resets persistidos

- **Diário (00:00)**: zera `concluidoHoje` em todos os contatos e atualiza `lastDailyResetAt`.
- **Semanal (segunda 00:00)**: atualiza `lastWeeklyResetAt`; a meta semanal conta `CheckEvent` desde a segunda da semana.
- **Ao reiniciar o servidor**: `processMissedResets()` aplica resets que teriam ocorrido offline.

## Como rodar

### Backend

```bash
cd backend
npm install
npm run db:push    # cria/atualiza SQLite
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173`.

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/contatos` | Lista contatos + stats |
| POST | `/api/contatos` | Cria contato |
| PATCH | `/api/contatos/:id/check` | Toggle check |

Variáveis: `META_DIA`, `META_SEMANA`, `DATABASE_URL`, `PORT`.
