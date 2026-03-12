"use client";

import { useState } from "react";
import {
  Bell,
  Search,
  Plus,
  ChevronDown,
  Menu,
  Wifi,
} from "lucide-react";

interface TopNavProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
}

const notifications = [
  { id: 1, text: "Trabalho #1047 movido para Em Campo", time: "há 2m", type: "info" },
  { id: 2, text: "Fatura #FAT-209 está em atraso", time: "há 1h", type: "warning" },
  { id: 3, text: "Técnico T. Barker submeteu relatório de campo", time: "há 3h", type: "success" },
  { id: 4, text: "Novo trabalho agendado: Levantamento Herdade do Sol", time: "há 5h", type: "info" },
];

export default function TopNav({ onToggleSidebar, sidebarCollapsed }: TopNavProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14"
      style={{
        background: "rgba(13, 27, 42, 0.92)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(0, 212, 255, 0.1)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
      }}
    >
      {/* Left: Logo + hamburger */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg transition-colors hover:bg-white/5 text-gray-400 hover:text-white"
          aria-label="Toggle sidebar"
        >
          <Menu size={18} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center animate-pulse-cyan"
            style={{
              background: "linear-gradient(135deg, rgba(0,212,255,0.3) 0%, rgba(0,212,255,0.1) 100%)",
              border: "1px solid rgba(0, 212, 255, 0.4)",
            }}
          >
            {/* Drone icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-cyan-400">
              <circle cx="12" cy="12" r="3" fill="currentColor" />
              <path d="M12 9V5M12 15v4M9 12H5M15 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="19" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="5" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="19" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="hidden sm:block">
            <span
              className="text-sm font-bold tracking-wider"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#00D4FF" }}
            >
              SERVICE DRONES
            </span>
            <div
              className="flex items-center gap-1 -mt-0.5"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <span className="text-[9px] text-gray-500 tracking-widest uppercase">OPS CONTROL</span>
              <span className="w-1.5 h-1.5 rounded-full status-active live-dot" />
            </div>
          </div>
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div
          className="relative flex items-center rounded-lg px-3 py-2 transition-all"
          style={{
            background: searchFocused ? "rgba(17, 34, 64, 0.9)" : "rgba(17, 34, 64, 0.6)",
            border: `1px solid ${searchFocused ? "rgba(0,212,255,0.4)" : "rgba(0,212,255,0.1)"}`,
            boxShadow: searchFocused ? "0 0 0 2px rgba(0,212,255,0.08)" : "none",
          }}
        >
          <Search size={14} className="text-gray-500 mr-2.5 flex-shrink-0" />
          <input
            type="text"
            placeholder="Pesquisar trabalhos, clientes, relatórios..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="flex-1 bg-transparent text-sm text-white/80 placeholder-gray-600 focus:outline-none"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          />
          <kbd
            className="hidden lg:flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] text-gray-600"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Live indicator */}
        <div
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: "rgba(0, 212, 255, 0.06)", border: "1px solid rgba(0, 212, 255, 0.12)" }}
        >
          <Wifi size={11} className="text-cyan-400" />
          <span
            className="text-[11px] text-cyan-400 font-medium"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            LIVE
          </span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className="relative p-2 rounded-lg transition-colors hover:bg-white/5 text-gray-400 hover:text-white"
          >
            <Bell size={17} />
            <span
              className="absolute top-1 right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center text-black notif-badge"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              4
            </span>
          </button>

          {notifOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-80 rounded-xl overflow-hidden animate-fade-in"
              style={{
                background: "rgba(13, 27, 50, 0.98)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(0, 212, 255, 0.15)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
              }}
            >
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.08)" }}
              >
                <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Notificações
                </span>
                <span className="text-xs text-cyan-400 cursor-pointer hover:underline">Marcar todas como lidas</span>
              </div>
              <div className="divide-y divide-white/5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-white/4 cursor-pointer transition-colors"
                  >
                    <div
                      className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                        n.type === "warning" ? "status-pending" : n.type === "success" ? "status-active" : "status-info"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-200 leading-tight">{n.text}</p>
                      <p
                        className="text-xs text-gray-500 mt-0.5"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        {n.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="px-4 py-2.5 text-center"
                style={{ borderTop: "1px solid rgba(0, 212, 255, 0.08)" }}
              >
                <span className="text-xs text-cyan-400 cursor-pointer hover:underline">Ver todas as notificações</span>
              </div>
            </div>
          )}
        </div>

        {/* + New Job Button */}
        <button
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:shadow-lg"
          style={{
            background: "linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)",
            color: "#0D1B2A",
            boxShadow: "0 4px 14px rgba(0, 212, 255, 0.25)",
            fontFamily: "'Outfit', sans-serif",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(0, 212, 255, 0.4)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px rgba(0, 212, 255, 0.25)";
          }}
        >
          <Plus size={14} />
          <span className="hidden sm:inline">Novo Trabalho</span>
        </button>

        {/* User Avatar */}
        <div className="relative">
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className="flex items-center gap-2 p-1 rounded-lg transition-colors hover:bg-white/5"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{
                background: "linear-gradient(135deg, #1A3257 0%, #112240 100%)",
                border: "1px solid rgba(0, 212, 255, 0.25)",
                color: "#00D4FF",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              RC
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-medium text-white/90" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Rui Carvalho
              </div>
              <div
                className="text-[10px] rounded px-1 py-0 inline-block"
                style={{
                  background: "rgba(0, 212, 255, 0.12)",
                  color: "#00D4FF",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                DIR. OPERAÇÕES
              </div>
            </div>
            <ChevronDown size={12} className="text-gray-500 hidden sm:block" />
          </button>

          {profileOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-52 rounded-xl overflow-hidden animate-fade-in"
              style={{
                background: "rgba(13, 27, 50, 0.98)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(0, 212, 255, 0.15)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
              }}
            >
              <div className="p-3" style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.08)" }}>
                <div className="text-sm font-semibold text-white">Rui Carvalho</div>
                <div className="text-xs text-gray-400 mt-0.5">rui@servicedrones.pt</div>
              </div>
              {["Definições de Perfil", "Gestão de Equipa", "Faturação", "Ajuda & Suporte"].map((item) => (
                <button
                  key={item}
                  className="w-full text-left px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item}
                </button>
              ))}
              <div style={{ borderTop: "1px solid rgba(0, 212, 255, 0.08)" }}>
                <button className="w-full text-left px-3 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 transition-colors" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Terminar Sessão
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
