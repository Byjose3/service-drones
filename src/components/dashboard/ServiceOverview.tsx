"use client";

import {
  Plane,
  Map,
  Sprout,
  Wind,
  Eye,
  Sun,
  Zap,
  Building2,
  AppWindow,
  Search,
  type LucideIcon,
} from "lucide-react";

interface Service {
  id: string;
  label: string;
  category: "Agricultura" | "Limpeza" | "Inspeção";
  icon: LucideIcon;
  accentColor: string;
  activeJobs: number;
  completedThisMonth: number;
  nextScheduled: string | null;
  status: "active" | "idle" | "busy";
}

const services: Service[] = [
  // Agricultura
  {
    id: "pulverizacao",
    label: "Pulverização Agrícola",
    category: "Agricultura",
    icon: Plane,
    accentColor: "#2ECC8F",
    activeJobs: 2,
    completedThisMonth: 8,
    nextScheduled: "Hoje 14h00",
    status: "active",
  },
  {
    id: "mapeamento",
    label: "Mapeamento Agrícola",
    category: "Agricultura",
    icon: Map,
    accentColor: "#2ECC8F",
    activeJobs: 1,
    completedThisMonth: 5,
    nextScheduled: "Amanhã 09h00",
    status: "active",
  },
  {
    id: "fertilizantes",
    label: "Aplicação de Fertilizantes",
    category: "Agricultura",
    icon: Sprout,
    accentColor: "#2ECC8F",
    activeJobs: 0,
    completedThisMonth: 3,
    nextScheduled: "14 Mar",
    status: "idle",
  },
  {
    id: "semeadura",
    label: "Semeadura com Drones",
    category: "Agricultura",
    icon: Wind,
    accentColor: "#2ECC8F",
    activeJobs: 1,
    completedThisMonth: 2,
    nextScheduled: "Hoje 16h30",
    status: "active",
  },
  {
    id: "vigilancia",
    label: "Vigilância por Drones",
    category: "Agricultura",
    icon: Eye,
    accentColor: "#2ECC8F",
    activeJobs: 0,
    completedThisMonth: 6,
    nextScheduled: null,
    status: "idle",
  },
  // Limpeza
  {
    id: "sombreamento",
    label: "Sombreamento de Estufas",
    category: "Limpeza",
    icon: Sun,
    accentColor: "#00D4FF",
    activeJobs: 1,
    completedThisMonth: 4,
    nextScheduled: "Hoje 11h00",
    status: "busy",
  },
  {
    id: "paineis",
    label: "Limpeza de Painéis Solares",
    category: "Limpeza",
    icon: Zap,
    accentColor: "#00D4FF",
    activeJobs: 3,
    completedThisMonth: 12,
    nextScheduled: "Em campo agora",
    status: "busy",
  },
  {
    id: "fachadas",
    label: "Limpeza de Fachadas",
    category: "Limpeza",
    icon: Building2,
    accentColor: "#00D4FF",
    activeJobs: 1,
    completedThisMonth: 7,
    nextScheduled: "Em campo agora",
    status: "busy",
  },
  {
    id: "janelas",
    label: "Limpeza de Janelas",
    category: "Limpeza",
    icon: AppWindow,
    accentColor: "#00D4FF",
    activeJobs: 0,
    completedThisMonth: 9,
    nextScheduled: "13 Mar",
    status: "idle",
  },
  // Inspeção
  {
    id: "inspecoes",
    label: "Inspeções Técnicas",
    category: "Inspeção",
    icon: Search,
    accentColor: "#a78bfa",
    activeJobs: 2,
    completedThisMonth: 10,
    nextScheduled: "Hoje 13h30",
    status: "active",
  },
];

const categoryConfig = {
  Agricultura: {
    color: "#2ECC8F",
    bg: "rgba(46, 204, 143, 0.08)",
    border: "rgba(46, 204, 143, 0.15)",
    label: "AGRICULTURA",
  },
  Limpeza: {
    color: "#00D4FF",
    bg: "rgba(0, 212, 255, 0.08)",
    border: "rgba(0, 212, 255, 0.15)",
    label: "LIMPEZA",
  },
  Inspeção: {
    color: "#a78bfa",
    bg: "rgba(167, 139, 250, 0.08)",
    border: "rgba(167, 139, 250, 0.15)",
    label: "INSPEÇÃO",
  },
};

