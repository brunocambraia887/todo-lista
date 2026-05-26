import type { Contact } from "../types/contact";
import { getAvatarColor, getInitials } from "../utils/avatar";
import { IconCheck } from "./icons";

interface ContactListProps {
  contatos: Contact[];
  onToggleCheck: (id: string) => void;
  checkingId?: string | null;
}

export function ContactList({ contatos, onToggleCheck, checkingId }: ContactListProps) {
  if (contatos.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-14 text-center shadow-card ring-1 ring-acelera-cyan/30">
        <p className="text-acelera-gray">Nenhum contato cadastrado. Adicione o primeiro acima.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {contatos.map((contato) => (
        <article
          key={contato.id}
          className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-card ring-1 ring-acelera-cyan/20 transition hover:ring-acelera-blue/40"
        >
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm ${getAvatarColor(contato.nome)}`}
          >
            {getInitials(contato.nome)}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-acelera-navy">{contato.nome}</p>
            <p className="truncate text-sm text-acelera-gray">{contato.telefone}</p>
          </div>

          <div className="hidden sm:block min-w-[140px]">
            <span className="inline-block rounded-lg bg-acelera-cyan/20 px-3 py-1 text-xs font-medium text-acelera-navy">
              {contato.empresa}
            </span>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
            {contato.concluidoHoje && (
              <span className="text-[11px] font-bold uppercase tracking-wide text-acelera-red">
                Realizado
              </span>
            )}
            <button
              type="button"
              onClick={() => onToggleCheck(contato.id)}
              disabled={checkingId === contato.id}
              aria-pressed={contato.concluidoHoje}
              aria-label={
                contato.concluidoHoje
                  ? "Desmarcar conversa de hoje"
                  : "Marcar conversa realizada"
              }
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-all shadow-sm disabled:opacity-50 ${
                contato.concluidoHoje
                  ? "bg-acelera-red text-white ring-4 ring-acelera-red/20 scale-105"
                  : "bg-acelera-blue text-white hover:bg-acelera-deep hover:scale-105"
              }`}
            >
              {checkingId === contato.id ? (
                <span className="h-4 w-4 animate-pulse rounded-full bg-white/60" />
              ) : (
                <IconCheck className="h-5 w-5" />
              )}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
