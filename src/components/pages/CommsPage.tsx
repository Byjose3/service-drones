"use client";

import { useState } from "react";
import { Send, Paperclip, Hash, ChevronRight, Plus } from "lucide-react";

const channels = [
  { id: "general", label: "Geral", unread: 0 },
  { id: "ops", label: "Operações", unread: 2 },
  { id: "field", label: "Campo", unread: 5 },
  { id: "finance", label: "Financeiro", unread: 0 },
];

const jobThreads = [
  { id: "j1047", label: "Estufa Moderna #1047", unread: 3 },
  { id: "j1048", label: "Torre VG #1048", unread: 1 },
  { id: "j1043", label: "Cooperativa Alentejo #1043", unread: 0 },
];

type Message = {
  id: string;
  user: string;
  initials: string;
  color: string;
  time: string;
  text: string;
  file?: string;
};

const messagesByChannel: Record<string, Message[]> = {
  general: [
    { id: "m1", user: "Omar Diaz", initials: "OD", color: "#00D4FF", time: "09:14", text: "Bom dia equipa! Lembrança: reunião de briefing às 17h hoje." },
    { id: "m2", user: "T. Barker", initials: "TB", color: "#2ECC8F", time: "09:22", text: "Confirmado! Estarei de volta do campo às 15h." },
    { id: "m3", user: "S. Naidoo", initials: "SN", color: "#00D4FF", time: "09:45", text: "Também confirmado. A inspeção em Lisboa corre bem." },
    { id: "m4", user: "Omar Diaz", initials: "OD", color: "#00D4FF", time: "10:02", text: "Perfeito. Alguém tem update sobre o job #1041?" },
    { id: "m5", user: "J. Petersen", initials: "JP", color: "#F5A623", time: "10:15", text: "Ficou concluído esta manhã. A enviar relatório ainda hoje.", file: "relatorio_1041.pdf" },
  ],
  ops: [
    { id: "m1", user: "M. Dlamini", initials: "MD", color: "#f87171", time: "08:30", text: "Atenção: drone Mavic #3 com problema na bateria. Em manutenção." },
    { id: "m2", user: "Omar Diaz", initials: "OD", color: "#00D4FF", time: "08:45", text: "Recebido. Usa o M300 para o job de Braga." },
    { id: "m3", user: "M. Dlamini", initials: "MD", color: "#f87171", time: "08:50", text: "OK, confirmado. Partindo em 30 minutos." },
  ],
  field: [
    { id: "m1", user: "T. Barker", initials: "TB", color: "#2ECC8F", time: "07:35", text: "Em campo na Estufa Moderna. Condições perfeitas, vento calmo." },
    { id: "m2", user: "S. Naidoo", initials: "SN", color: "#00D4FF", time: "10:05", text: "A iniciar limpeza Torre Vasco da Gama. Andaime montado." },
    { id: "m3", user: "T. Barker", initials: "TB", color: "#2ECC8F", time: "10:30", text: "65% concluído. Fotos a carregar.", file: "fotos_estufa_65.zip" },
    { id: "m4", user: "Omar Diaz", initials: "OD", color: "#00D4FF", time: "10:35", text: "Excelente progresso Barker! 👍" },
    { id: "m5", user: "L. Jacobs", initials: "LJ", color: "#a78bfa", time: "11:00", text: "Alerta: vento a aumentar em Lisboa. S. Naidoo fica atento." },
  ],
  finance: [
    { id: "m1", user: "Omar Diaz", initials: "OD", color: "#00D4FF", time: "09:00", text: "INV-210 da Solarprime continua vencida. Vou ligar hoje." },
    { id: "m2", user: "Omar Diaz", initials: "OD", color: "#00D4FF", time: "09:30", text: "Fatura INV-208 (Herdade do Sol) pronta para envio." },
  ],
};

