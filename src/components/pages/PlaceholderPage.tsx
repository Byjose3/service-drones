"use client";

import { Construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  subtitle: string;
  section: string;
}

export default function PlaceholderPage({ title, subtitle, section }: PlaceholderPageProps) {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
        style={{
          background: "rgba(0, 212, 255, 0.07)",
          border: "1px solid rgba(0, 212, 255, 0.15)",
          boxShadow: "0 0 30px rgba(0, 212, 255, 0.05)",
        }}
      >
        <Construction size={32} style={{ color: "rgba(0, 212, 255, 0.5)" }} />
      </div>

      <div
        className="text-[10px] tracking-widest uppercase mb-2"
        style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(0,212,255,0.35)" }}
      >
        {section}
      </div>

      <h1
        className="text-3xl font-extrabold text-white/80 mb-3"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h1>

      <p
        className="text-sm text-white/35 max-w-xs"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {subtitle}
      </p>

      <div
        className="mt-8 px-4 py-2 rounded-full text-xs"
        style={{
          background: "rgba(245, 166, 35, 0.1)",
          border: "1px solid rgba(245, 166, 35, 0.2)",
          color: "#F5A623",
          fontFamily: "'IBM Plex Mono', monospace",
        }}
      >
        EM DESENVOLVIMENTO
      </div>
    </div>
  );
}
