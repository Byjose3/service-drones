"use client";

import { Calendar, ChevronRight, MapPin, User } from "lucide-react";

interface ScheduledJob {
  id: string;
  jobRef: string;
  client: string;
  service: string;
  serviceColor: string;
  time: string;
  location: string;
  tech: string;
  techInitials: string;
  status: "in-progress" | "scheduled" | "delayed";
  progress?: number;
}

const todayJobs: ScheduledJob[] = [
  {
    id: "j1",
    jobRef: "#1047",
    client: "Estufa Moderna",
    service: "Sombreamento de Estufas",
    serviceColor: "#00D4FF",
    time: "11:00",
    location: "Santarém",
    tech: "T. Barker",
    techInitials: "TB",
    status: "in-progress",
    progress: 65,
  },
  {
    id: "j2",
    jobRef: "#1048",
    client: "Torre VG",
    service: "Limpeza de Fachadas",
    serviceColor: "#00D4FF",
    time: "10:30",
    location: "Lisboa",
    tech: "S. Naidoo",
    techInitials: "SN",
    status: "in-progress",
    progress: 40,
  },
  {
    id: "j3",
    jobRef: "#1049",
    client: "Herdade do Sol",
    service: "Pulverização Agrícola",
    serviceColor: "#2ECC8F",
    time: "14:00",
    location: "Beja",
    tech: "J. Petersen",
    techInitials: "JP",
    status: "scheduled",
  },
  {
    id: "j4",
    jobRef: "#1050",
    client: "Parque Solar Alqueva",
    service: "Limpeza de Painéis Solares",
    serviceColor: "#00D4FF",
    time: "13:30",
    location: "Évora",
    tech: "M. Dlamini",
    techInitials: "MD",
    status: "scheduled",
  },
  {
    id: "j5",
    jobRef: "#1051",
    client: "Cooperativa Alentejo",
    service: "Inspeções Técnicas",
    serviceColor: "#a78bfa",
    time: "13:30",
    location: "Portalegre",
    tech: "L. Jacobs",
    techInitials: "LJ",
    status: "in-progress",
    progress: 80,
  },
  {
    id: "j6",
    jobRef: "#1052",
    client: "Quinta Verde",
    service: "Semeadura com Drones",
    serviceColor: "#2ECC8F",
    time: "16:30",
    location: "Setúbal",
    tech: "T. Barker",
    techInitials: "TB",
    status: "scheduled",
  },
];

const statusConfig = {
  "in-progress": { label: "EM CAMPO", color: "#F5A623", dot: "#F5A623" },
  scheduled: { label: "AGENDADO", color: "rgba(255,255,255,0.35)", dot: "rgba(255,255,255,0.25)" },
  delayed: { label: "ATRASADO", color: "#f87171", dot: "#f87171" },
};

export default function TodaySchedule() {
  const inProgress = todayJobs.filter((j) => j.status === "in-progress").length;
  const scheduled = todayJobs.filter((j) => j.status === "scheduled").length;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.6)" }}
          >
            Agenda de Hoje
          </h2>
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: "#F5A623",
                background: "rgba(245,166,35,0.1)",
                border: "1px solid rgba(245,166,35,0.2)",
              }}
            >
              {inProgress} em campo
            </span>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: "rgba(255,255,255,0.35)",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {scheduled} agendados
            </span>
          </div>
        </div>
        <button
          className="flex items-center gap-1 text-xs transition-colors"
          style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(0,212,255,0.6)" }}
        >
          Ver todos os trabalhos <ChevronRight size={13} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {todayJobs.map((job, i) => {
          const sCfg = statusConfig[job.status];
          return (
            <div
              key={job.id}
              className={`glass-card glass-card-hover rounded-xl p-4 cursor-default animate-slide-in-up stagger-${Math.min(i + 1, 8)}`}
            >
              <div className="flex items-start justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-bold"
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#00D4FF" }}
                  >
                    {job.jobRef}
                  </span>
                  <span
                    className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      color: sCfg.color,
                      background: `${sCfg.dot}10`,
                    }}
                  >
                    {sCfg.label}
                  </span>
                </div>
                <span
                  className="text-xs font-bold"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.4)" }}
                >
                  {job.time}
                </span>
              </div>

              <div
                className="text-sm font-semibold mb-0.5"
                style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.85)" }}
              >
                {job.client}
              </div>

              <div
                className="text-[11px] mb-3"
                style={{ fontFamily: "'Outfit', sans-serif", color: job.serviceColor }}
              >
                {job.service}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <MapPin size={10} style={{ color: "rgba(255,255,255,0.25)" }} />
                    <span
                      className="text-[10px]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.30)" }}
                    >
                      {job.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold"
                    style={{
                      background: `${job.serviceColor}18`,
                      border: `1px solid ${job.serviceColor}30`,
                      color: job.serviceColor,
                      fontFamily: "'IBM Plex Mono', monospace",
                    }}
                  >
                    {job.techInitials}
                  </div>
                  <span
                    className="text-[10px]"
                    style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.35)" }}
                  >
                    {job.tech}
                  </span>
                </div>
              </div>

              {job.status === "in-progress" && job.progress !== undefined && (
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-[9px]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
                    >
                      PROGRESSO
                    </span>
                    <span
                      className="text-[9px] font-bold"
                      style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#F5A623" }}
                    >
                      {job.progress}%
                    </span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${job.progress}%`,
                        background: `linear-gradient(90deg, #F5A623, #F5A62380)`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
