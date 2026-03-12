"use client";

import { useState } from "react";
import { Search, Plus, Phone, Mail, MapPin, ChevronRight, X, FileText, Briefcase, DollarSign } from "lucide-react";

const clients = [
  { id: "c1", name: "Quinta Verde", contact: "António Silva", email: "antonio@quintaverde.pt", phone: "+351 962 345 678", location: "Santarém", jobs: 8, outstanding: "€ 2.400", status: "active", initials: "QV", color: "#2ECC8F" },
  { id: "c2", name: "Herdade do Sol", contact: "Maria Costa", email: "maria@herdadedosol.pt", phone: "+351 913 456 789", location: "Évora", jobs: 5, outstanding: "€ 0", status: "active", initials: "HS", color: "#00D4FF" },
  { id: "c3", name: "Solarprime Lda", contact: "Pedro Nunes", email: "pedro@solarprime.pt", phone: "+351 934 567 890", location: "Beja", jobs: 12, outstanding: "€ 8.600", status: "overdue", initials: "SP", color: "#F5A623" },
  { id: "c4", name: "Edifício Marquês", contact: "Carla Ferreira", email: "carla@edificiomarques.pt", phone: "+351 918 678 901", location: "Lisboa", jobs: 3, outstanding: "€ 5.600", status: "active", initials: "EM", color: "#a78bfa" },
  { id: "c5", name: "Cooperativa Alentejo", contact: "João Fonseca", email: "joao@coopalentejo.pt", phone: "+351 265 789 012", location: "Portalegre", jobs: 6, outstanding: "€ 0", status: "active", initials: "CA", color: "#2ECC8F" },
  { id: "c6", name: "Parque Industrial Norte", contact: "Sofia Rodrigues", email: "sofia@parqueind.pt", phone: "+351 253 890 123", location: "Braga", jobs: 4, outstanding: "€ 1.950", status: "active", initials: "PN", color: "#00D4FF" },
  { id: "c7", name: "Estufa Moderna", contact: "Rui Lopes", email: "rui@estufa.pt", phone: "+351 265 901 234", location: "Setúbal", jobs: 9, outstanding: "€ 0", status: "active", initials: "EM", color: "#2ECC8F" },
  { id: "c8", name: "Parque Solar Alqueva", contact: "Ana Mendes", email: "ana@alqueva.pt", phone: "+351 284 012 345", location: "Alentejo", jobs: 15, outstanding: "€ 0", status: "active", initials: "PA", color: "#F5A623" },
];

