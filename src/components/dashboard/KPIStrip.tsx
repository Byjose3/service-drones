"use client";

import { useEffect, useState } from "react";
import {
  Zap,
  FileText,
  Euro,
  Radio,
  TrendingUp,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";

interface KPIStat {
  id: string;
  label: string;
  value: string;
  subValue: string;
  icon: LucideIcon;
  trend: "up" | "down" | "neutral";
  trendValue: string;
  accentColor: string;
  glowColor: string;
  bgGradient: string;
  staggerClass: string;
}

const kpiStats: KPIStat[] = [
  {
    id: "active_jobs",
    label: "Trabalhos Ativos Hoje",
    value: "12",
    subValue: "3 em campo agora",
    icon: Zap,
    trend: "up",
    trendValue: "+3 vs ontem",
    accentColor: "#00D4FF",
    glowColor: "rgba(0, 212, 255, 0.15)",
    bgGradient: "linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, transparent 100%)",
    staggerClass: "stagger-1",
  },
  {
    id: "pending_quotes",
    label: "Orçamentos Pendentes",
    value: "7",
    subValue: "2 a expirar em breve",
    icon: FileText,
    trend: "down",
    trendValue: "-2 esta semana",
    accentColor: "#F5A623",
    glowColor: "rgba(245, 166, 35, 0.15)",
    bgGradient: "linear-gradient(135deg, rgba(245, 166, 35, 0.08) 0%, transparent 100%)",
    staggerClass: "stagger-2",
  },
  {
    id: "open_invoices",
    label: "Faturas em Aberto",
    value: "€ 18.200",
    subValue: "5 faturas · 2 vencidas",
    icon: Euro,
    trend: "up",
    trendValue: "+€ 4k este mês",
    accentColor: "#2ECC8F",
    glowColor: "rgba(46, 204, 143, 0.15)",
    bgGradient: "linear-gradient(135deg, rgba(46, 204, 143, 0.08) 0%, transparent 100%)",
    staggerClass: "stagger-3",
  },
  {
    id: "fleet_status",
    label: "Estado da Frota",
    value: "8 / 11",
    subValue: "3 em manutenção",
    icon: Radio,
    trend: "neutral",
    trendValue: "1 offline",
    accentColor: "#a78bfa",
    glowColor: "rgba(139, 92, 246, 0.15)",
    bgGradient: "linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, transparent 100%)",
    staggerClass: "stagger-4",
  },
];

export default function KPIStrip() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.6)" }}
          >
            Operações em Tempo Real
          </h2>
          <div
            className="flex items-center gap-1.5 px-2 py-1 rounded-full"
            style={{ background: "rgba(46, 204, 143, 0.1)", border: "1px solid rgba(46, 204, 143, 0.2)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full status-active live-dot" style={{ position: "relative" }} />
            <span className="text-[10px] font-medium" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#2ECC8F" }}>
              LIVE
            </span>
          </div>
        </div>
        <div
          className="text-xs"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
          suppressHydrationWarning
        >
          Atualizado: {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              className={`glass-card glass-card-hover rounded-xl p-5 cursor-default relative overflow-hidden animate-count-up ${stat.staggerClass}`}
            >
              <div className="absolute inset-0 rounded-xl pointer-events-none" style={{ background: stat.bgGradient }} />

              <div className="relative flex items-start justify-between mb-3">
                <div
                  className="text-xs font-medium"
                  style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.45)", letterSpacing: "0.03em" }}
                >
                  {stat.label}
                </div>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${stat.accentColor}18`, border: `1px solid ${stat.accentColor}28` }}
                >
                  <Icon size={16} style={{ color: stat.accentColor }} />
                </div>
              </div>

              <div className="relative mb-2">
                <div
                  className="text-3xl font-bold"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: stat.accentColor,
                    textShadow: `0 0 20px ${stat.glowColor}`,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.value}
                </div>
              </div>

              <div className="relative flex items-center justify-between">
                <span className="text-[11px]" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.35)" }}>
                  {stat.subValue}
                </span>
                <div
                  className="flex items-center gap-1"
                  style={{ color: stat.trend === "up" ? "#2ECC8F" : stat.trend === "down" ? "#F5A623" : "rgba(255,255,255,0.3)" }}
                >
                  {stat.trend === "up" ? <TrendingUp size={11} /> : stat.trend === "down" ? <TrendingDown size={11} /> : null}
                  <span className="text-[10px]" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{stat.trendValue}</span>
                </div>
              </div>

              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl"
                style={{ background: `linear-gradient(90deg, transparent 0%, ${stat.accentColor}40 50%, transparent 100%)` }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
