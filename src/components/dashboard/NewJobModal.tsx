"use client";

import { useState } from "react";
import { X, ChevronRight, Check, User, MapPin, Calendar, Wrench, FileText } from "lucide-react";

interface NewJobModalProps {
  open: boolean;
  onClose: () => void;
}

const steps = ["Cliente", "Serviço", "Local & Data", "Equipa", "Resumo"];

const clients = [
  "Quinta Verde",
  "Herdade do Sol",
  "Solarprime Lda",
  "Edifício Marquês",
  "Cooperativa Alentejo",
  "Parque Industrial Norte",
  "Estufa Moderna",
  "Parque Solar Alqueva",
  "Torre Vasco da Gama",
  "Quinta dos Ventos",
];

const serviceCategories = [
  {
    id: "agricultura",
    label: "Agricultura",
    color: "#2ECC8F",
    services: [
      { id: "pulverizacao", label: "Pulverização Agrícola", desc: "Aplicação de pesticidas e fungicidas por drone" },
      { id: "mapeamento", label: "Mapeamento Agrícola", desc: "Mapeamento NDVI e análise de culturas" },
      { id: "fertilizantes", label: "Aplicação de Fertilizantes", desc: "Distribuição precisa de fertilizantes" },
      { id: "semeadura", label: "Semeadura com Drones", desc: "Sementeira de precisão por drone" },
      { id: "vigilancia", label: "Vigilância por Drones", desc: "Monitorização e segurança de propriedades" },
    ],
  },
  {
    id: "limpeza",
    label: "Limpeza",
    color: "#a78bfa",
    services: [
      { id: "paineis", label: "Limpeza de Painéis Solares", desc: "Limpeza especializada de painéis fotovoltaicos" },
      { id: "fachadas", label: "Limpeza de Fachadas", desc: "Limpeza de edifícios e superfícies exteriores" },
      { id: "janelas", label: "Limpeza de Janelas", desc: "Limpeza de envidraçados em altura" },
      { id: "estufas", label: "Sombreamento de Estufas", desc: "Aplicação de sombreamento em estufas" },
    ],
  },
  {
    id: "inspecao",
    label: "Inspeção",
    color: "#00D4FF",
    services: [
      { id: "tecnicas", label: "Inspeções Técnicas", desc: "Inspeção de infraestruturas, torres e instalações industriais" },
    ],
  },
];

const technicians = [
  { id: "tb", name: "T. Barker", role: "Técnico Sénior", initials: "TB", available: true },
  { id: "sn", name: "S. Naidoo", role: "Técnico de Campo", initials: "SN", available: true },
  { id: "jp", name: "J. Petersen", role: "Técnico de Campo", initials: "JP", available: false },
  { id: "lj", name: "L. Jacobs", role: "Especialista Limpeza", initials: "LJ", available: true },
  { id: "md", name: "M. Dlamini", role: "Técnico Inspeção", initials: "MD", available: true },
];

