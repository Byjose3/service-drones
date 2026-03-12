"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  Calendar,
  User,
  ChevronRight,
  Plus,
  GripVertical,
} from "lucide-react";

type ServiceType =
  | "Pulverização Agrícola"
  | "Mapeamento Agrícola"
  | "Aplicação de Fertilizantes"
  | "Semeadura com Drones"
  | "Vigilância por Drones"
  | "Limpeza de Painéis Solares"
  | "Limpeza de Fachadas"
  | "Limpeza de Janelas"
  | "Sombreamento de Estufas"
  | "Inspeções Técnicas";

type ServiceCategory = "Agricultura" | "Limpeza" | "Inspeção";

type JobStatus = "Lead" | "Quoted" | "Scheduled" | "In Field" | "Completed" | "Invoiced";

interface JobCard {
  id: string;
  jobNumber: string;
  client: string;
  serviceType: ServiceType;
  technician: string;
  techInitials: string;
  date: string;
  location: string;
  value: string;
  status: JobStatus;
  priority?: "urgent" | "normal";
}

const getServiceCategory = (s: ServiceType): ServiceCategory => {
  if (
    s === "Pulverização Agrícola" ||
    s === "Mapeamento Agrícola" ||
    s === "Aplicação de Fertilizantes" ||
    s === "Semeadura com Drones" ||
    s === "Vigilância por Drones"
  )
    return "Agricultura";
  if (
    s === "Limpeza de Painéis Solares" ||
    s === "Limpeza de Fachadas" ||
    s === "Limpeza de Janelas" ||
    s === "Sombreamento de Estufas"
  )
    return "Limpeza";
  return "Inspeção";
};

const categoryConfig: Record<ServiceCategory, { badgeClass: string; dot: string }> = {
  Agricultura: { badgeClass: "badge-agriculture", dot: "#2ECC8F" },
  Limpeza: { badgeClass: "badge-cleaning", dot: "#a78bfa" },
  Inspeção: { badgeClass: "badge-inspection", dot: "#00D4FF" },
};

const statusColumns: { id: JobStatus; label: string; color: string }[] = [
  { id: "Lead", label: "Lead", color: "rgba(255,255,255,0.3)" },
  { id: "Quoted", label: "Orçado", color: "#F5A623" },
  { id: "Scheduled", label: "Agendado", color: "#00D4FF" },
  { id: "In Field", label: "Em Campo", color: "#2ECC8F" },
  { id: "Completed", label: "Concluído", color: "#a78bfa" },
  { id: "Invoiced", label: "Faturado", color: "rgba(46, 204, 143, 0.7)" },
];

const initialJobs: JobCard[] = [
  {
    id: "j1",
    jobNumber: "#1045",
    client: "Quinta Verde",
    serviceType: "Pulverização Agrícola",
    technician: "T. Barker",
    techInitials: "TB",
    date: "Hoje 09:00",
    location: "Santarém",
    value: "€ 1.800",
    status: "Lead",
  },
  {
    id: "j2",
    jobNumber: "#1046",
    client: "Herdade do Sol",
    serviceType: "Mapeamento Agrícola",
    technician: "S. Naidoo",
    techInitials: "SN",
    date: "Hoje 14:00",
    location: "Évora",
    value: "€ 2.400",
    status: "Lead",
    priority: "urgent",
  },
  {
    id: "j3",
    jobNumber: "#1041",
    client: "Solarprime Lda",
    serviceType: "Limpeza de Painéis Solares",
    technician: "J. Petersen",
    techInitials: "JP",
    date: "12 Mar 10:00",
    location: "Beja",
    value: "€ 3.200",
    status: "Quoted",
  },
  {
    id: "j4",
    jobNumber: "#1039",
    client: "Edifício Marquês",
    serviceType: "Limpeza de Fachadas",
    technician: "L. Jacobs",
    techInitials: "LJ",
    date: "15 Mar 08:30",
    location: "Lisboa",
    value: "€ 5.600",
    status: "Quoted",
    priority: "urgent",
  },
  {
    id: "j5",
    jobNumber: "#1043",
    client: "Cooperativa Alentejo",
    serviceType: "Semeadura com Drones",
    technician: "T. Barker",
    techInitials: "TB",
    date: "13 Mar 07:00",
    location: "Portalegre",
    value: "€ 2.100",
    status: "Scheduled",
  },
  {
    id: "j6",
    jobNumber: "#1044",
    client: "Parque Industrial Norte",
    serviceType: "Inspeções Técnicas",
    technician: "M. Dlamini",
    techInitials: "MD",
    date: "13 Mar 11:00",
    location: "Braga",
    value: "€ 1.950",
    status: "Scheduled",
  },
  {
    id: "j7",
    jobNumber: "#1047",
    client: "Estufa Moderna",
    serviceType: "Sombreamento de Estufas",
    technician: "T. Barker",
    techInitials: "TB",
    date: "Hoje 07:30",
    location: "Setúbal",
    value: "€ 1.600",
    status: "In Field",
  },
  {
    id: "j8",
    jobNumber: "#1048",
    client: "Torre Vasco da Gama",
    serviceType: "Limpeza de Janelas",
    technician: "S. Naidoo",
    techInitials: "SN",
    date: "Hoje 10:00",
    location: "Lisboa",
    value: "€ 4.200",
    status: "In Field",
  },
  {
    id: "j9",
    jobNumber: "#1036",
    client: "Quinta dos Ventos",
    serviceType: "Vigilância por Drones",
    technician: "L. Jacobs",
    techInitials: "LJ",
    date: "10 Mar",
    location: "Algarve",
    value: "€ 2.800",
    status: "Completed",
  },
  {
    id: "j10",
    jobNumber: "#1033",
    client: "Parque Solar Alqueva",
    serviceType: "Limpeza de Painéis Solares",
    technician: "J. Petersen",
    techInitials: "JP",
    date: "08 Mar",
    location: "Alentejo",
    value: "€ 4.500",
    status: "Invoiced",
  },
];

