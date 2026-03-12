"use client";

import React, { useState } from "react";
import TopNav from "./TopNav";
import Sidebar from "./Sidebar";
import KPIStrip from "./KPIStrip";
import ActivityFeed from "./ActivityFeed";
import RevenueWidget from "./RevenueWidget";
import ServiceOverview from "./ServiceOverview";
import TodaySchedule from "./TodaySchedule";
import NewJobModal from "./NewJobModal";
import ClientsPage from "@/components/pages/ClientsPage";
import JobsPage from "@/components/pages/JobsPage";
import FieldOperationsPage from "@/components/pages/FieldOperationsPage";
import ReportsPage from "@/components/pages/ReportsPage";
import InvoicingPage from "@/components/pages/InvoicingPage";
import ExpensesPage from "@/components/pages/ExpensesPage";
import CommsPage from "@/components/pages/CommsPage";
import PlaceholderPage from "@/components/pages/PlaceholderPage";
import ServicePage from "@/components/pages/ServicePage";
import { LucideIcon, Plus, Droplets, Map, FlaskConical, Scan, Eye, Sun, Zap, Building2, AppWindow, ClipboardCheck } from "lucide-react";

type NavId =
  | "dashboard"
  | "clients"
  | "jobs"
  | "field"
  | "reports"
  | "invoicing"
  | "expenses"
  | "comms"
  | "settings"
  | "help"
  | "svc-pulverizacao"
  | "svc-mapeamento"
  | "svc-fertilizantes"
  | "svc-semeadura"
  | "svc-vigilancia"
  | "svc-sombreamento"
  | "svc-paineis"
  | "svc-fachadas"
  | "svc-janelas"
  | "svc-inspecoes";

function DashboardHome({ onNewJob }: { onNewJob: () => void }) {
  return (
    <>
      {/* Page header */}
      <div className="flex items-start justify-between mb-8 animate-fade-in">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div
              className="text-[10px] tracking-widest uppercase"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                color: "rgba(0, 212, 255, 0.4)",
              }}
            >
              Visão Geral das Operações
            </div>
            <div
              className="h-px flex-1 max-w-[60px]"
              style={{ background: "linear-gradient(90deg, rgba(0,212,255,0.3) 0%, transparent 100%)" }}
            />
          </div>
          <h1
            className="text-2xl font-extrabold tracking-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              color: "rgba(255,255,255,0.92)",
              lineHeight: 1.2,
            }}
          >
            Mission Dashboard
          </h1>
          <p
            className="text-sm mt-1"
            style={{
              fontFamily: "'Outfit', sans-serif",
              color: "rgba(255,255,255,0.35)",
            }}
            suppressHydrationWarning
          >
            {new Date().toLocaleDateString("pt-PT", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        {/* Quick actions */}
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
            Exportar Relatório
          </button>
          <button
            onClick={onNewJob}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: "linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)",
              color: "#0D1B2A",
              fontFamily: "'Outfit', sans-serif",
              boxShadow: "0 4px 14px rgba(0, 212, 255, 0.25)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(0, 212, 255, 0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px rgba(0, 212, 255, 0.25)";
            }}
          >
            <Plus size={14} />
            Novo Trabalho
          </button>
        </div>
      </div>

      <KPIStrip />
      <RevenueWidget />
      <ServiceOverview />
      <TodaySchedule />
      <ActivityFeed />
      <div className="h-8" />
    </>
  );
}

