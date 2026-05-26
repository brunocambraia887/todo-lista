import { BrandLogo } from "./BrandLogo";
import { IconChart, IconTarget, IconUsers } from "./icons";

const navItems = [
  { label: "Contatos", icon: IconUsers, active: true },
  { label: "Metas", icon: IconTarget, active: false },
  { label: "Relatórios", icon: IconChart, active: false },
] as const;

export function Sidebar() {
  return (
    <aside className="relative flex w-[272px] shrink-0 flex-col bg-acelera-navy min-h-screen shadow-sidebar">
      <div className="border-b border-white/10 px-6 py-7">
        <div className="inline-flex rounded-xl bg-white px-4 py-3 shadow-sm">
          <BrandLogo variant="color" className="h-8 w-auto max-w-[200px]" />
        </div>
        <p className="mt-3 text-xs font-medium text-acelera-cyan/90">
          Agenda de Contatos & Metas
        </p>
      </div>

      <nav className="flex-1 px-4 py-5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                item.active
                  ? "bg-white/15 text-white shadow-sm ring-1 ring-white/20"
                  : "text-acelera-cyan/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  item.active ? "text-acelera-cyan" : "text-acelera-cyan/70"
                }`}
              />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mx-4 mb-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[11px] leading-relaxed text-acelera-cyan/80">
        <p className="font-display font-semibold text-white/90 mb-1">Resets automáticos</p>
        Diário: 00:00 · Semanal: segunda 00:00
      </div>
    </aside>
  );
}
