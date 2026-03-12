"use client";

import { useState } from "react";
import { Plus, Fuel, Wrench, Car, Package, Search, Upload } from "lucide-react";

const expenses = [
  { id: "e1", desc: "Combustível — Deslocação Santarém", category: "fuel", amount: "€ 85", date: "10 Mar", job: "#1045", tech: "T. Barker", initials: "TB" },
  { id: "e2", desc: "Substituição bateria DJI M300", category: "equipment", amount: "€ 420", date: "09 Mar", job: "—", tech: "Admin", initials: "AD" },
  { id: "e3", desc: "Combustível — Deslocação Lisboa", category: "fuel", amount: "€ 120", date: "08 Mar", job: "#1048", tech: "S. Naidoo", initials: "SN" },
  { id: "e4", desc: "Serviço furgão operacional", category: "travel", amount: "€ 240", date: "07 Mar", job: "—", tech: "Admin", initials: "AD" },
  { id: "e5", desc: "Consumíveis limpeza (detergente)", category: "consumables", amount: "€ 65", date: "06 Mar", job: "#1039", tech: "L. Jacobs", initials: "LJ" },
  { id: "e6", desc: "Combustível — Deslocação Beja", category: "fuel", amount: "€ 95", date: "05 Mar", job: "#1033", tech: "J. Petersen", initials: "JP" },
  { id: "e7", desc: "Reparação hélice Agras T40", category: "equipment", amount: "€ 180", date: "04 Mar", job: "—", tech: "Admin", initials: "AD" },
];

const categoryConfig = {
  fuel: { label: "Combustível", icon: Fuel, color: "#F5A623", bg: "rgba(245,166,35,0.1)", border: "rgba(245,166,35,0.25)" },
  equipment: { label: "Equipamento", icon: Wrench, color: "#00D4FF", bg: "rgba(0,212,255,0.1)", border: "rgba(0,212,255,0.25)" },
  travel: { label: "Deslocação", icon: Car, color: "#a78bfa", bg: "rgba(167,139,250,0.1)", border: "rgba(167,139,250,0.25)" },
  consumables: { label: "Consumíveis", icon: Package, color: "#2ECC8F", bg: "rgba(46,204,143,0.1)", border: "rgba(46,204,143,0.25)" },
};

type Category = keyof typeof categoryConfig;

const totals = [
  { label: "Combustível", value: "€ 300", pct: 25, color: "#F5A623" },
  { label: "Equipamento", value: "€ 600", pct: 50, color: "#00D4FF" },
  { label: "Deslocação", value: "€ 240", pct: 20, color: "#a78bfa" },
  { label: "Consumíveis", value: "€ 65", pct: 5, color: "#2ECC8F" },
];

export default function ExpensesPage() {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);

  const filtered = expenses.filter(e => {
    const matchSearch = e.desc.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "all" || e.category === filterCat;
    return matchSearch && matchCat;
  });

  const totalAmount = "€ 1.205";

  return (
    <div className="animate-fade-in">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>FINANÇAS</div>
          <h1 className="text-2xl font-extrabold text-white/92" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Despesas</h1>
          <p className="text-sm text-white/35 mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Registo e controlo de despesas operacionais</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
          style={{ background: "linear-gradient(135deg, #00D4FF, #0099CC)", color: "#0D1B2A", fontFamily: "'Outfit', sans-serif", boxShadow: "0 4px 14px rgba(0,212,255,0.25)" }}>
          <Plus size={14} /> Registar Despesa
        </button>
      </div>

      {/* Quick form */}
      {showForm && (
        <div className="glass-card rounded-xl p-5 mb-6 animate-slide-in-up">
          <h3 className="text-sm font-bold text-white/80 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Nova Despesa</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input type="text" placeholder="Descrição" className="px-3 py-2.5 rounded-lg text-sm dark-input" />
            <select className="px-3 py-2.5 rounded-lg text-sm dark-input">
              <option value="">Categoria</option>
              {Object.entries(categoryConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <input type="text" placeholder="Valor (€)" className="px-3 py-2.5 rounded-lg text-sm dark-input" />
            <input type="text" placeholder="Ref. Trabalho" className="px-3 py-2.5 rounded-lg text-sm dark-input" />
          </div>
          <div className="flex gap-2 mt-4">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.45)", fontFamily: "'Outfit', sans-serif" }}>
              <Upload size={13} /> Anexar recibo
            </button>
            <button className="px-4 py-2 rounded-lg text-sm font-semibold ml-auto transition-all"
              style={{ background: "linear-gradient(135deg, #00D4FF, #0099CC)", color: "#0D1B2A", fontFamily: "'Outfit', sans-serif" }}>
              Guardar
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Expense list */}
        <div className="xl:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder="Pesquisar..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 rounded-lg text-sm dark-input" />
            </div>
            <div className="flex gap-1">
              {["all", ...Object.keys(categoryConfig)].map(cat => (
                <button key={cat} onClick={() => setFilterCat(cat)} className="px-2.5 py-1.5 rounded-lg text-[11px] transition-all"
                  style={{
                    background: filterCat === cat ? "rgba(0,212,255,0.12)" : "rgba(255,255,255,0.04)",
                    border: filterCat === cat ? "1px solid rgba(0,212,255,0.25)" : "1px solid rgba(255,255,255,0.07)",
                    color: filterCat === cat ? "#00D4FF" : "rgba(255,255,255,0.4)",
                    fontFamily: "'Outfit', sans-serif",
                  }}>
                  {cat === "all" ? "Todas" : categoryConfig[cat as Category].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {filtered.map((exp, i) => {
              const cfg = categoryConfig[exp.category as Category];
              const Icon = cfg.icon;
              return (
                <div key={exp.id} className={`glass-card rounded-xl p-4 flex items-center gap-4 animate-slide-in-up stagger-${Math.min(i + 1, 8)}`}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                    <Icon size={16} style={{ color: cfg.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white/75 truncate" style={{ fontFamily: "'Outfit', sans-serif" }}>{exp.desc}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-white/25" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{exp.date}</span>
                      {exp.job !== "—" && <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(0,212,255,0.08)", color: "rgba(0,212,255,0.5)", fontFamily: "'IBM Plex Mono', monospace" }}>{exp.job}</span>}
                      <span className="text-[10px] text-white/25" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{exp.tech}</span>
                    </div>
                  </div>
                  <div className="text-sm font-bold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: cfg.color }}>{exp.amount}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div>
          <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Resumo — Mar 2025</h3>
          <div className="glass-card rounded-xl p-5">
            <div className="text-center mb-5">
              <div className="text-3xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#F5A623" }}>{totalAmount}</div>
              <div className="text-xs text-white/30 mt-1" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>TOTAL DESPESAS</div>
            </div>
            <div className="space-y-4">
              {totals.map(t => (
                <div key={t.label}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.5)" }}>{t.label}</span>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: t.color }}>{t.value}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div className="h-full rounded-full" style={{ width: `${t.pct}%`, background: t.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
