"use client";

import { useState } from "react";
import { FileText, Download, Search, Camera, File, CheckCircle, Clock, Plus, Eye } from "lucide-react";

const reports = [
  { id: "r1", name: "Relatório Pulverização — Quinta Verde", job: "#1045", date: "10 Mar 2025", type: "pdf", size: "2.4 MB", status: "completed", client: "Quinta Verde", pages: 8 },
  { id: "r2", name: "Mapeamento NDVI — Herdade do Sol", job: "#1041", date: "08 Mar 2025", type: "pdf", size: "5.1 MB", status: "completed", client: "Herdade do Sol", pages: 14 },
  { id: "r3", name: "Inspeção Técnica — Parque Industrial", job: "#1044", date: "07 Mar 2025", type: "pdf", size: "3.8 MB", status: "completed", client: "Parque Industrial Norte", pages: 11 },
  { id: "r4", name: "Limpeza Painéis — Solarprime", job: "#1033", date: "05 Mar 2025", type: "pdf", size: "1.9 MB", status: "completed", client: "Solarprime Lda", pages: 6 },
  { id: "r5", name: "Relatório Limpeza — Torre Vasco da Gama", job: "#1048", date: "—", type: "pdf", size: "—", status: "pending", client: "Torre Vasco da Gama", pages: 0 },
  { id: "r6", name: "Semeadura Drones — Cooperativa Alentejo", job: "#1043", date: "—", type: "pdf", size: "—", status: "pending", client: "Cooperativa Alentejo", pages: 0 },
];

const photos = [
  { id: "p1", label: "Pulverização Quinta Verde", count: 18, job: "#1045", date: "10 Mar" },
  { id: "p2", label: "Painéis Solarprime Beja", count: 24, job: "#1033", date: "05 Mar" },
  { id: "p3", label: "Inspeção Parque Industrial", count: 31, job: "#1044", date: "07 Mar" },
  { id: "p4", label: "Limpeza Torre VG", count: 12, job: "#1048", date: "Em curso" },
];

export default function ReportsPage() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"reports" | "photos">("reports");

  const filtered = reports.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.client.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>DOCUMENTAÇÃO</div>
          <h1 className="text-2xl font-extrabold text-white/92" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Relatórios & Docs</h1>
          <p className="text-sm text-white/35 mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Relatórios gerados e arquivo fotográfico</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
          style={{ background: "linear-gradient(135deg, #00D4FF, #0099CC)", color: "#0D1B2A", fontFamily: "'Outfit', sans-serif", boxShadow: "0 4px 14px rgba(0,212,255,0.25)" }}>
          <Plus size={14} /> Gerar Relatório
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-lg mb-6 w-fit" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
        {([["reports", "Relatórios", FileText], ["photos", "Galeria Fotos", Camera]] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)} className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all"
            style={{
              background: tab === id ? "rgba(0,212,255,0.12)" : "transparent",
              border: tab === id ? "1px solid rgba(0,212,255,0.22)" : "1px solid transparent",
              color: tab === id ? "#00D4FF" : "rgba(255,255,255,0.4)",
              fontFamily: "'Outfit', sans-serif",
            }}>
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {tab === "reports" && (
        <>
          <div className="relative mb-5 max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" placeholder="Pesquisar relatórios..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm dark-input" />
          </div>

          <div className="space-y-2">
            {filtered.map((report, i) => (
              <div key={report.id} className={`glass-card rounded-xl p-4 flex items-center gap-4 animate-slide-in-up stagger-${Math.min(i + 1, 8)}`}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: report.status === "completed" ? "rgba(46,204,143,0.1)" : "rgba(245,166,35,0.1)",
                    border: `1px solid ${report.status === "completed" ? "rgba(46,204,143,0.25)" : "rgba(245,166,35,0.25)"}`,
                  }}>
                  {report.status === "completed"
                    ? <CheckCircle size={18} style={{ color: "#2ECC8F" }} />
                    : <Clock size={18} style={{ color: "#F5A623" }} />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white/80 truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{report.name}</div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-[10px] text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{report.job}</span>
                    <span className="text-[10px] text-white/25" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{report.date}</span>
                    {report.status === "completed" && <span className="text-[10px] text-white/25" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{report.size} · {report.pages}pp</span>}
                  </div>
                </div>

                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                  style={{
                    background: report.status === "completed" ? "rgba(46,204,143,0.1)" : "rgba(245,166,35,0.1)",
                    border: `1px solid ${report.status === "completed" ? "rgba(46,204,143,0.25)" : "rgba(245,166,35,0.25)"}`,
                    color: report.status === "completed" ? "#2ECC8F" : "#F5A623",
                    fontFamily: "'IBM Plex Mono', monospace",
                  }}>
                  {report.status === "completed" ? "PRONTO" : "PENDENTE"}
                </span>

                <div className="flex gap-1.5">
                  {report.status === "completed" && (
                    <>
                      <button className="p-2 rounded-lg transition-colors hover:bg-white/8" style={{ color: "rgba(0,212,255,0.5)" }} title="Ver"><Eye size={14} /></button>
                      <button className="p-2 rounded-lg transition-colors hover:bg-white/8" style={{ color: "rgba(0,212,255,0.5)" }} title="Download"><Download size={14} /></button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "photos" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {photos.map((album, i) => (
            <div key={album.id} className={`glass-card glass-card-hover rounded-xl overflow-hidden cursor-pointer animate-slide-in-up stagger-${i + 1}`}>
              {/* Photo placeholder */}
              <div className="h-36 flex items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(17,34,64,0.8) 100%)" }}>
                <Camera size={28} style={{ color: "rgba(0,212,255,0.25)" }} />
              </div>
              <div className="p-3">
                <div className="text-sm font-semibold text-white/75 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{album.label}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{album.job} · {album.date}</span>
                  <span className="text-xs font-bold" style={{ color: "#00D4FF", fontFamily: "'IBM Plex Mono', monospace" }}>{album.count} fotos</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