export default function CommsPage() {
  const [activeChannel, setActiveChannel] = useState("general");
  const [message, setMessage] = useState("");
  const messages = messagesByChannel[activeChannel] || [];
  const allUnread = [...channels, ...jobThreads].reduce((sum, c) => sum + (c.unread || 0), 0);

  return (
    <div className="animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.4)" }}>EQUIPA</div>
          <h1 className="text-2xl font-extrabold text-white/92" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Comunicações</h1>
          <p className="text-sm text-white/35 mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>{allUnread} mensagens por ler</p>
        </div>
      </div>

      <div className="flex gap-4 h-[600px]">
        {/* Channel list */}
        <div className="w-56 flex-shrink-0 flex flex-col rounded-xl overflow-hidden"
          style={{ background: "rgba(13,27,42,0.8)", border: "1px solid rgba(0,212,255,0.09)" }}>
          <div className="px-3 py-3" style={{ borderBottom: "1px solid rgba(0,212,255,0.07)" }}>
            <div className="text-[10px] font-semibold text-cyan-400/40 mb-2 tracking-wider" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>CANAIS</div>
            {channels.map(ch => (
              <button key={ch.id} onClick={() => setActiveChannel(ch.id)}
                className="w-full flex items-center justify-between px-2 py-2 rounded-lg mb-0.5 transition-all"
                style={{
                  background: activeChannel === ch.id ? "rgba(0,212,255,0.1)" : "transparent",
                  border: activeChannel === ch.id ? "1px solid rgba(0,212,255,0.2)" : "1px solid transparent",
                }}>
                <div className="flex items-center gap-2">
                  <Hash size={13} style={{ color: activeChannel === ch.id ? "#00D4FF" : "rgba(255,255,255,0.3)" }} />
                  <span className="text-sm" style={{ fontFamily: "'Outfit', sans-serif", color: activeChannel === ch.id ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.45)" }}>{ch.label}</span>
                </div>
                {ch.unread > 0 && (
                  <span className="text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center" style={{ background: "#F5A623", color: "#0D1B2A", fontFamily: "'IBM Plex Mono', monospace" }}>{ch.unread}</span>
                )}
              </button>
            ))}
          </div>

          <div className="px-3 py-3 flex-1">
            <div className="text-[10px] font-semibold text-cyan-400/40 mb-2 tracking-wider" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>TRABALHOS</div>
            {jobThreads.map(t => (
              <button key={t.id} onClick={() => setActiveChannel(t.id)}
                className="w-full flex items-center justify-between px-2 py-2 rounded-lg mb-0.5 transition-all"
                style={{
                  background: activeChannel === t.id ? "rgba(0,212,255,0.1)" : "transparent",
                  border: activeChannel === t.id ? "1px solid rgba(0,212,255,0.2)" : "1px solid transparent",
                }}>
                <span className="text-xs text-left truncate" style={{ fontFamily: "'Outfit', sans-serif", color: activeChannel === t.id ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)" }}>{t.label}</span>
                {t.unread > 0 && (
                  <span className="text-[9px] font-bold w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center ml-1" style={{ background: "#00D4FF", color: "#0D1B2A", fontFamily: "'IBM Plex Mono', monospace" }}>{t.unread}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col rounded-xl overflow-hidden"
          style={{ background: "rgba(17,34,64,0.6)", border: "1px solid rgba(0,212,255,0.09)" }}>
          {/* Header */}
          <div className="flex items-center gap-2 px-5 py-3.5" style={{ borderBottom: "1px solid rgba(0,212,255,0.07)" }}>
            <Hash size={15} style={{ color: "#00D4FF" }} />
            <span className="text-sm font-semibold text-white/85" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {channels.find(c => c.id === activeChannel)?.label || jobThreads.find(t => t.id === activeChannel)?.label || activeChannel}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                  style={{ background: `${msg.color}18`, border: `1px solid ${msg.color}30`, color: msg.color, fontFamily: "'IBM Plex Mono', monospace" }}>
                  {msg.initials}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-sm font-semibold text-white/80" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{msg.user}</span>
                    <span className="text-[10px] text-white/25" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{msg.time}</span>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>{msg.text}</p>
                  {msg.file && (
                    <div className="flex items-center gap-2 mt-2 px-3 py-2 rounded-lg w-fit cursor-pointer hover:bg-white/6 transition-colors"
                      style={{ background: "rgba(0,212,255,0.07)", border: "1px solid rgba(0,212,255,0.15)" }}>
                      <Paperclip size={12} style={{ color: "#00D4FF" }} />
                      <span className="text-xs" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#00D4FF" }}>{msg.file}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4" style={{ borderTop: "1px solid rgba(0,212,255,0.07)" }}>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
              style={{ background: "rgba(13,27,42,0.7)", border: "1px solid rgba(0,212,255,0.12)" }}>
              <input
                type="text"
                placeholder="Escreva uma mensagem..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                onKeyDown={e => e.key === "Enter" && setMessage("")}
                className="flex-1 bg-transparent text-sm text-white/80 placeholder-white/25 focus:outline-none"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              />
              <button className="p-1.5 rounded-lg transition-colors hover:bg-white/8" style={{ color: "rgba(255,255,255,0.3)" }}>
                <Paperclip size={15} />
              </button>
              <button
                onClick={() => setMessage("")}
                className="p-2 rounded-lg transition-all"
                style={{ background: "rgba(0,212,255,0.15)", border: "1px solid rgba(0,212,255,0.25)", color: "#00D4FF" }}>
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
