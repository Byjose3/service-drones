"use client";

import { LucideIcon, TrendingUp, Clock, CheckCircle2, Calendar, Plus, MapPin, User, ArrowUpRight, MoreHorizontal, ChevronRight } from "lucide-react";

interface ServicePageProps {
  serviceId: string;
  title: string;
  category: string;
  categoryColor: string;
  icon: LucideIcon;
  description: string;
  stats: {
    active: number;
    completedMonth: number;
    scheduled: number;
    revenue: string;
  };
}

const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : "0,212,255";
};

const mockJobs: Record<string, { id: string; client: string; location: string; tech: string; date: string; status: "in-field" | "scheduled" | "completed" }[]> = {
  default: [
    { id: "J-0042", client: "Herdade do Vale Verde", location: "Évora, PT", tech: "Miguel Santos", date: "Hoje, 09:00", status: "in-field" },
    { id: "J-0039", client: "Agro Monte Cristo", location: "Beja, PT", tech: "Ana Ferreira", date: "Hoje, 14:30", status: "scheduled" },
    { id: "J-0035", client: "Quinta da Ribeira", location: "Santarém, PT", tech: "João Pinto", date: "Ontem", status: "completed" },
    { id: "J-0031", client: "Cooperativa Alentejo", location: "Portalegre, PT", tech: "Miguel Santos", date: "18 Jun", status: "completed" },
    { id: "J-0028", client: "Grupo Agri-Sul", location: "Faro, PT", tech: "Ana Ferreira", date: "20 Jun", status: "scheduled" },
  ],
};

const statusConfig = {
  "in-field": { label: "Em Campo", color: "#00D4FF", bg: "rgba(0,212,255,0.1)", border: "rgba(0,212,255,0.2)" },
  "scheduled": { label: "Agendado", color: "#F5A623", bg: "rgba(245,166,35,0.1)", border: "rgba(245,166,35,0.2)" },
  "completed": { label: "Concluído", color: "#2ECC8F", bg: "rgba(46,204,143,0.1)", border: "rgba(46,204,143,0.2)" },
};

const upcomingSchedule = [
  { day: "Hoje", jobs: 3, dotColor: "#00D4FF" },
  { day: "Amanhã", jobs: 2, dotColor: "#F5A623" },
  { day: "Qua", jobs: 4, dotColor: "#2ECC8F" },
  { day: "Qui", jobs: 1, dotColor: "#F5A623" },
  { day: "Sex", jobs: 5, dotColor: "#00D4FF" },
  { day: "Sáb", jobs: 2, dotColor: "#2ECC8F" },
  { day: "Dom", jobs: 0, dotColor: "rgba(255,255,255,0.15)" },
];

const technicianStats = [
  { name: "Miguel Santos", jobs: 12, avatar: "MS", color: "#00D4FF" },
  { name: "Ana Ferreira", jobs: 9, avatar: "AF", color: "#2ECC8F" },
  { name: "João Pinto", jobs: 7, avatar: "JP", color: "#F5A623" },
  { name: "Sara Costa", jobs: 5, avatar: "SC", color: "#a78bfa" },
];

