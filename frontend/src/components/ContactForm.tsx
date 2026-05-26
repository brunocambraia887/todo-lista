import { FormEvent, useState, type ReactNode } from "react";

interface ContactFormProps {
  onSubmit: (data: { nome: string; telefone: string; empresa: string }) => Promise<void>;
  loading?: boolean;
}

export function ContactForm({ onSubmit, loading }: ContactFormProps) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [empresa, setEmpresa] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await onSubmit({ nome, telefone, empresa });
    setNome("");
    setTelefone("");
    setEmpresa("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-acelera-cyan/30"
    >
      <h2 className="font-display text-lg font-bold text-acelera-red">Adicionar contato</h2>
      <p className="mt-0.5 mb-5 text-sm text-acelera-gray">
        Preencha os dados para incluir na sua agenda
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Nome" id="nome">
          <input
            id="nome"
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Maria Silva"
            className="field-input"
          />
        </Field>
        <Field label="Telefone" id="telefone">
          <input
            id="telefone"
            type="tel"
            required
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(11) 99999-0000"
            className="field-input"
          />
        </Field>
        <Field label="Empresa" id="empresa">
          <input
            id="empresa"
            type="text"
            required
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            placeholder="Empresa Ltda"
            className="field-input"
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 rounded-xl bg-acelera-red px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-acelera-red/25 transition hover:bg-acelera-red/90 disabled:opacity-60"
      >
        {loading ? "Salvando..." : "+ Adicionar contato"}
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-acelera-gray"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
