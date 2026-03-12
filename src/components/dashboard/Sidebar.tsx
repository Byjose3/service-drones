"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  MapPin,
  FileText,
  Receipt,
  CreditCard,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  Settings,
  HelpCircle,
  Sprout,
  Droplets,
  Map,
  FlaskConical,
  Scan,
  Eye,
  Sun,
  Zap,
  Building2,
  AppWindow,
  ClipboardCheck,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  activeItem: string;
  onItemClick: (item: string) => void;
}

// Serviços agrupados por categoria
const serviceGroups = [
  {
    id: "agricultura",
    label: "Agricultura",
    color: "#2ECC8F",
    icon: Sprout,
    items: [
      { id: "svc-pulverizacao", label: "Pulverização Agrícola", icon: Droplets },
      { id: "svc-mapeamento", label: "Mapeamento Agrícola", icon: Map },
      { id: "svc-fertilizantes", label: "Aplicação de Fertilizantes", icon: FlaskConical },
      { id: "svc-semeadura", label: "Semeadura com Drones", icon: Scan },
      { id: "svc-vigilancia", label: "Vigilância por Drones", icon: Eye },
    ],
  },
  {
    id: "limpeza",
    label: "Limpeza",
    color: "#00D4FF",
    icon: Zap,
    items: [
      { id: "svc-sombreamento", label: "Sombreamento de Estufas", icon: Sun },
      { id: "svc-paineis", label: "Limpeza de Painéis Solares", icon: Zap },
      { id: "svc-fachadas", label: "Limpeza de Fachadas", icon: Building2 },
      { id: "svc-janelas", label: "Limpeza de Janelas", icon: AppWindow },
    ],
  },
  {
    id: "inspecao",
    label: "Inspeção",
    color: "#a78bfa",
    icon: ClipboardCheck,
    items: [
      { id: "svc-inspecoes", label: "Inspeções Técnicas", icon: ClipboardCheck },
    ],
  },
];

const navSections = [
  {
    label: "PRINCIPAL",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, badge: null },
      { id: "clients", label: "Clientes", icon: Users, badge: "24" },
      { id: "jobs", label: "Trabalhos", icon: Briefcase, badge: "7" },
    ],
  },
  {
    label: "OPERAÇÕES",
    items: [
      { id: "field", label: "Operações de Campo", icon: MapPin, badge: "3" },
      { id: "reports", label: "Relatórios & Docs", icon: FileText, badge: null },
    ],
  },
  {
    label: "FINANÇAS",
    items: [
      { id: "invoicing", label: "Faturação", icon: Receipt, badge: "5" },
      { id: "expenses", label: "Despesas", icon: CreditCard, badge: null },
    ],
  },
  {
    label: "EQUIPA",
    items: [
      { id: "comms", label: "Equipa & Comms", icon: MessageSquare, badge: "2" },
    ],
  },
];

const bottomItems = [
  { id: "settings", label: "Definições", icon: Settings },
  { id: "help", label: "Ajuda & Suporte", icon: HelpCircle },
];

