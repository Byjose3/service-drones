"use client";

import { useEffect, useRef } from "react";
import { TrendingUp } from "lucide-react";

const revenueData = [
  { month: "Oct", value: 82000 },
  { month: "Nov", value: 95000 },
  { month: "Dec", value: 71000 },
  { month: "Jan", value: 108000 },
  { month: "Feb", value: 124000 },
  { month: "Mar", value: 89000 },
];

const topClients = [
  { name: "Old Mutual HQ", jobs: 4, revenue: "R 112,000", share: 22, color: "#a78bfa" },
  { name: "Transnet Crane", jobs: 6, revenue: "R 98,400", share: 19, color: "#00D4FF" },
  { name: "Cape Petrochem", jobs: 3, revenue: "R 84,000", share: 16, color: "#F5A623" },
  { name: "Boland Solar", jobs: 8, revenue: "R 70,000", share: 13, color: "#2ECC8F" },
];

function Sparkline() {
  const svgRef = useRef<SVGSVGElement>(null);

  const maxVal = Math.max(...revenueData.map((d) => d.value));
  const minVal = Math.min(...revenueData.map((d) => d.value));
  const range = maxVal - minVal;

  const width = 220;
  const height = 56;
  const pad = 6;

  const points = revenueData.map((d, i) => {
    const x = pad + (i / (revenueData.length - 1)) * (width - pad * 2);
    const y = height - pad - ((d.value - minVal) / range) * (height - pad * 2);
    return { x, y, ...d };
  });

  const pathD =
    "M " +
    points
      .map((p, i) => {
        if (i === 0) return `${p.x},${p.y}`;
        const prev = points[i - 1];
        const cpx = (prev.x + p.x) / 2;
        return `C ${cpx},${prev.y} ${cpx},${p.y} ${p.x},${p.y}`;
      })
      .join(" ");

  const areaD = pathD + ` L ${points[points.length - 1].x},${height} L ${points[0].x},${height} Z`;

  return (
    <svg ref={svgRef} width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Area fill */}
      <path d={areaD} fill="url(#areaGrad)" />
      {/* Line */}
      <path
        d={pathD}
        fill="none"
        stroke="#00D4FF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sparkline-path"
      />
      {/* Dots */}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={i === points.length - 1 ? 3.5 : 2}
          fill={i === points.length - 1 ? "#00D4FF" : "#112240"}
          stroke="#00D4FF"
          strokeWidth="1.5"
          style={{ filter: i === points.length - 1 ? "drop-shadow(0 0 4px rgba(0,212,255,0.8))" : "none" }}
        />
      ))}
    </svg>
  );
}

export default function RevenueWidget() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
      {/* Revenue Chart */}
      <div
        className="rounded-xl p-5 animate-slide-in-up stagger-5"
        style={{
          background: "rgba(17, 34, 64, 0.7)",
          border: "1px solid rgba(0, 212, 255, 0.1)",
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <div
              className="text-xs font-medium mb-0.5"
              style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.06em" }}
            >
              Monthly Revenue
            </div>
            <div
              className="text-2xl font-bold"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#2ECC8F", textShadow: "0 0 16px rgba(46,204,143,0.4)" }}
            >
              R 569,000
            </div>
          </div>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
            style={{ background: "rgba(46, 204, 143, 0.1)", border: "1px solid rgba(46, 204, 143, 0.2)" }}
          >
            <TrendingUp size={13} style={{ color: "#2ECC8F" }} />
            <span
              className="text-xs font-semibold"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "#2ECC8F" }}
            >
              +18.4%
            </span>
          </div>
        </div>

        {/* Chart area */}
        <div className="mb-4 flex justify-center">
          <Sparkline />
        </div>

        {/* Month labels */}
        <div className="flex justify-between px-1.5">
          {revenueData.map((d) => (
            <span
              key={d.month}
              className="text-[10px]"
              style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
            >
              {d.month}
            </span>
          ))}
        </div>
      </div>

      {/* Top Clients */}
      <div
        className="rounded-xl p-5 animate-slide-in-up stagger-6"
        style={{
          background: "rgba(17, 34, 64, 0.7)",
          border: "1px solid rgba(0, 212, 255, 0.1)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div
            className="text-xs font-medium"
            style={{
              fontFamily: "'Outfit', sans-serif",
              color: "rgba(255,255,255,0.4)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Top Clients · YTD
          </div>
          <button
            className="text-xs transition-colors"
            style={{ color: "rgba(0, 212, 255, 0.45)", fontFamily: "'Outfit', sans-serif" }}
          >
            View all
          </button>
        </div>

        <div className="space-y-3">
          {topClients.map((client, idx) => (
            <div key={client.name}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-5 rounded-full flex-shrink-0"
                    style={{ background: client.color }}
                  />
                  <div>
                    <div
                      className="text-sm font-medium"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.75)" }}
                    >
                      {client.name}
                    </div>
                    <div
                      className="text-[10px]"
                      style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
                    >
                      {client.jobs} jobs
                    </div>
                  </div>
                </div>
                <div
                  className="text-xs font-semibold"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.6)" }}
                >
                  {client.revenue}
                </div>
              </div>
              {/* Progress bar */}
              <div
                className="h-1 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${client.share}%`,
                    background: `linear-gradient(90deg, ${client.color} 0%, ${client.color}80 100%)`,
                    boxShadow: `0 0 6px ${client.color}40`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Total row */}
        <div
          className="mt-4 pt-3 flex items-center justify-between"
          style={{ borderTop: "1px solid rgba(0, 212, 255, 0.06)" }}
        >
          <span
            className="text-xs"
            style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
          >
            Top 4 clients represent 70% of revenue
          </span>
        </div>
      </div>
    </div>
  );
}