function ClientDrawer({ client, onClose }: { client: typeof clients[0]; onClose: () => void }) {
  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: "fixed",
        top: 56,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "stretch",
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          marginLeft: "auto",
          width: "100%",
          maxWidth: "28rem",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          background: "rgba(13, 27, 50, 0.98)",
          borderLeft: "1px solid rgba(0, 212, 255, 0.15)",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header — fixed, never scrolls */}
        <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 20px 16px", borderBottom: "1px solid rgba(0,212,255,0.08)" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-base font-bold shrink-0"
              style={{ background: `${client.color}20`, border: `1px solid ${client.color}35`, color: client.color, fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {client.initials}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-white/90 truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{client.name}</h2>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin size={10} style={{ color: "rgba(255,255,255,0.3)", flexShrink: 0 }} />
                <span className="text-[11px] text-white/35 truncate" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{client.location}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="shrink-0 p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors ml-2">
            <X size={16} />
          </button>
        </div>

        {/* Scrollable body — grows to fill, scrolls if content overflows */}
        <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 p-4" style={{ borderBottom: "1px solid rgba(0,212,255,0.06)" }}>
            {[
              { label: "Trabalhos", value: client.jobs, icon: Briefcase, color: "#00D4FF" },
              { label: "Em Aberto", value: client.outstanding, icon: DollarSign, color: client.outstanding === "€ 0" ? "#2ECC8F" : "#F5A623" },
              { label: "Documentos", value: "7", icon: FileText, color: "#a78bfa" },
            ].map((s) => (
              <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(0,212,255,0.07)" }}>
                <s.icon size={14} style={{ color: s.color, margin: "0 auto 4px" }} />
                <div className="text-sm font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: s.color }}>{s.value}</div>
                <div className="text-[10px] text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Contacts */}
          <div className="p-4 space-y-3">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Contacto</h3>
            {[
              { icon: Phone, label: client.phone },
              { icon: Mail, label: client.email },
              { icon: MapPin, label: client.location },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 px-3 py-2.5 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(0,212,255,0.06)" }}>
                <Icon size={14} style={{ color: "rgba(0,212,255,0.4)", flexShrink: 0 }} />
                <span className="text-sm text-white/60 truncate" style={{ fontFamily: "'Outfit', sans-serif" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions — always anchored to bottom */}
        <div style={{ flexShrink: 0, padding: "12px 16px 24px", borderTop: "1px solid rgba(0,212,255,0.06)", display: "flex", flexDirection: "column", gap: "8px" }}>
          <button className="w-full py-2.5 rounded-lg text-sm font-semibold transition-all"
            style={{ background: "linear-gradient(135deg, #00D4FF, #0099CC)", color: "#0D1B2A", fontFamily: "'Outfit', sans-serif" }}>
            + Novo Trabalho
          </button>
          <button className="w-full py-2.5 rounded-lg text-sm transition-all"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.45)", fontFamily: "'Outfit', sans-serif" }}>
            Gerar Relatório
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [selectedClient, setSelectedClient] = useState<typeof clients[0] | null>(null);

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      {selectedClient && <ClientDrawer client={selectedClient} onClose={() => setSelectedClient(null)} />}

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>CRM</div>
          <h1 className="text-2xl font-extrabold text-white/92" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Clientes</h1>
          <p className="text-sm text-white/35 mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>{clients.length} clientes registados</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
          style={{ background: "linear-gradient(135deg, #00D4FF, #0099CC)", color: "#0D1B2A", fontFamily: "'Outfit', sans-serif", boxShadow: "0 4px 14px rgba(0,212,255,0.25)" }}>
          <Plus size={14} /> Novo Cliente
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Pesquisar clientes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm dark-input"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((client, i) => (
          <div
            key={client.id}
            onClick={() => setSelectedClient(client)}
            className={`glass-card glass-card-hover rounded-xl p-4 cursor-pointer animate-slide-in-up stagger-${Math.min(i + 1, 8)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: `${client.color}18`, border: `1px solid ${client.color}30`, color: client.color, fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {client.initials}
              </div>
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: client.status === "overdue" ? "rgba(248,113,113,0.12)" : "rgba(46,204,143,0.12)",
                  border: `1px solid ${client.status === "overdue" ? "rgba(248,113,113,0.3)" : "rgba(46,204,143,0.3)"}`,
                  color: client.status === "overdue" ? "#f87171" : "#2ECC8F",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                {client.status === "overdue" ? "VENCIDO" : "ATIVO"}
              </span>
            </div>

            <h3 className="text-sm font-bold text-white/85 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{client.name}</h3>
            <p className="text-xs text-white/40 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>{client.contact}</p>

            <div className="flex items-center gap-1.5 mb-3">
              <MapPin size={11} style={{ color: "rgba(0,212,255,0.4)" }} />
              <span className="text-[11px] text-white/35" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{client.location}</span>
            </div>

            <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <div>
                <div className="text-[10px] text-white/25" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>TRABALHOS</div>
                <div className="text-sm font-semibold" style={{ color: "#00D4FF", fontFamily: "'Space Grotesk', sans-serif" }}>{client.jobs}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-white/25" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>EM ABERTO</div>
                <div className="text-sm font-semibold" style={{ color: client.outstanding === "€ 0" ? "#2ECC8F" : "#F5A623", fontFamily: "'Space Grotesk', sans-serif" }}>{client.outstanding}</div>
              </div>
              <ChevronRight size={14} style={{ color: "rgba(0,212,255,0.3)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