export default function Sidebar({ collapsed, activeItem, onItemClick }: SidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  // Track which service groups are expanded
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    agricultura: true,
    limpeza: false,
    inspecao: false,
  });

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  // Check if any service in a group is active
  const isGroupActive = (groupId: string) => {
    const group = serviceGroups.find((g) => g.id === groupId);
    return group?.items.some((item) => item.id === activeItem) ?? false;
  };

  return (
    <aside
      className="fixed left-0 top-14 bottom-0 z-40 flex flex-col sidebar-transition overflow-hidden"
      style={{
        width: collapsed ? "60px" : "220px",
        background: "rgba(10, 22, 40, 0.97)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(0, 212, 255, 0.08)",
      }}
    >
      {/* Nav */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-2">
        {/* Regular nav sections */}
        {navSections.map((section) => (
          <div key={section.label} className="mb-5">
            {!collapsed && (
              <div
                className="px-3 mb-2"
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.12em",
                  color: "rgba(0, 212, 255, 0.4)",
                }}
              >
                {section.label}
              </div>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;
              const isHovered = hoveredItem === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onItemClick(item.id)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  title={collapsed ? item.label : undefined}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 transition-all text-left relative group"
                  style={{
                    background: isActive
                      ? "rgba(0, 212, 255, 0.1)"
                      : isHovered
                      ? "rgba(255, 255, 255, 0.04)"
                      : "transparent",
                    border: isActive
                      ? "1px solid rgba(0, 212, 255, 0.2)"
                      : "1px solid transparent",
                    boxShadow: isActive ? "0 0 12px rgba(0, 212, 255, 0.06)" : "none",
                  }}
                >
                  {isActive && (
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                      style={{ background: "#00D4FF", boxShadow: "0 0 8px rgba(0, 212, 255, 0.8)" }}
                    />
                  )}

                  <Icon
                    size={17}
                    className="flex-shrink-0 transition-colors"
                    style={{ color: isActive ? "#00D4FF" : isHovered ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)" }}
                  />

                  {!collapsed && (
                    <>
                      <span
                        className="flex-1 text-sm transition-colors"
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          fontWeight: isActive ? 500 : 400,
                          color: isActive ? "rgba(255,255,255,0.95)" : isHovered ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.5)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        {item.label}
                      </span>

                      {item.badge && (
                        <span
                          className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                          style={{
                            fontFamily: "'IBM Plex Mono', monospace",
                            background: isActive ? "rgba(0, 212, 255, 0.2)" : "rgba(255, 255, 255, 0.07)",
                            color: isActive ? "#00D4FF" : "rgba(255,255,255,0.4)",
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}

                  {collapsed && item.badge && (
                    <span
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
                      style={{
                        background: "#F5A623",
                        color: "#0D1B2A",
                        fontFamily: "'IBM Plex Mono', monospace",
                      }}
                    >
                      {item.badge}
                    </span>
                  )}

                  {!collapsed && isActive && (
                    <ChevronRight size={12} className="text-cyan-400 opacity-60" />
                  )}
                </button>
              );
            })}
          </div>
        ))}

        {/* SERVIÇOS section with grouped sub-menus */}
        <div className="mb-5">
          {!collapsed && (
            <div
              className="px-3 mb-2"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.12em",
                color: "rgba(0, 212, 255, 0.4)",
              }}
            >
              SERVIÇOS
            </div>
          )}

          {serviceGroups.map((group) => {
            const GroupIcon = group.icon;
            const isExpanded = expandedGroups[group.id];
            const groupHasActive = isGroupActive(group.id);

            return (
              <div key={group.id}>
                {/* Group header / toggle */}
                <button
                  onClick={() => {
                    if (!collapsed) {
                      toggleGroup(group.id);
                    } else {
                      // When collapsed, clicking shows first item
                      onItemClick(group.items[0].id);
                    }
                  }}
                  onMouseEnter={() => setHoveredItem(`group-${group.id}`)}
                  onMouseLeave={() => setHoveredItem(null)}
                  title={collapsed ? group.label : undefined}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-0.5 transition-all text-left relative"
                  style={{
                    background: groupHasActive
                      ? `rgba(${group.color === "#2ECC8F" ? "46,204,143" : group.color === "#00D4FF" ? "0,212,255" : "167,139,250"},0.08)`
                      : hoveredItem === `group-${group.id}`
                      ? "rgba(255,255,255,0.04)"
                      : "transparent",
                    border: groupHasActive
                      ? `1px solid ${group.color}22`
                      : "1px solid transparent",
                  }}
                >
                  {groupHasActive && (
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r-full"
                      style={{ background: group.color, boxShadow: `0 0 6px ${group.color}99` }}
                    />
                  )}

                  <GroupIcon
                    size={16}
                    className="flex-shrink-0"
                    style={{
                      color: groupHasActive
                        ? group.color
                        : hoveredItem === `group-${group.id}`
                        ? "rgba(255,255,255,0.65)"
                        : "rgba(255,255,255,0.35)",
                    }}
                  />

                  {!collapsed && (
                    <>
                      <span
                        className="flex-1 text-sm"
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          fontWeight: groupHasActive ? 500 : 400,
                          color: groupHasActive
                            ? "rgba(255,255,255,0.9)"
                            : hoveredItem === `group-${group.id}`
                            ? "rgba(255,255,255,0.7)"
                            : "rgba(255,255,255,0.45)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        {group.label}
                      </span>
                      <ChevronDown
                        size={12}
                        className="flex-shrink-0 transition-transform duration-200"
                        style={{
                          color: "rgba(255,255,255,0.25)",
                          transform: isExpanded ? "rotate(0deg)" : "rotate(-90deg)",
                        }}
                      />
                    </>
                  )}
                </button>

                {/* Sub-items — only visible when expanded and not collapsed sidebar */}
                {!collapsed && isExpanded && (
                  <div className="ml-2 mb-1">
                    {/* Vertical line */}
                    <div className="relative">
                      <div
                        className="absolute left-3.5 top-0 bottom-0 w-px"
                        style={{ background: `${group.color}20` }}
                      />
                      {group.items.map((item) => {
                        const ItemIcon = item.icon;
                        const isActive = activeItem === item.id;
                        const isHovered = hoveredItem === item.id;

                        return (
                          <button
                            key={item.id}
                            onClick={() => onItemClick(item.id)}
                            onMouseEnter={() => setHoveredItem(item.id)}
                            onMouseLeave={() => setHoveredItem(null)}
                            className="w-full flex items-center gap-2.5 pl-8 pr-3 py-2 rounded-lg mb-0.5 transition-all text-left relative"
                            style={{
                              background: isActive
                                ? `rgba(${group.color === "#2ECC8F" ? "46,204,143" : group.color === "#00D4FF" ? "0,212,255" : "167,139,250"},0.1)`
                                : isHovered
                                ? "rgba(255,255,255,0.03)"
                                : "transparent",
                              border: isActive
                                ? `1px solid ${group.color}30`
                                : "1px solid transparent",
                            }}
                          >
                            {isActive && (
                              <div
                                className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r-full"
                                style={{ background: group.color, boxShadow: `0 0 6px ${group.color}80` }}
                              />
                            )}

                            {/* Dot connector */}
                            <div
                              className="absolute left-[13px] w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{
                                background: isActive ? group.color : "rgba(255,255,255,0.15)",
                                boxShadow: isActive ? `0 0 4px ${group.color}` : "none",
                              }}
                            />

                            <ItemIcon
                              size={13}
                              className="flex-shrink-0"
                              style={{
                                color: isActive
                                  ? group.color
                                  : isHovered
                                  ? "rgba(255,255,255,0.6)"
                                  : "rgba(255,255,255,0.3)",
                              }}
                            />

                            <span
                              className="flex-1 text-xs transition-colors"
                              style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontWeight: isActive ? 500 : 400,
                                color: isActive
                                  ? "rgba(255,255,255,0.92)"
                                  : isHovered
                                  ? "rgba(255,255,255,0.65)"
                                  : "rgba(255,255,255,0.4)",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {item.label}
                            </span>

                            {isActive && (
                              <ChevronRight size={10} style={{ color: group.color, opacity: 0.6 }} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom items */}
      <div
        className="px-2 py-3"
        style={{ borderTop: "1px solid rgba(0, 212, 255, 0.06)" }}
      >
        {bottomItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              title={collapsed ? item.label : undefined}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-0.5 transition-colors hover:bg-white/4 text-left"
            >
              <Icon size={15} style={{ color: "rgba(255,255,255,0.3)" }} className="flex-shrink-0" />
              {!collapsed && (
                <span
                  className="text-xs"
                  style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.35)", whiteSpace: "nowrap" }}
                >
                  {item.label}
                </span>
              )}
            </button>
          );
        })}

        {/* Version */}
        {!collapsed && (
          <div
            className="px-3 mt-3 pt-2"
            style={{ borderTop: "1px solid rgba(0, 212, 255, 0.05)" }}
          >
            <div
              className="text-[10px]"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: "rgba(0, 212, 255, 0.25)",
                letterSpacing: "0.08em",
              }}
            >
              v1.0.0 · BUILD 2024.03
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