export default function NewJobModal({ open, onClose }: NewJobModalProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    client: "",
    newClient: false,
    serviceType: "",
    location: "",
    date: "",
    time: "",
    technicians: [] as string[],
    notes: "",
  });

  if (!open) return null;

  const canProceed = () => {
    switch (step) {
      case 0: return formData.client !== "";
      case 1: return formData.serviceType !== "";
      case 2: return formData.location !== "" && formData.date !== "";
      case 3: return formData.technicians.length > 0;
      default: return true;
    }
  };

  const handleNext = () => {
    if (step < steps.length - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(8px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden animate-slide-in-up"
        style={{
          background: "rgba(13, 27, 50, 0.98)",
          border: "1px solid rgba(0, 212, 255, 0.2)",
          boxShadow: "0 40px 80px rgba(0,0,0,0.7), 0 0 40px rgba(0, 212, 255, 0.06)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.1)" }}
        >
          <div>
            <h2
              className="text-base font-bold"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.9)" }}
            >
              Create New Job
            </h2>
            <p
              className="text-xs mt-0.5"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0, 212, 255, 0.5)" }}
            >
              STEP {step + 1} OF {steps.length} · {steps[step].toUpperCase()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors hover:bg-white/8 text-gray-400 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Step indicators */}
        <div className="flex items-center px-6 py-3 gap-2" style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.06)" }}>
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-1 flex-1">
              <div
                className="flex items-center justify-center rounded-full text-[10px] font-bold flex-shrink-0"
                style={{
                  width: "20px",
                  height: "20px",
                  background: i < step ? "#2ECC8F" : i === step ? "rgba(0, 212, 255, 0.2)" : "rgba(255,255,255,0.05)",
                  border: i === step ? "1px solid rgba(0, 212, 255, 0.5)" : i < step ? "none" : "1px solid rgba(255,255,255,0.1)",
                  color: i < step ? "#0D1B2A" : i === step ? "#00D4FF" : "rgba(255,255,255,0.3)",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                {i < step ? <Check size={10} /> : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div
                  className="h-px flex-1"
                  style={{ background: i < step ? "rgba(46, 204, 143, 0.4)" : "rgba(255,255,255,0.06)" }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="px-6 py-5 min-h-[280px]">
          {/* Step 0: Client */}
          {step === 0 && (
            <div className="space-y-3">
              <p className="text-sm text-white/50 mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Selecione um cliente existente ou crie um novo
              </p>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {clients.map((c) => (
                  <button
                    key={c}
                    onClick={() => setFormData({ ...formData, client: c, newClient: false })}
                    className="text-left px-3 py-2.5 rounded-lg transition-all text-sm"
                    style={{
                      background: formData.client === c ? "rgba(0, 212, 255, 0.12)" : "rgba(255,255,255,0.04)",
                      border: formData.client === c ? "1px solid rgba(0, 212, 255, 0.35)" : "1px solid rgba(255,255,255,0.07)",
                      color: formData.client === c ? "#00D4FF" : "rgba(255,255,255,0.55)",
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setFormData({ ...formData, client: "Novo Cliente", newClient: true })}
                className="w-full py-2.5 rounded-lg text-sm transition-all flex items-center justify-center gap-2"
                style={{
                  background: formData.newClient ? "rgba(46, 204, 143, 0.1)" : "transparent",
                  border: formData.newClient ? "1px solid rgba(46, 204, 143, 0.3)" : "1px dashed rgba(255,255,255,0.12)",
                  color: formData.newClient ? "#2ECC8F" : "rgba(255,255,255,0.3)",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                <User size={14} />
                Criar Novo Cliente
              </button>
            </div>
          )}

          {/* Step 1: Service */}
          {step === 1 && (
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              <p className="text-sm text-white/50" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Escolha o tipo de serviço para este trabalho
              </p>
              {serviceCategories.map((cat) => (
                <div key={cat.id}>
                  <div
                    className="text-[10px] font-semibold mb-2 flex items-center gap-2"
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: cat.color, letterSpacing: "0.1em" }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: cat.color }} />
                    {cat.label.toUpperCase()}
                  </div>
                  <div className="space-y-1.5">
                    {cat.services.map((svc) => (
                      <button
                        key={svc.id}
                        onClick={() => setFormData({ ...formData, serviceType: svc.id })}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left"
                        style={{
                          background: formData.serviceType === svc.id ? `${cat.color}12` : "rgba(255,255,255,0.03)",
                          border: formData.serviceType === svc.id ? `1px solid ${cat.color}40` : "1px solid rgba(255,255,255,0.06)",
                        }}
                      >
                        <div className="flex-1">
                          <div
                            className="text-sm font-medium"
                            style={{ fontFamily: "'Space Grotesk', sans-serif", color: formData.serviceType === svc.id ? cat.color : "rgba(255,255,255,0.7)" }}
                          >
                            {svc.label}
                          </div>
                          <div
                            className="text-[10px] mt-0.5"
                            style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.28)" }}
                          >
                            {svc.desc}
                          </div>
                        </div>
                        {formData.serviceType === svc.id && <Check size={13} style={{ color: cat.color, flexShrink: 0 }} />}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 2: Location & Date */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-white/40 mb-2 block" style={{ fontFamily: "'Outfit', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Local
                </label>
                <div className="relative">
                  <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/40" />
                  <input
                    type="text"
                    placeholder="Morada ou coordenadas do local"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full pl-9 pr-4 py-3 rounded-lg text-sm dark-input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/40 mb-2 block" style={{ fontFamily: "'Outfit', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Data
                  </label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/40" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full pl-9 pr-4 py-3 rounded-lg text-sm dark-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/40 mb-2 block" style={{ fontFamily: "'Outfit', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Hora
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-sm dark-input"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/40 mb-2 block" style={{ fontFamily: "'Outfit', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Notas
                </label>
                <textarea
                  rows={3}
                  placeholder="Notas do trabalho, requisitos especiais..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg text-sm dark-input resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 3: Team */}
          {step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-white/50 mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Atribua técnico(s) a este trabalho
              </p>
              {technicians.map((tech) => {
                const isSelected = formData.technicians.includes(tech.id);
                return (
                  <button
                    key={tech.id}
                    onClick={() => {
                      if (!tech.available) return;
                      setFormData({
                        ...formData,
                        technicians: isSelected
                          ? formData.technicians.filter((t) => t !== tech.id)
                          : [...formData.technicians, tech.id],
                      });
                    }}
                    disabled={!tech.available}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left"
                    style={{
                      background: isSelected ? "rgba(0, 212, 255, 0.1)" : tech.available ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.01)",
                      border: isSelected ? "1px solid rgba(0, 212, 255, 0.3)" : "1px solid rgba(255,255,255,0.07)",
                      opacity: tech.available ? 1 : 0.4,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: "rgba(0, 212, 255, 0.1)",
                        border: "1px solid rgba(0, 212, 255, 0.2)",
                        color: "#00D4FF",
                        fontFamily: "'IBM Plex Mono', monospace",
                      }}
                    >
                      {tech.initials}
                    </div>
                    <div className="flex-1">
                      <div
                        className="text-sm font-semibold"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.8)" }}
                      >
                        {tech.name}
                      </div>
                      <div
                        className="text-[11px]"
                        style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.3)" }}
                      >
                        {tech.role} · {tech.available ? "Disponível" : "Indisponível"}
                      </div>
                    </div>
                    {isSelected && <Check size={14} style={{ color: "#00D4FF" }} />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-3">
              <p className="text-sm text-white/50 mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Reveja e confirme os detalhes do trabalho
              </p>
              {[
                { label: "Cliente", value: formData.client, icon: User },
                { label: "Serviço", value: formData.serviceType ? serviceCategories.flatMap(c => c.services).find(s => s.id === formData.serviceType)?.label || "" : "", icon: Wrench },
                { label: "Local", value: formData.location, icon: MapPin },
                { label: "Data & Hora", value: `${formData.date} ${formData.time}`, icon: Calendar },
                { label: "Equipa", value: formData.technicians.map(id => technicians.find(t => t.id === id)?.name).join(", "), icon: User },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(0, 212, 255, 0.07)" }}
                >
                  <Icon size={14} style={{ color: "rgba(0, 212, 255, 0.45)" }} className="flex-shrink-0" />
                  <div>
                    <div
                      className="text-[10px] text-white/30 mb-0.5 uppercase tracking-wider"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {label}
                    </div>
                    <div
                      className="text-sm text-white/75"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {value || "—"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderTop: "1px solid rgba(0, 212, 255, 0.1)" }}
        >
          <button
            onClick={step === 0 ? onClose : handleBack}
            className="px-4 py-2 rounded-lg text-sm transition-colors hover:bg-white/5"
            style={{ border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.45)", fontFamily: "'Outfit', sans-serif" }}
          >
            {step === 0 ? "Cancel" : "← Back"}
          </button>

          <button
            onClick={step === steps.length - 1 ? onClose : handleNext}
            disabled={!canProceed()}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: canProceed() ? "linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)" : "rgba(255,255,255,0.06)",
              color: canProceed() ? "#0D1B2A" : "rgba(255,255,255,0.2)",
              fontFamily: "'Outfit', sans-serif",
              boxShadow: canProceed() ? "0 4px 14px rgba(0, 212, 255, 0.25)" : "none",
              cursor: canProceed() ? "pointer" : "not-allowed",
            }}
          >
            {step === steps.length - 1 ? (
              <>
                <Check size={14} />
                Criar Trabalho
              </>
            ) : (
              <>
                {steps[step + 1]}
                <ChevronRight size={14} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
