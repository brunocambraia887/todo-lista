import type { ReactNode } from "react";

interface MetaCardProps {
  titulo: string;
  concluidos: number;
  meta: number;
  icon: ReactNode;
  accent: "cyan" | "red";
}

const accents = {
  cyan: {
    ring: "ring-acelera-cyan/40",
    bar: "bg-gradient-to-r from-acelera-blue to-acelera-cyan",
    iconBg: "bg-acelera-cyan/25 text-acelera-deep",
    badge: "bg-acelera-cyan/20 text-acelera-navy",
    title: "text-acelera-navy",
  },
  red: {
    ring: "ring-acelera-red/20",
    bar: "bg-gradient-to-r from-acelera-red to-acelera-red/70",
    iconBg: "bg-acelera-red/10 text-acelera-red",
    badge: "bg-acelera-red/10 text-acelera-red",
    title: "text-acelera-red",
  },
};

export function MetaCard({ titulo, concluidos, meta, icon, accent }: MetaCardProps) {
  const styles = accents[accent];
  const percentual = meta > 0 ? Math.min(100, (concluidos / meta) * 100) : 0;

  return (
    <div
      className={`flex-1 min-w-[280px] rounded-2xl bg-white p-6 shadow-card ring-1 ${styles.ring}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`font-display text-sm font-semibold uppercase tracking-wide ${styles.title}`}>
            {titulo}
          </p>
          <p className="mt-2 font-display text-4xl font-bold tracking-tight text-acelera-navy">
            {concluidos}
            <span className="text-2xl font-semibold text-acelera-gray/30">/{meta}</span>
          </p>
        </div>
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${styles.iconBg}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-acelera-page">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${styles.bar}`}
          style={{ width: `${percentual}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${styles.badge}`}>
          {percentual >= 100 ? "Meta atingida" : `${Math.round(percentual)}% do objetivo`}
        </span>
        <span className="text-xs text-acelera-gray/70">
          {meta - concluidos > 0 ? `Faltam ${meta - concluidos}` : "Completo"}
        </span>
      </div>
    </div>
  );
}
