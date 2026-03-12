"use client";

import KanbanBoard from "@/components/dashboard/KanbanBoard";
import { Plus, Filter, Download } from "lucide-react";

export default function JobsPage() {
  return (
    <div className="animate-fade-in">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>GESTÃO</div>
          <h1 className="text-2xl font-extrabold text-white/92" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Trabalhos</h1>
          <p className="text-sm text-white/35 mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Pipeline completo de trabalhos em curso</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.45)", fontFamily: "'Outfit', sans-serif" }}>
            <Download size={14} /> Exportar
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
            style={{ background: "linear-gradient(135deg, #00D4FF, #0099CC)", color: "#0D1B2A", fontFamily: "'Outfit', sans-serif", boxShadow: "0 4px 14px rgba(0,212,255,0.25)" }}>
            <Plus size={14} /> Novo Trabalho
          </button>
        </div>
      </div>
      <KanbanBoard />
    </div>
  );
}
