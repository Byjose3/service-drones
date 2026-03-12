"use client";

import { useState } from "react";
import { MapPin, Clock, ChevronRight, User, Navigation, ZoomIn, ZoomOut, Maximize2, Radio } from "lucide-react";

const statusColor = (s: string) =>
  s === "active" ? "#2ECC8F" : s === "alert" ? "#f87171" : "#00D4FF";

const statusLabel = (s: string) =>
  s === "active" ? "EM CAMPO" : s === "alert" ? "ALERTA" : "AGENDADO";

type FieldJob = { id: string; jobRef: string; client: string; service: string; tech: string; initials: string; color: string; location: string; coords: { x: number; y: number }; lat: string; lng: string; startTime: string; endTime: string; status: string; progress: number };
type TechEntry = { name: string; initials: string; color: string; jobs: number; status: string };

function MapView({ jobs, techs }: { jobs: FieldJob[]; techs: TechEntry[] }) {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  const selected = jobs.find(j => j.id === selectedJob);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6" style={{ minHeight: 600 }}>
      {/* Map panel */}
      <div className="xl:col-span-2 relative rounded-2xl overflow-hidden" style={{ minHeight: 580, background: "rgba(9,18,35,0.95)", border: "1px solid rgba(0,212,255,0.15)" }}>

        {/* Toolbar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)" }}>
              <Radio size={10} style={{ color: "#00D4FF" }} />
              <span className="text-[10px] font-semibold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#00D4FF" }}>LIVE TRACKING</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg" style={{ background: "rgba(17,34,64,0.85)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <span className="text-[10px]" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.35)" }}>Portugal · {jobs.length} locais ativos</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {[
              { icon: ZoomIn, action: () => setZoom(z => Math.min(z + 0.2, 2)) },
              { icon: ZoomOut, action: () => setZoom(z => Math.max(z - 0.2, 0.6)) },
              { icon: Maximize2, action: () => setZoom(1) },
            ].map(({ icon: Icon, action }, i) => (
              <button key={i} onClick={action}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-105"
                style={{ background: "rgba(17,34,64,0.85)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
                <Icon size={12} />
              </button>
            ))}
          </div>
        </div>

        {/* SVG Map of Portugal */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ transform: `scale(${zoom})`, transition: "transform 0.3s ease" }}>
          <svg viewBox="0 0 100 130" className="w-full h-full" style={{ maxWidth: 420, maxHeight: 530 }}>
            {/* Grid */}
            {[10,20,30,40,50,60,70,80,90].map(v => (
              <g key={v}>
                <line x1={v} y1={0} x2={v} y2={130} stroke="rgba(0,212,255,0.04)" strokeWidth="0.3" />
                <line x1={0} y1={v} x2={100} y2={v} stroke="rgba(0,212,255,0.04)" strokeWidth="0.3" />
              </g>
            ))}

            {/* Portugal mainland silhouette */}
            <path
              d="M28,10 L35,8 L44,9 L52,8 L60,10 L67,12 L72,18 L74,26 L73,34 L71,42 L72,50 L70,58 L68,66 L66,72 L64,78 L60,84 L57,90 L54,96 L50,102 L46,108 L42,112 L38,115 L35,117 L32,115 L30,110 L28,104 L27,98 L28,92 L30,86 L30,80 L28,74 L26,68 L24,62 L22,56 L21,48 L20,40 L20,32 L22,24 L24,18 Z"
              fill="rgba(17,34,64,0.75)"
              stroke="rgba(0,212,255,0.22)"
              strokeWidth="0.5"
            />

            {/* Internal region lines */}
            <line x1="20" y1="38" x2="74" y2="38" stroke="rgba(0,212,255,0.07)" strokeWidth="0.3" strokeDasharray="2,2" />
            <line x1="20" y1="62" x2="70" y2="62" stroke="rgba(0,212,255,0.07)" strokeWidth="0.3" strokeDasharray="2,2" />
            <line x1="20" y1="82" x2="67" y2="82" stroke="rgba(0,212,255,0.07)" strokeWidth="0.3" strokeDasharray="2,2" />

            {/* Dashed route lines between active jobs */}
            {jobs.filter(j => j.status === "active").map((job, i) =>
              jobs.filter(j2 => j2.status === "active" && j2.id !== job.id).map(job2 => (
                <line key={`${job.id}-${job2.id}`}
                  x1={job.coords.x} y1={job.coords.y}
                  x2={job2.coords.x} y2={job2.coords.y}
                  stroke={statusColor("active")} strokeWidth="0.25" strokeDasharray="1.5,2" opacity="0.2" />
              ))
            )}

            {/* Job pins */}
            {jobs.map(job => {
              const isSelected = selectedJob === job.id;
              const col = statusColor(job.status);
              return (
                <g key={job.id} onClick={() => setSelectedJob(isSelected ? null : job.id)} style={{ cursor: "pointer" }}>
                  {/* Outer pulse ring */}
                  {(job.status === "active" || job.status === "alert") && (
                    <circle cx={job.coords.x} cy={job.coords.y} r={isSelected ? 8 : 5.5}
                      fill="none" stroke={col} strokeWidth="0.4" opacity="0.35" />
                  )}
                  {/* Main pin */}
                  <circle cx={job.coords.x} cy={job.coords.y} r={isSelected ? 5 : 3.5}
                    fill={`${col}20`} stroke={col} strokeWidth={isSelected ? "0.9" : "0.55"} />
                  {/* Center dot */}
                  <circle cx={job.coords.x} cy={job.coords.y} r={1.4} fill={col} />
                  {/* Tooltip on select */}
                  {isSelected && (
                    <g>
                      <rect x={job.coords.x - 16} y={job.coords.y - 14} width={32} height={9} rx={1.5}
                        fill="rgba(9,18,35,0.94)" stroke={col} strokeWidth="0.45" />
                      <text x={job.coords.x} y={job.coords.y - 8.5} textAnchor="middle"
                        fontSize="3" fill={col} fontFamily="IBM Plex Mono, monospace">{job.client.substring(0, 16)}</text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* HUD corner brackets */}
            <path d="M2,2 L9,2 L9,2.6 L2.6,2.6 L2.6,9 L2,9 Z" fill="rgba(0,212,255,0.45)" />
            <path d="M98,2 L91,2 L91,2.6 L97.4,2.6 L97.4,9 L98,9 Z" fill="rgba(0,212,255,0.45)" />
            <path d="M2,128 L9,128 L9,127.4 L2.6,127.4 L2.6,121 L2,121 Z" fill="rgba(0,212,255,0.45)" />
            <path d="M98,128 L91,128 L91,127.4 L97.4,127.4 L97.4,121 L98,121 Z" fill="rgba(0,212,255,0.45)" />

            {/* Scale bar */}
            <line x1="5" y1="124" x2="22" y2="124" stroke="rgba(0,212,255,0.3)" strokeWidth="0.5" />
            <line x1="5" y1="122" x2="5" y2="126" stroke="rgba(0,212,255,0.3)" strokeWidth="0.5" />
            <line x1="22" y1="122" x2="22" y2="126" stroke="rgba(0,212,255,0.3)" strokeWidth="0.5" />
            <text x="13.5" y="121" textAnchor="middle" fontSize="2.5" fill="rgba(0,212,255,0.35)" fontFamily="IBM Plex Mono, monospace">50 km</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 z-20">
          {[
            { col: "#2ECC8F", label: "Em Campo" },
            { col: "#00D4FF", label: "Agendado" },
            { col: "#f87171", label: "Alerta" },
          ].map(({ col, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: col, boxShadow: `0 0 5px ${col}60` }} />
              <span className="text-[10px]" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.35)" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Coords readout */}
        <div className="absolute bottom-4 right-4 z-20">
          <div className="px-2 py-1 rounded" style={{ background: "rgba(9,18,35,0.85)", border: "1px solid rgba(0,212,255,0.12)" }}>
            <span className="text-[9px]" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>
              {selected ? `${selected.lat} · ${selected.lng}` : "38.7° N · 9.1° W"}
            </span>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex flex-col gap-4">
        {/* Selected job */}
        {selected ? (
          <div className="rounded-xl p-4" style={{ background: "rgba(17,34,64,0.85)", border: `1px solid ${statusColor(selected.status)}40` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{selected.jobRef}</span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: `${statusColor(selected.status)}15`,
                    border: `1px solid ${statusColor(selected.status)}35`,
                    color: statusColor(selected.status),
                    fontFamily: "'IBM Plex Mono', monospace",
                  }}>
                  {statusLabel(selected.status)}
                </span>
              </div>
              <button onClick={() => setSelectedJob(null)} className="text-white/25 hover:text-white/50 text-xs leading-none">✕</button>
            </div>
            <div className="text-sm font-bold text-white/90 mb-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{selected.client}</div>
            <div className="text-xs text-white/40 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>{selected.service}</div>
            <div className="space-y-2">
              {[
                { icon: MapPin, label: selected.location },
                { icon: Clock, label: `${selected.startTime} – ${selected.endTime}` },
                { icon: User, label: selected.tech },
                { icon: Navigation, label: `${selected.lat} · ${selected.lng}` },
              ].map(({ icon: Icon, label }, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Icon size={10} style={{ color: "rgba(0,212,255,0.45)", flexShrink: 0 }} />
                  <span className="text-[11px] text-white/40" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{label}</span>
                </div>
              ))}
            </div>
            {selected.status === "active" && (
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-[10px]" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                  <span style={{ color: "rgba(255,255,255,0.25)" }}>Progresso</span>
                  <span style={{ color: statusColor(selected.status) }}>{selected.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${selected.progress}%`, background: `linear-gradient(90deg, ${statusColor(selected.status)}, ${statusColor(selected.status)}70)` }} />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl p-4 text-center" style={{ background: "rgba(17,34,64,0.5)", border: "1px solid rgba(0,212,255,0.08)" }}>
            <MapPin size={20} className="mx-auto mb-2" style={{ color: "rgba(0,212,255,0.3)" }} />
            <p className="text-xs text-white/30" style={{ fontFamily: "'Outfit', sans-serif" }}>Clica num pin para ver detalhes do trabalho</p>
          </div>
        )}

        {/* Jobs list */}
        <div>
          <h2 className="text-[10px] font-semibold text-white/40 uppercase tracking-widest mb-3" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            Trabalhos — {jobs.length} registos
          </h2>
          <div className="space-y-2">
            {jobs.map(job => {
              const isSelected = selectedJob === job.id;
              const col = statusColor(job.status);
              return (
                <button key={job.id} onClick={() => setSelectedJob(isSelected ? null : job.id)}
                  className="w-full text-left rounded-xl p-3 transition-all"
                  style={{
                    background: isSelected ? `${col}0F` : "rgba(17,34,64,0.55)",
                    border: `1px solid ${isSelected ? `${col}35` : "rgba(0,212,255,0.07)"}`,
                  }}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: col, boxShadow: `0 0 6px ${col}60` }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold text-white/75 truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{job.client}</span>
                        <span className="text-[9px] flex-shrink-0" style={{ fontFamily: "'IBM Plex Mono', monospace", color: col }}>{statusLabel(job.status)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <MapPin size={8} style={{ color: "rgba(0,212,255,0.35)" }} />
                        <span className="text-[10px] text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{job.location}</span>
                        <span className="text-[10px] text-white/15" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>·</span>
                        <span className="text-[10px] text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{job.initials}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-[10px] font-semibold text-white/40 uppercase tracking-widest mb-3" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Equipa</h2>
          <div className="space-y-2">
            {techs.map(tech => (
              <div key={tech.name} className="flex items-center gap-2.5 px-3 py-2 rounded-lg"
                style={{ background: "rgba(17,34,64,0.5)", border: "1px solid rgba(0,212,255,0.07)" }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0"
                  style={{ background: `${tech.color}18`, border: `1px solid ${tech.color}30`, color: tech.color, fontFamily: "'IBM Plex Mono', monospace" }}>
                  {tech.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-white/70 truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{tech.name}</div>
                </div>
                <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0"
                  style={{
                    background: tech.status === "in-field" ? "rgba(46,204,143,0.12)" : tech.status === "alert" ? "rgba(248,113,113,0.12)" : tech.status === "standby" ? "rgba(0,212,255,0.1)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${tech.status === "in-field" ? "rgba(46,204,143,0.3)" : tech.status === "alert" ? "rgba(248,113,113,0.3)" : tech.status === "standby" ? "rgba(0,212,255,0.25)" : "rgba(255,255,255,0.08)"}`,
                    color: tech.status === "in-field" ? "#2ECC8F" : tech.status === "alert" ? "#f87171" : tech.status === "standby" ? "#00D4FF" : "rgba(255,255,255,0.3)",
                    fontFamily: "'IBM Plex Mono', monospace",
                  }}>
                  {tech.status === "in-field" ? "CAMPO" : tech.status === "alert" ? "ALERTA" : tech.status === "standby" ? "STANDBY" : "LIVRE"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const fieldJobs = [
  { id: "f1", jobRef: "#1047", client: "Estufa Moderna", service: "Sombreamento de Estufas", tech: "T. Barker", initials: "TB", color: "#2ECC8F", location: "Setúbal", coords: { x: 36, y: 73 }, lat: "38.52° N", lng: "8.89° W", startTime: "07:30", endTime: "12:00", status: "active", progress: 65 },
  { id: "f2", jobRef: "#1048", client: "Torre Vasco da Gama", service: "Limpeza de Janelas", tech: "S. Naidoo", initials: "SN", color: "#00D4FF", location: "Lisboa", coords: { x: 28, y: 64 }, lat: "38.72° N", lng: "9.14° W", startTime: "10:00", endTime: "17:00", status: "active", progress: 30 },
  { id: "f3", jobRef: "#1043", client: "Cooperativa Alentejo", service: "Semeadura com Drones", tech: "T. Barker", initials: "TB", color: "#2ECC8F", location: "Portalegre", coords: { x: 60, y: 52 }, lat: "39.30° N", lng: "7.43° W", startTime: "07:00", endTime: "14:00", status: "scheduled", progress: 0 },
  { id: "f4", jobRef: "#1044", client: "Parque Industrial Norte", service: "Inspeções Técnicas", tech: "M. Dlamini", initials: "MD", color: "#f87171", location: "Braga", coords: { x: 26, y: 20 }, lat: "41.55° N", lng: "8.43° W", startTime: "11:00", endTime: "16:00", status: "alert", progress: 0 },
  { id: "f5", jobRef: "#1045", client: "Quinta Verde", service: "Pulverização Agrícola", tech: "J. Petersen", initials: "JP", color: "#F5A623", location: "Santarém", coords: { x: 38, y: 48 }, lat: "39.24° N", lng: "8.69° W", startTime: "09:00", endTime: "13:00", status: "scheduled", progress: 0 },
];

const techSchedule = [
  { name: "T. Barker", initials: "TB", color: "#2ECC8F", jobs: 2, status: "in-field" },
  { name: "S. Naidoo", initials: "SN", color: "#00D4FF", jobs: 1, status: "in-field" },
  { name: "J. Petersen", initials: "JP", color: "#F5A623", jobs: 1, status: "standby" },
  { name: "L. Jacobs", initials: "LJ", color: "#a78bfa", jobs: 0, status: "available" },
  { name: "M. Dlamini", initials: "MD", color: "#f87171", jobs: 1, status: "alert" },
];

export default function FieldOperationsPage() {
  const [view, setView] = useState<"list" | "map">("list");

  return (
    <div className="animate-fade-in">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>OPERAÇÕES</div>
          <h1 className="text-2xl font-extrabold text-white/92" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Operações de Campo</h1>
          <p className="text-sm text-white/35 mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Trabalhos ativos e agendados para hoje</p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
          {(["list", "map"] as const).map(v => (
            <button key={v} onClick={() => setView(v)} className="px-4 py-1.5 rounded-md text-xs font-medium transition-all"
              style={{
                background: view === v ? "rgba(0,212,255,0.15)" : "transparent",
                border: view === v ? "1px solid rgba(0,212,255,0.25)" : "1px solid transparent",
                color: view === v ? "#00D4FF" : "rgba(255,255,255,0.4)",
                fontFamily: "'Outfit', sans-serif",
              }}>
              {v === "list" ? "Lista" : "Mapa"}
            </button>
          ))}
        </div>
      </div>

      {view === "map" ? (
        <MapView jobs={fieldJobs} techs={techSchedule} />
      ) : (
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main job list */}
        <div className="xl:col-span-2 space-y-3">
          <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            Trabalhos Hoje — {fieldJobs.length} registos
          </h2>
          {fieldJobs.map((job, i) => (
            <div
              key={job.id}
              className={`glass-card glass-card-hover rounded-xl p-4 cursor-pointer animate-slide-in-up stagger-${i + 1}`}
            >
              <div className="flex items-start gap-4">
                {/* Status indicator */}
                <div className="flex flex-col items-center gap-1 pt-1">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{
                      background: job.status === "active" ? "#2ECC8F" : job.status === "alert" ? "#f87171" : "#00D4FF",
                      boxShadow: `0 0 8px ${job.status === "active" ? "rgba(46,204,143,0.6)" : job.status === "alert" ? "rgba(248,113,113,0.6)" : "rgba(0,212,255,0.6)"}`,
                    }}
                  />
                  {i < fieldJobs.length - 1 && <div className="w-px h-8" style={{ background: "rgba(255,255,255,0.06)" }} />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <span className="text-[10px] font-bold text-white/30 mr-2" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{job.jobRef}</span>
                      <span className="text-sm font-semibold text-white/85" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{job.client}</span>
                    </div>
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        background: job.status === "active" ? "rgba(46,204,143,0.12)" : job.status === "alert" ? "rgba(248,113,113,0.12)" : "rgba(0,212,255,0.1)",
                        border: `1px solid ${job.status === "active" ? "rgba(46,204,143,0.3)" : job.status === "alert" ? "rgba(248,113,113,0.3)" : "rgba(0,212,255,0.25)"}`,
                        color: job.status === "active" ? "#2ECC8F" : job.status === "alert" ? "#f87171" : "#00D4FF",
                        fontFamily: "'IBM Plex Mono', monospace",
                      }}
                    >
                      {job.status === "active" ? "EM CAMPO" : job.status === "alert" ? "ALERTA" : "AGENDADO"}
                    </span>
                  </div>

                  <p className="text-xs text-white/40 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>{job.service}</p>

                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
                        style={{ background: `${job.color}20`, border: `1px solid ${job.color}35`, color: job.color, fontFamily: "'IBM Plex Mono', monospace" }}>
                        {job.initials}
                      </div>
                      <span className="text-[11px] text-white/35" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{job.tech}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={10} style={{ color: "rgba(0,212,255,0.4)" }} />
                      <span className="text-[11px] text-white/35" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={10} style={{ color: "rgba(0,212,255,0.4)" }} />
                      <span className="text-[11px] text-white/35" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{job.startTime} – {job.endTime}</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  {job.status === "active" && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px]" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                        <span style={{ color: "rgba(255,255,255,0.25)" }}>Progresso</span>
                        <span style={{ color: job.color }}>{job.progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                        <div className="h-full rounded-full" style={{ width: `${job.progress}%`, background: `linear-gradient(90deg, ${job.color}, ${job.color}80)` }} />
                      </div>
                    </div>
                  )}
                </div>

                <ChevronRight size={14} style={{ color: "rgba(0,212,255,0.3)", flexShrink: 0 }} />
              </div>
            </div>
          ))}
        </div>

        {/* Technician panel */}
        <div>
          <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
            Equipa Hoje
          </h2>
          <div className="space-y-3">
            {techSchedule.map((tech, i) => (
              <div key={tech.name} className={`rounded-xl p-4 animate-slide-in-up stagger-${i + 1}`}
                style={{ background: "rgba(17,34,64,0.7)", border: "1px solid rgba(0,212,255,0.09)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: `${tech.color}18`, border: `1px solid ${tech.color}30`, color: tech.color, fontFamily: "'IBM Plex Mono', monospace" }}>
                    {tech.initials}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white/80" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{tech.name}</div>
                    <div className="text-[10px] text-white/30" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{tech.jobs} trabalho{tech.jobs !== 1 ? "s" : ""} hoje</div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: tech.status === "in-field" ? "rgba(46,204,143,0.12)" : tech.status === "alert" ? "rgba(248,113,113,0.12)" : tech.status === "standby" ? "rgba(0,212,255,0.1)" : "rgba(255,255,255,0.05)",
                      border: `1px solid ${tech.status === "in-field" ? "rgba(46,204,143,0.3)" : tech.status === "alert" ? "rgba(248,113,113,0.3)" : tech.status === "standby" ? "rgba(0,212,255,0.25)" : "rgba(255,255,255,0.08)"}`,
                      color: tech.status === "in-field" ? "#2ECC8F" : tech.status === "alert" ? "#f87171" : tech.status === "standby" ? "#00D4FF" : "rgba(255,255,255,0.3)",
                      fontFamily: "'IBM Plex Mono', monospace",
                    }}>
                    {tech.status === "in-field" ? "CAMPO" : tech.status === "alert" ? "ALERTA" : tech.status === "standby" ? "STANDBY" : "LIVRE"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