const serviceRoutes: Record<string, { title: string; category: string; categoryColor: string; icon: LucideIcon; description: string; stats: { active: number; completedMonth: number; scheduled: number; revenue: string } }> = {
  "svc-pulverizacao": { title: "Pulverização Agrícola", category: "AGRICULTURA", categoryColor: "#2ECC8F", icon: Droplets, description: "Aplicação de pesticidas, herbicidas e fungicidas por drone.", stats: { active: 4, completedMonth: 18, scheduled: 6, revenue: "€12.400" } },
  "svc-mapeamento": { title: "Mapeamento Agrícola", category: "AGRICULTURA", categoryColor: "#2ECC8F", icon: Map, description: "Fotogrametria e ortomosaicos para análise de culturas.", stats: { active: 2, completedMonth: 11, scheduled: 3, revenue: "€8.200" } },
  "svc-fertilizantes": { title: "Aplicação de Fertilizantes", category: "AGRICULTURA", categoryColor: "#2ECC8F", icon: FlaskConical, description: "Distribuição uniforme de fertilizantes líquidos e granulados.", stats: { active: 3, completedMonth: 14, scheduled: 5, revenue: "€9.750" } },
  "svc-semeadura": { title: "Semeadura com Drones", category: "AGRICULTURA", categoryColor: "#2ECC8F", icon: Scan, description: "Semeadura de precisão em terrenos de difícil acesso.", stats: { active: 1, completedMonth: 7, scheduled: 4, revenue: "€5.600" } },
  "svc-vigilancia": { title: "Vigilância por Drones", category: "AGRICULTURA", categoryColor: "#2ECC8F", icon: Eye, description: "Monitorização contínua de culturas e perímetros agrícolas.", stats: { active: 2, completedMonth: 9, scheduled: 3, revenue: "€6.300" } },
  "svc-sombreamento": { title: "Sombreamento de Estufas", category: "LIMPEZA", categoryColor: "#00D4FF", icon: Sun, description: "Aplicação de filme de sombreamento em estruturas de estufa.", stats: { active: 1, completedMonth: 5, scheduled: 2, revenue: "€3.800" } },
  "svc-paineis": { title: "Limpeza de Painéis Solares", category: "LIMPEZA", categoryColor: "#00D4FF", icon: Zap, description: "Limpeza eficiente de painéis fotovoltaicos e solares térmicos.", stats: { active: 3, completedMonth: 16, scheduled: 4, revenue: "€11.200" } },
  "svc-fachadas": { title: "Limpeza de Fachadas", category: "LIMPEZA", categoryColor: "#00D4FF", icon: Building2, description: "Limpeza a jato de água de fachadas e superfícies verticais.", stats: { active: 2, completedMonth: 10, scheduled: 3, revenue: "€7.400" } },
  "svc-janelas": { title: "Limpeza de Janelas", category: "LIMPEZA", categoryColor: "#00D4FF", icon: AppWindow, description: "Limpeza de vidros em altura e edifícios de grande porte.", stats: { active: 1, completedMonth: 8, scheduled: 2, revenue: "€4.900" } },
  "svc-inspecoes": { title: "Inspeções Técnicas", category: "INSPEÇÃO", categoryColor: "#a78bfa", icon: ClipboardCheck, description: "Inspeção visual e termográfica de infraestruturas e equipamentos.", stats: { active: 3, completedMonth: 13, scheduled: 5, revenue: "€15.600" } },
};

function PageContent({ activeNav, onNewJob }: { activeNav: NavId; onNewJob: () => void }) {
  // Service routes
  if (activeNav in serviceRoutes) {
    const svc = serviceRoutes[activeNav];
    return (
      <ServicePage
        serviceId={activeNav}
        title={svc.title}
        category={svc.category}
        categoryColor={svc.categoryColor}
        icon={svc.icon}
        description={svc.description}
        stats={svc.stats}
      />
    );
  }

  switch (activeNav) {
    case "dashboard":
      return <DashboardHome onNewJob={onNewJob} />;
    case "clients":
      return <ClientsPage />;
    case "jobs":
      return <JobsPage />;
    case "field":
      return <FieldOperationsPage />;
    case "reports":
      return <ReportsPage />;
    case "invoicing":
      return <InvoicingPage />;
    case "expenses":
      return <ExpensesPage />;
    case "comms":
      return <CommsPage />;
    case "settings":
      return <PlaceholderPage title="Definições" subtitle="Configurações da plataforma, integrações e preferências de conta." section="SISTEMA" />;
    case "help":
      return <PlaceholderPage title="Ajuda & Suporte" subtitle="Documentação, tutoriais e contacto com suporte técnico." section="SUPORTE" />;
    default:
      return <DashboardHome onNewJob={onNewJob} />;
  }
}

export default function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState<NavId>("dashboard");
  const [newJobOpen, setNewJobOpen] = useState(false);

  const sidebarWidth = sidebarCollapsed ? 60 : 220;

  return (
    <div className="min-h-screen" style={{ background: "#0D1B2A" }}>
      {/* Top Navigation */}
      <TopNav
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        sidebarCollapsed={sidebarCollapsed}
      />

      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        activeItem={activeNav}
        onItemClick={(id) => setActiveNav(id as NavId)}
      />

      {/* New Job Modal */}
      <NewJobModal open={newJobOpen} onClose={() => setNewJobOpen(false)} />

      {/* Main Content */}
      <main
        className="transition-all duration-300 ease-in-out pt-14 min-h-screen"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <div className="p-6 max-w-[1600px]">
          <PageContent activeNav={activeNav} onNewJob={() => setNewJobOpen(true)} />
        </div>
      </main>

      {/* Global hex pattern overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0 hex-pattern"
        style={{ opacity: 0.4, mixBlendMode: "overlay" }}
      />
    </div>
  );
}