export default function ServicePage({
  serviceId,
  title,
  category,
  categoryColor,
  icon: Icon,
  description,
  stats,
}: ServicePageProps) {
  const rgb = hexToRgb(categoryColor);
  const jobs = mockJobs[serviceId] ?? mockJobs.default;

  const statCards = [
    { label: "Trabalhos Ativos", value: stats.active, icon: Clock, color: categoryColor },
    { label: "Concluídos este Mês", value: stats.completedMonth, icon: CheckCircle2, color: "#2ECC8F" },
    { label: "Agendados", value: stats.scheduled, icon: Calendar, color: "#F5A623" },
    { label: "Receita do Mês", value: stats.revenue, icon: TrendingUp, color: "#a78bfa" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `rgba(${rgb}, 0.1)`,
              border: `1px solid rgba(${rgb}, 0.25)`,
              boxShadow: `0 0 24px rgba(${rgb}, 0.1)`,
            }}
          >
            <Icon size={26} style={{ color: categoryColor }} />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <div
                className="text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-full"
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  background: `rgba(${rgb}, 0.08)`,
                  border: `1px solid rgba(${rgb}, 0.18)`,
                  color: categoryColor,
                }}
              >
                {category}
              </div>
            </div>
            <h1
              className="text-2xl font-extrabold tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.92)" }}
            >
              {title}
            </h1>
            <p
              className="text-sm mt-0.5"
              style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.35)" }}
            >
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <button
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.45)",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Ver Relatórios
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: `rgba(${rgb}, 0.15)`,
              border: `1px solid rgba(${rgb}, 0.3)`,
              color: categoryColor,
              fontFamily: "'Outfit', sans-serif",
              boxShadow: `0 4px 14px rgba(${rgb}, 0.15)`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = `0 6px 20px rgba(${rgb}, 0.3)`;
              (e.currentTarget as HTMLElement).style.background = `rgba(${rgb}, 0.22)`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 14px rgba(${rgb}, 0.15)`;
              (e.currentTarget as HTMLElement).style.background = `rgba(${rgb}, 0.15)`;
            }}
          >
            <Plus size={14} />
            Novo Trabalho
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat) => {
          const StatIcon = stat.icon;
          const statRgb = hexToRgb(stat.color);
          return (
            <div
              key={stat.label}
              className="rounded-xl p-4"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs"
                  style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.4)" }}
                >
                  {stat.label}
                </span>
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: `rgba(${statRgb}, 0.1)` }}
                >
                  <StatIcon size={13} style={{ color: stat.color }} />
                </div>
              </div>
              <div
                className="text-2xl font-bold"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.88)" }}
              >
                {stat.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">
        {/* Recent Jobs Table */}
        <div
          className="xl:col-span-2 rounded-2xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div
            className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: categoryColor, boxShadow: `0 0 6px ${categoryColor}` }}
              />
              <span
                className="text-sm font-semibold"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.8)" }}
              >
                Trabalhos Recentes
              </span>
            </div>
            <button
              className="flex items-center gap-1 text-xs transition-colors"
              style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.3)" }}
            >
              Ver todos
              <ChevronRight size={12} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  {["ID", "Cliente", "Localização", "Técnico", "Data", "Estado"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-2.5 text-[10px] tracking-widest uppercase"
                      style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
                    >
                      {h}
                    </th>
                  ))}
                  <th className="px-5 py-2.5 w-8" />
                </tr>
              </thead>
              <tbody>
                {jobs.map((job, i) => {
                  const sc = statusConfig[job.status];
                  return (
                    <tr
                      key={job.id}
                      className="group transition-colors cursor-pointer"
                      style={{ borderBottom: i < jobs.length - 1 ? "1px solid rgba(255,255,255,0.03)" : "none" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.025)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <td className="px-5 py-3.5">
                        <span
                          className="text-xs font-semibold"
                          style={{ fontFamily: "'IBM Plex Mono', monospace", color: categoryColor }}
                        >
                          {job.id}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className="text-sm"
                          style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.8)" }}
                        >
                          {job.client}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={11} style={{ color: "rgba(255,255,255,0.25)" }} />
                          <span
                            className="text-xs"
                            style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.45)" }}
                          >
                            {job.location}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <User size={11} style={{ color: "rgba(255,255,255,0.25)" }} />
                          <span
                            className="text-xs"
                            style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.55)" }}
                          >
                            {job.tech}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className="text-xs"
                          style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.4)" }}
                        >
                          {job.date}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className="text-[10px] px-2.5 py-1 rounded-full font-semibold"
                          style={{
                            fontFamily: "'IBM Plex Mono', monospace",
                            background: sc.bg,
                            border: `1px solid ${sc.border}`,
                            color: sc.color,
                          }}
                        >
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-3 py-3.5">
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal size={14} style={{ color: "rgba(255,255,255,0.4)" }} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5">
          {/* Weekly Schedule Bar Chart */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-sm font-semibold"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.8)" }}
              >
                Esta Semana
              </span>
              <span
                className="text-[10px] tracking-widest"
                style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.2)" }}
              >
                TRABALHOS
              </span>
            </div>

            <div className="flex items-end gap-2">
              {upcomingSchedule.map((day) => {
                const maxJobs = 5;
                const heightPct = day.jobs === 0 ? 8 : (day.jobs / maxJobs) * 100;
                const dayRgb = hexToRgb(day.dotColor.startsWith("#") ? day.dotColor : "#ffffff");
                return (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full flex items-end justify-center" style={{ height: "60px" }}>
                      <div
                        className="w-full rounded-sm transition-all"
                        style={{
                          height: `${heightPct}%`,
                          background: day.jobs > 0
                            ? `linear-gradient(180deg, rgba(${dayRgb},0.5) 0%, rgba(${dayRgb},0.15) 100%)`
                            : "rgba(255,255,255,0.04)",
                          border: day.jobs > 0 ? `1px solid rgba(${dayRgb},0.25)` : "1px solid rgba(255,255,255,0.06)",
                        }}
                      />
                    </div>
                    <span
                      className="text-[9px]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.3)" }}
                    >
                      {day.day}
                    </span>
                    {day.jobs > 0 && (
                      <span
                        className="text-[9px] font-bold"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.5)" }}
                      >
                        {day.jobs}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Technicians */}
          <div
            className="rounded-2xl p-5 flex-1"
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-sm font-semibold"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.8)" }}
              >
                Top Técnicos
              </span>
              <ArrowUpRight size={14} style={{ color: "rgba(255,255,255,0.2)" }} />
            </div>

            <div className="flex flex-col gap-3">
              {technicianStats.map((tech) => {
                const maxJobs = technicianStats[0].jobs;
                const pct = (tech.jobs / maxJobs) * 100;
                const techRgb = hexToRgb(tech.color);
                return (
                  <div key={tech.name}>
                    <div className="flex items-center gap-3 mb-1.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                        style={{
                          background: `rgba(${techRgb},0.15)`,
                          border: `1px solid rgba(${techRgb},0.25)`,
                          color: tech.color,
                          fontFamily: "'IBM Plex Mono', monospace",
                        }}
                      >
                        {tech.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className="text-xs truncate"
                            style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.7)" }}
                          >
                            {tech.name}
                          </span>
                          <span
                            className="text-xs ml-2 flex-shrink-0"
                            style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.4)" }}
                          >
                            {tech.jobs}
                          </span>
                        </div>
                        <div
                          className="h-1 rounded-full overflow-hidden"
                          style={{ background: "rgba(255,255,255,0.05)" }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${pct}%`,
                              background: `linear-gradient(90deg, ${tech.color} 0%, rgba(${techRgb},0.4) 100%)`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Novo Trabalho", desc: "Criar agendamento", icon: Plus, color: categoryColor },
          { label: "Ver Mapa", desc: "Localização em campo", icon: MapPin, color: "#F5A623" },
          { label: "Relatório", desc: "Gerar PDF do período", icon: TrendingUp, color: "#2ECC8F" },
          { label: "Agenda", desc: "Ver calendário completo", icon: Calendar, color: "#a78bfa" },
        ].map((action) => {
          const ActionIcon = action.icon;
          const actionRgb = hexToRgb(action.color);
          return (
            <button
              key={action.label}
              className="rounded-xl p-4 text-left transition-all"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = `rgba(${actionRgb},0.06)`;
                (e.currentTarget as HTMLElement).style.borderColor = `rgba(${actionRgb},0.2)`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.025)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
              }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                style={{ background: `rgba(${actionRgb},0.1)`, border: `1px solid rgba(${actionRgb},0.15)` }}
              >
                <ActionIcon size={15} style={{ color: action.color }} />
              </div>
              <div
                className="text-sm font-semibold mb-0.5"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.8)" }}
              >
                {action.label}
              </div>
              <div
                className="text-xs"
                style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.3)" }}
              >
                {action.desc}
              </div>
            </button>
          );
        })}
      </div>

      <div className="h-8" />
    </div>
  );
}