function TechAvatar({ initials, accentColor }: { initials: string; accentColor: string }) {
  return (
    <div
      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
      style={{
        background: `linear-gradient(135deg, ${accentColor}30 0%, ${accentColor}10 100%)`,
        border: `1px solid ${accentColor}40`,
        color: accentColor,
        fontFamily: "'IBM Plex Mono', monospace",
      }}
    >
      {initials}
    </div>
  );
}

const techColors: Record<string, string> = {
  TB: "#2ECC8F",
  SN: "#00D4FF",
  JP: "#F5A623",
  LJ: "#a78bfa",
  MD: "#f87171",
};

export default function KanbanBoard() {
  const [jobs, setJobs] = useState<JobCard[]>(initialJobs);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<JobStatus | null>(null);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  const getJobsByStatus = (status: JobStatus) =>
    jobs.filter((j) => j.status === status);

  const handleDragStart = (e: React.DragEvent, jobId: string) => {
    setDraggingId(jobId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, status: JobStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverColumn(status);
  };

  const handleDrop = (e: React.DragEvent, targetStatus: JobStatus) => {
    e.preventDefault();
    if (!draggingId) return;

    const job = jobs.find((j) => j.id === draggingId);
    if (!job || job.status === targetStatus) {
      setDraggingId(null);
      setDragOverColumn(null);
      return;
    }

    setJobs((prev) =>
      prev.map((j) => (j.id === draggingId ? { ...j, status: targetStatus } : j))
    );
    setDraggingId(null);
    setDragOverColumn(null);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDragOverColumn(null);
  };

  return (
    <section className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <h2
            className="text-base font-bold"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.85)" }}
          >
            Pipeline de Trabalhos
          </h2>
          <div
            className="text-xs px-2 py-1 rounded-md"
            style={{
              background: "rgba(0, 212, 255, 0.08)",
              border: "1px solid rgba(0, 212, 255, 0.15)",
              color: "rgba(0, 212, 255, 0.7)",
              fontFamily: "'IBM Plex Mono', monospace",
            }}
          >
            {jobs.length} TRABALHOS
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors hover:bg-white/5"
            style={{
              border: "1px solid rgba(0, 212, 255, 0.15)",
              color: "rgba(0, 212, 255, 0.6)",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <Plus size={12} />
            Novo Trabalho
          </button>
          <button
            className="px-3 py-1.5 rounded-lg text-xs transition-colors hover:bg-white/5"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.08)",
              color: "rgba(255,255,255,0.35)",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Filtrar
          </button>
        </div>
      </div>

      {/* Kanban */}
      <div className="flex gap-3 overflow-x-auto pb-4">
        {statusColumns.map((col) => {
          const colJobs = getJobsByStatus(col.id);
          const isDragTarget = dragOverColumn === col.id;

          return (
            <div
              key={col.id}
              className="flex-shrink-0 flex flex-col rounded-xl transition-all"
              style={{
                width: "230px",
                minHeight: "400px",
                background: isDragTarget ? "rgba(0, 212, 255, 0.04)" : "rgba(13, 27, 42, 0.55)",
                border: isDragTarget
                  ? "1px solid rgba(0, 212, 255, 0.3)"
                  : "1px solid rgba(0, 212, 255, 0.07)",
              }}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              {/* Column Header */}
              <div
                className="flex items-center justify-between px-3 py-3 rounded-t-xl"
                style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.07)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: col.color, boxShadow: `0 0 6px ${col.color}80` }}
                  />
                  <span
                    className="text-xs font-semibold"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.7)" }}
                  >
                    {col.label}
                  </span>
                </div>
                <span
                  className="text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    background: "rgba(255, 255, 255, 0.07)",
                    color: col.color,
                  }}
                >
                  {colJobs.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex-1 p-2 flex flex-col gap-2">
                {colJobs.map((job) => {
                  const cat = getServiceCategory(job.serviceType);
                  const svcConfig = categoryConfig[cat];
                  const isDragging = draggingId === job.id;
                  const techColor = techColors[job.techInitials] || "#00D4FF";
                  const isExpanded = expandedJob === job.id;

                  return (
                    <div
                      key={job.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, job.id)}
                      onDragEnd={handleDragEnd}
                      className="rounded-lg p-3 cursor-grab active:cursor-grabbing transition-all relative group"
                      style={{
                        background: isDragging
                          ? "rgba(0, 212, 255, 0.08)"
                          : "rgba(17, 34, 64, 0.8)",
                        border: isDragging
                          ? "1px solid rgba(0, 212, 255, 0.3)"
                          : "1px solid rgba(0, 212, 255, 0.1)",
                        opacity: isDragging ? 0.5 : 1,
                        boxShadow: isDragging
                          ? "0 12px 30px rgba(0,0,0,0.5), 0 0 20px rgba(0,212,255,0.1)"
                          : "0 2px 8px rgba(0,0,0,0.2)",
                        transform: isDragging ? "rotate(2deg)" : "none",
                      }}
                    >
                      {/* Priority indicator */}
                      {job.priority === "urgent" && (
                        <div
                          className="absolute top-0 right-0 w-0 h-0"
                          style={{
                            borderLeft: "16px solid transparent",
                            borderTop: "16px solid #f5a623",
                            borderRadius: "0 8px 0 0",
                          }}
                        />
                      )}

                      {/* Top row */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-1.5">
                          <GripVertical size={12} className="text-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <span
                            className="text-[10px] font-bold"
                            style={{
                              fontFamily: "'IBM Plex Mono', monospace",
                              color: "rgba(255,255,255,0.35)",
                            }}
                          >
                            {job.jobNumber}
                          </span>
                        </div>
                        <button
                          onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                          className="text-white/20 hover:text-white/50 transition-colors"
                        >
                          <MoreHorizontal size={14} />
                        </button>
                      </div>

                      {/* Client name */}
                      <div
                        className="text-sm font-semibold mb-2 leading-tight"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          color: "rgba(255,255,255,0.85)",
                        }}
                      >
                        {job.client}
                      </div>

                      {/* Service badge */}
                      <div className="mb-2">
                        <span
                          className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${svcConfig.badgeClass}`}
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {job.serviceType}
                        </span>
                      </div>

                      {/* Details row */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <TechAvatar initials={job.techInitials} accentColor={techColor} />
                          <span
                            className="text-[10px]"
                            style={{
                              fontFamily: "'IBM Plex Mono', monospace",
                              color: "rgba(255,255,255,0.35)",
                            }}
                          >
                            {job.technician}
                          </span>
                        </div>
                        <div
                          className="text-xs font-semibold"
                          style={{
                            fontFamily: "'IBM Plex Mono', monospace",
                            color: "rgba(46, 204, 143, 0.8)",
                          }}
                        >
                          {job.value}
                        </div>
                      </div>

                      {/* Date */}
                      <div
                        className="flex items-center gap-1 mt-2 pt-2"
                        style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                      >
                        <Calendar size={10} style={{ color: "rgba(0, 212, 255, 0.4)" }} />
                        <span
                          className="text-[10px]"
                          style={{
                            fontFamily: "'IBM Plex Mono', monospace",
                            color: "rgba(0, 212, 255, 0.5)",
                          }}
                        >
                          {job.date}
                        </span>
                      </div>

                      {/* Expanded details */}
                      {isExpanded && (
                        <div
                          className="mt-2 pt-2 space-y-1"
                          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                        >
                          <div className="flex items-center gap-1.5">
                            <User size={10} style={{ color: "rgba(255,255,255,0.25)" }} />
                            <span
                              className="text-[10px]"
                              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.35)" }}
                            >
                              {job.location}
                            </span>
                          </div>
                          <div className="flex gap-1.5 mt-2">
                            <button
                              className="flex-1 py-1 rounded text-[10px] font-medium transition-colors"
                              style={{
                                background: "rgba(0, 212, 255, 0.1)",
                                border: "1px solid rgba(0, 212, 255, 0.2)",
                                color: "#00D4FF",
                                fontFamily: "'Outfit', sans-serif",
                              }}
                            >
                              Ver Detalhes
                            </button>
                            <button
                              className="flex-1 py-1 rounded text-[10px] font-medium transition-colors"
                              style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                color: "rgba(255,255,255,0.4)",
                                fontFamily: "'Outfit', sans-serif",
                              }}
                            >
                              Editar
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Add card CTA */}
                <button
                  className="w-full py-2.5 rounded-lg text-[11px] transition-colors flex items-center justify-center gap-1.5 mt-1"
                  style={{
                    border: "1px dashed rgba(0, 212, 255, 0.12)",
                    color: "rgba(0, 212, 255, 0.3)",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0, 212, 255, 0.3)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(0, 212, 255, 0.6)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(0, 212, 255, 0.04)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0, 212, 255, 0.12)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(0, 212, 255, 0.3)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <Plus size={11} />
                  Adicionar
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 mt-3">
        <span
          className="text-[10px]"
          style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.2)" }}
        >
          CATEGORIA:
        </span>
        {(Object.entries(categoryConfig) as [ServiceCategory, { badgeClass: string; dot: string }][]).map(([cat, cfg]) => (
          <div key={cat} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: cfg.dot }} />
            <span
              className="text-[10px]"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.3)" }}
            >
              {cat}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
