import { useCallback, useEffect, useState } from "react";
import { createContact, fetchContacts, toggleCheck } from "./api/contacts";
import { ContactForm } from "./components/ContactForm";
import { ContactList } from "./components/ContactList";
import { IconSun, IconTrending } from "./components/icons";
import { MetaCard } from "./components/MetaCard";
import { Sidebar } from "./components/Sidebar";
import type { Contact, Stats } from "./types/contact";

export default function App() {
  const [contatos, setContatos] = useState<Contact[]>([]);
  const [stats, setStats] = useState<Stats>({
    concluidosHoje: 0,
    concluidosSemana: 0,
    metaDia: 5,
    metaSemana: 25,
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setErro(null);
      const data = await fetchContacts();
      setContatos(data.contatos);
      setStats(data.stats);
    } catch {
      setErro("Não foi possível conectar à API. Verifique se o backend está rodando.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleAddContact(data: {
    nome: string;
    telefone: string;
    empresa: string;
  }) {
    setSubmitting(true);
    try {
      const result = await createContact(data);
      setContatos((prev) => [result.contato, ...prev]);
      setStats(result.stats);
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao adicionar contato");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleCheck(id: string) {
    setCheckingId(id);
    try {
      const result = await toggleCheck(id);
      setContatos((prev) =>
        prev.map((c) => (c.id === id ? result.contato : c))
      );
      setStats(result.stats);
    } catch {
      setErro("Erro ao atualizar check do contato");
    } finally {
      setCheckingId(null);
    }
  }

  return (
    <div className="flex min-h-screen">
      <div className="acelera-corner-triangle" aria-hidden />
      <Sidebar />

      <main className="acelera-pattern flex-1 overflow-auto">
        <div className="mx-auto max-w-4xl px-8 py-10">
          <header className="mb-8">
            <h2 className="font-display text-3xl font-bold text-acelera-red">
              Painel de Metas
            </h2>
            <p className="mt-1 text-sm text-acelera-gray">
              Acompanhe conversas do dia e da semana
            </p>
          </header>

          {erro && (
            <div className="mb-6 rounded-xl border border-acelera-red/30 bg-acelera-red/5 px-4 py-3 text-sm text-acelera-red">
              {erro}
            </div>
          )}

          <section className="mb-8 grid gap-5 sm:grid-cols-2">
            <MetaCard
              titulo="Meta do Dia"
              concluidos={stats.concluidosHoje}
              meta={stats.metaDia}
              accent="cyan"
              icon={<IconSun className="text-acelera-deep" />}
            />
            <MetaCard
              titulo="Meta da Semana"
              concluidos={stats.concluidosSemana}
              meta={stats.metaSemana}
              accent="red"
              icon={<IconTrending className="text-acelera-red" />}
            />
          </section>

          <section className="mb-8">
            <ContactForm onSubmit={handleAddContact} loading={submitting} />
          </section>

          <section>
            <h3 className="mb-4 font-display text-lg font-bold text-acelera-navy">
              Contatos ({contatos.length})
            </h3>
            {loading ? (
              <p className="text-sm text-acelera-gray">Carregando contatos...</p>
            ) : (
              <ContactList
                contatos={contatos}
                onToggleCheck={handleToggleCheck}
                checkingId={checkingId}
              />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