const statusDot: Record<Service["status"], string> = {
  active: "#2ECC8F",
  busy: "#F5A623",
  idle: "rgba(255,255,255,0.2)",
};

const statusLabel: Record<Service["status"], string> = {
  active: "ATIVO",
  busy: "OCUPADO",
  idle: "LIVRE",
};

const categories = ["Agricultura", "Limpeza", "Inspeção"] as const;

export default function ServiceOverview() {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.6)" }}
        >
          Visão Geral dos Serviços
        </h2>
        <span
          className="text-xs"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
        >
          10 serviços · 11 trabalhos ativos
        </span>
      </div>

      <div className="space-y-5">
        {categories.map((cat) => {
          const catCfg = categoryConfig[cat];
          const catServices = services.filter((s) => s.category === cat);
          const catActiveJobs = catServices.reduce((sum, s) => sum + s.activeJobs, 0);

          return (
            <div key={cat}>
              {/* Category header */}
              <div className="flex items-center gap-3 mb-2.5">
                <span
                  className="text-[10px] font-bold tracking-widest px-2.5 py-0.5 rounded-full"
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    color: catCfg.color,
                    background: catCfg.bg,
                    border: `1px solid ${catCfg.border}`,
                  }}
                >
                  {catCfg.label}
                </span>
                <div className="flex-1 h-px" style={{ background: catCfg.border }} />
                <span
                  className="text-[10px]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
                >
                  {catActiveJobs} ativo{catActiveJobs !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Service cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-3">
                {catServices.map((svc, i) => {
                  const Icon = svc.icon;
                  return (
                    <div
                      key={svc.id}
                      className={`glass-card glass-card-hover rounded-xl p-4 cursor-default relative overflow-hidden animate-slide-in-up stagger-${Math.min(i + 1, 8)}`}
                    >
                      {/* Subtle accent glow at top */}
                      <div
                        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
                        style={{
                          background: `linear-gradient(90deg, transparent 0%, ${svc.accentColor}50 50%, transparent 100%)`,
                        }}
                      />

                      <div className="flex items-start justify-between mb-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{
                            background: `${svc.accentColor}15`,
                            border: `1px solid ${svc.accentColor}25`,
                          }}
                        >
                          <Icon size={15} style={{ color: svc.accentColor }} />
                        </div>

                        {/* Status dot */}
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              background: statusDot[svc.status],
                              boxShadow: svc.status !== "idle" ? `0 0 6px ${statusDot[svc.status]}` : "none",
                            }}
                          />
                          <span
                            className="text-[9px] font-semibold"
                            style={{
                              fontFamily: "'IBM Plex Mono', monospace",
                              color: statusDot[svc.status],
                            }}
                          >
                            {statusLabel[svc.status]}
                          </span>
                        </div>
                      </div>

                      <div
                        className="text-xs font-semibold mb-2.5 leading-tight"
                        style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.80)" }}
                      >
                        {svc.label}
                      </div>

                      <div className="flex items-end justify-between">
                        <div>
                          <div
                            className="text-xl font-bold"
                            style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              color: svc.activeJobs > 0 ? svc.accentColor : "rgba(255,255,255,0.2)",
                              letterSpacing: "-0.02em",
                            }}
                          >
                            {svc.activeJobs}
                          </div>
                          <div
                            className="text-[9px] mt-0.5"
                            style={{
                              fontFamily: "'IBM Plex Mono', monospace",
                              color: "rgba(255,255,255,0.25)",
                            }}
                          >
                            ativos agora
                          </div>
                        </div>

                        <div className="text-right">
                          <div
                            className="text-[10px] font-semibold"
                            style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.45)" }}
                          >
                            {svc.completedThisMonth}
                          </div>
                          <div
                            className="text-[9px]"
                            style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.2)" }}
                          >
                            este mês
                          </div>
                        </div>
                      </div>

                      {svc.nextScheduled && (
                        <div
                          className="mt-3 pt-2.5 text-[9px] truncate"
                          style={{
                            borderTop: "1px solid rgba(255,255,255,0.05)",
                            fontFamily: "'IBM Plex Mono', monospace",
                            color: svc.nextScheduled.toLowerCase().includes("agora") || svc.nextScheduled.toLowerCase().includes("hoje")
                              ? "#F5A623"
                              : "rgba(255,255,255,0.25)",
                          }}
                        >
                          ↗ {svc.nextScheduled}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
