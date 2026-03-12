"use client";

import { useState } from "react";
import { DollarSign, Plus, Search, Download, Send, CheckCircle, Clock, AlertTriangle, FileText, TrendingUp } from "lucide-react";

const invoices = [
  { id: "INV-210", client: "Solarprime Lda", job: "#1033", amount: "€ 4.500", issued: "01 Mar 2025", due: "15 Mar 2025", status: "overdue" },
  { id: "INV-209", client: "Edifício Marquês", job: "#1039", amount: "€ 5.600", issued: "05 Mar 2025", due: "19 Mar 2025", status: "sent" },
  { id: "INV-208", client: "Herdade do Sol", job: "#1041", amount: "€ 2.400", issued: "08 Mar 2025", due: "22 Mar 2025", status: "draft" },
  { id: "INV-207", client: "Parque Solar Alqueva", job: "#1033", amount: "€ 4.500", issued: "01 Feb 2025", due: "15 Feb 2025", status: "paid" },
  { id: "INV-206", client: "Quinta Verde", job: "#1040", amount: "€ 1.800", issued: "25 Jan 2025", due: "08 Feb 2025", status: "paid" },
  { id: "INV-205", client: "Estufa Moderna", job: "#1035", amount: "€ 1.600", issued: "20 Jan 2025", due: "03 Feb 2025", status: "paid" },
];

const statusConfig = {
  paid: { label: "PAGO", color: "#2ECC8F", bg: "rgba(46,204,143,0.1)", border: "rgba(46,204,143,0.25)", icon: CheckCircle },
  sent: { label: "ENVIADO", color: "#00D4FF", bg: "rgba(0,212,255,0.1)", border: "rgba(0,212,255,0.25)", icon: Send },
  draft: { label: "RASCUNHO", color: "rgba(255,255,255,0.4)", bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.1)", icon: FileText },
  overdue: { label: "VENCIDO", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.25)", icon: AlertTriangle },
};

const summaryStats = [
  { label: "Total em Aberto", value: "€ 12.500", color: "#F5A623", sub: "3 faturas" },
  { label: "Recebido (Mar)", value: "€ 7.900", color: "#2ECC8F", sub: "+18% vs Fev" },
  { label: "Vencidas", value: "€ 4.500", color: "#f87171", sub: "1 fatura" },
  { label: "Rascunhos", value: "€ 2.400", color: "rgba(255,255,255,0.4)", sub: "1 fatura" },
];

export default function InvoicingPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filtered = invoices.filter(inv => {
    const matchSearch = inv.client.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || inv.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="animate-fade-in">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>FINANÇAS</div>
          <h1 className="text-2xl font-extrabold text-white/92" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Faturação</h1>
          <p className="text-sm text-white/35 mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Gestão de faturas e recebimentos</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
          style={{ background: "linear-gradient(135deg, #00D4FF, #0099CC)", color: "#0D1B2A", fontFamily: "'Outfit', sans-serif", boxShadow: "0 4px 14px rgba(0,212,255,0.25)" }}>
          <Plus size={14} /> Nova Fatura
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {summaryStats.map((s, i) => (
          <div key={s.label} className={`glass-card rounded-xl p-4 animate-count-up stagger-${i + 1}`}>
            <div className="text-xs text-white/40 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.label}</div>
            <div className="text-2xl font-bold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", color: s.color }}>{s.value}</div>
            <div className="text-[11px] text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input type="text" placeholder="Pesquisar..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 pr-4 py-2 rounded-lg text-sm dark-input w-56" />
        </div>
        <div className="flex gap-1">
          {(["all", "paid", "sent", "draft", "overdue"] as const).map(s => (
            <button key={s} onClick={() => setFilterStatus(s)} className="px-3 py-1.5 rounded-lg text-xs transition-all"
              style={{
                background: filterStatus === s ? "rgba(0,212,255,0.12)" : "rgba(255,255,255,0.04)",
                border: filterStatus === s ? "1px solid rgba(0,212,255,0.25)" : "1px solid rgba(255,255,255,0.07)",
                color: filterStatus === s ? "#00D4FF" : "rgba(255,255,255,0.4)",
                fontFamily: "'Outfit', sans-serif",
              }}>
              {s === "all" ? "Todas" : s === "paid" ? "Pagas" : s === "sent" ? "Enviadas" : s === "draft" ? "Rascunho" : "Vencidas"}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(0,212,255,0.08)" }}>
              {["Nº Fatura", "Cliente", "Trabalho", "Valor", "Emissão", "Vencimento", "Estado", "Ações"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-wider" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/4">
            {filtered.map((inv, i) => {
              const cfg = statusConfig[inv.status as keyof typeof statusConfig];
              const Icon = cfg.icon;
              return (
                <tr key={inv.id} className="hover:bg-white/3 transition-colors" style={{ animationDelay: `${i * 0.05}s` }}>
                  <td className="px-4 py-3">
                    <span className="text-sm font-bold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#00D4FF" }}>{inv.id}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-white/75" style={{ fontFamily: "'Outfit', sans-serif" }}>{inv.client}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-white/35" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{inv.job}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#2ECC8F" }}>{inv.amount}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-white/35" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{inv.issued}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs" style={{ fontFamily: "'IBM Plex Mono', monospace", color: inv.status === "overdue" ? "#f87171" : "rgba(255,255,255,0.35)" }}>{inv.due}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded-full w-fit"
                      style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color, fontFamily: "'IBM Plex Mono', monospace" }}>
                      <Icon size={10} />
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded hover:bg-white/8 transition-colors" style={{ color: "rgba(0,212,255,0.5)" }} title="Download">
                        <Download size={13} />
                      </button>
                      {inv.status === "draft" && (
                        <button className="p-1.5 rounded hover:bg-white/8 transition-colors" style={{ color: "rgba(0,212,255,0.5)" }} title="Enviar">
                          <Send size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
