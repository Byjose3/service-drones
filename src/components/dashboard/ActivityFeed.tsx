"use client";

import { useState } from "react";
import {
  MessageSquare,
  FileText,
  CheckCircle,
  AlertTriangle,
  Upload,
  DollarSign,
  MapPin,
  User,
  ChevronRight,
  Clock,
  type LucideIcon,
} from "lucide-react";

type ActivityType = "job_update" | "message" | "invoice" | "field_report" | "document" | "alert" | "assignment";

interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  user: string;
  userInitials: string;
  jobRef?: string;
  meta?: string;
  unread?: boolean;
}

const activities: Activity[] = [
  {
    id: "a1",
    type: "field_report",
    title: "Field report submitted",
    description: "T. Barker completed the spray survey at Rooiberg Estate",
    timestamp: "5 min ago",
    user: "T. Barker",
    userInitials: "TB",
    jobRef: "#1047",
    meta: "12 photos attached",
    unread: true,
  },
  {
    id: "a2",
    type: "invoice",
    title: "Invoice overdue",
    description: "INV-203 for Cape Petrochem is 7 days overdue",
    timestamp: "32 min ago",
    user: "System",
    userInitials: "SY",
    jobRef: "#1029",
    meta: "R 28,000 outstanding",
    unread: true,
  },
  {
    id: "a3",
    type: "job_update",
    title: "Job moved to In Field",
    description: "Transnet Crane 4 inspection commenced",
    timestamp: "1h ago",
    user: "S. Naidoo",
    userInitials: "SN",
    jobRef: "#1048",
    unread: true,
  },
  {
    id: "a4",
    type: "message",
    title: "Team message",
    description: "M. Dlamini: 'Drone battery replaced, back on schedule'",
    timestamp: "2h ago",
    user: "M. Dlamini",
    userInitials: "MD",
    jobRef: "#1044",
  },
  {
    id: "a5",
    type: "document",
    title: "PDF report generated",
    description: "Old Mutual HQ cleaning report compiled",
    timestamp: "3h ago",
    user: "L. Jacobs",
    userInitials: "LJ",
    jobRef: "#1036",
    meta: "Report_OldMutual_1036.pdf",
  },
  {
    id: "a6",
    type: "assignment",
    title: "Technician assigned",
    description: "J. Petersen assigned to Boland Solar Park monitoring",
    timestamp: "5h ago",
    user: "Omar Diaz",
    userInitials: "OD",
    jobRef: "#1041",
  },
  {
    id: "a7",
    type: "job_update",
    title: "New quote accepted",
    description: "Karoo Wind Farm signed off the Q4 monitoring agreement",
    timestamp: "Yesterday",
    user: "Sales",
    userInitials: "SA",
    jobRef: "#1050",
    meta: "R 52,000 contract value",
  },
  {
    id: "a8",
    type: "alert",
    title: "Weather alert",
    description: "High wind warning for Cape Town — 2 jobs may be affected",
    timestamp: "Yesterday",
    user: "System",
    userInitials: "SY",
    meta: "Wind > 45km/h forecast",
  },
];

const activityIcons: Record<ActivityType, LucideIcon> = {
  job_update: CheckCircle,
  message: MessageSquare,
  invoice: DollarSign,
  field_report: Upload,
  document: FileText,
  alert: AlertTriangle,
  assignment: User,
};

const activityColors: Record<ActivityType, string> = {
  job_update: "#2ECC8F",
  message: "#00D4FF",
  invoice: "#F5A623",
  field_report: "#a78bfa",
  document: "#60a5fa",
  alert: "#f87171",
  assignment: "#00D4FF",
};

const userColors: Record<string, string> = {
  TB: "#2ECC8F",
  SN: "#00D4FF",
  JP: "#F5A623",
  LJ: "#a78bfa",
  MD: "#f87171",
  OD: "#00D4FF",
  SY: "rgba(255,255,255,0.3)",
  SA: "#60a5fa",
};

interface FleetItem {
  id: string;
  name: string;
  status: "active" | "standby" | "maintenance" | "charging";
  battery: number;
  location: string;
}

const fleetItems: FleetItem[] = [
  { id: "d1", name: "Mavic Pro #1", status: "active", battery: 87, location: "Franschhoek" },
  { id: "d2", name: "M300 RTK #1", status: "active", battery: 64, location: "Port Elizabeth" },
  { id: "d3", name: "Matrice #2", status: "standby", battery: 100, location: "Cape Town Base" },
  { id: "d4", name: "Agras T40 #1", status: "maintenance", battery: 0, location: "Workshop" },
  { id: "d5", name: "Phantom 4 #3", status: "charging", battery: 45, location: "Cape Town Base" },
];

const fleetStatusConfig = {
  active: { label: "Active", color: "#2ECC8F", bg: "rgba(46, 204, 143, 0.1)" },
  standby: { label: "Standby", color: "#00D4FF", bg: "rgba(0, 212, 255, 0.1)" },
  maintenance: { label: "Maint.", color: "#f87171", bg: "rgba(248, 113, 113, 0.1)" },
  charging: { label: "Charging", color: "#F5A623", bg: "rgba(245, 166, 35, 0.1)" },
};

function BatteryBar({ level, status }: { level: number; status: FleetItem["status"] }) {
  const color = status === "active" ? "#2ECC8F" : status === "maintenance" ? "#f87171" : status === "charging" ? "#F5A623" : "#00D4FF";
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-16 h-1.5 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${level}%`, background: color }}
        />
      </div>
      <span
        className="text-[10px]"
        style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.3)" }}
      >
        {level}%
      </span>
    </div>
  );
}

export default function ActivityFeed() {
  const [activeTab, setActiveTab] = useState<"activity" | "fleet">("activity");
  const [showAll, setShowAll] = useState(false);

  const displayedActivities = showAll ? activities : activities.slice(0, 5);
  const unreadCount = activities.filter((a) => a.unread).length;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      {/* Activity Feed */}
      <div
        className="xl:col-span-2 rounded-xl overflow-hidden animate-slide-in-up stagger-5"
        style={{
          background: "rgba(17, 34, 64, 0.7)",
          border: "1px solid rgba(0, 212, 255, 0.1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.08)" }}
        >
          <div className="flex items-center gap-3">
            <h3
              className="text-sm font-bold"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.85)" }}
            >
              Activity Feed
            </h3>
            {unreadCount > 0 && (
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(0, 212, 255, 0.12)",
                  border: "1px solid rgba(0, 212, 255, 0.2)",
                  color: "#00D4FF",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                {unreadCount} NEW
              </span>
            )}
          </div>
          <button
            className="text-xs transition-colors flex items-center gap-1 hover:opacity-80"
            style={{ color: "rgba(0, 212, 255, 0.5)", fontFamily: "'Outfit', sans-serif" }}
          >
            View all
            <ChevronRight size={12} />
          </button>
        </div>

        {/* Feed items */}
        <div className="divide-y divide-white/4">
          {displayedActivities.map((activity, idx) => {
            const Icon = activityIcons[activity.type];
            const iconColor = activityColors[activity.type];
            const avatarColor = userColors[activity.userInitials] || "#00D4FF";

            return (
              <div
                key={activity.id}
                className="flex items-start gap-3 px-5 py-3.5 hover:bg-white/3 transition-colors cursor-pointer"
                style={{
                  background: activity.unread ? "rgba(0, 212, 255, 0.02)" : "transparent",
                }}
              >
                {/* Unread dot */}
                {activity.unread && (
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ background: "#00D4FF", boxShadow: "0 0 6px rgba(0,212,255,0.6)" }}
                  />
                )}
                {!activity.unread && <div className="w-1.5 flex-shrink-0" />}

                {/* Icon */}
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: `${iconColor}15`,
                    border: `1px solid ${iconColor}25`,
                  }}
                >
                  <Icon size={13} style={{ color: iconColor }} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-0.5">
                    <span
                      className="text-sm font-medium leading-tight"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: activity.unread ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.65)",
                      }}
                    >
                      {activity.title}
                    </span>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Clock size={10} style={{ color: "rgba(255,255,255,0.2)" }} />
                      <span
                        className="text-[10px] whitespace-nowrap"
                        style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
                      >
                        {activity.timestamp}
                      </span>
                    </div>
                  </div>

                  <p
                    className="text-xs leading-relaxed mb-1.5"
                    style={{ fontFamily: "'Outfit', sans-serif", color: "rgba(255,255,255,0.4)" }}
                  >
                    {activity.description}
                  </p>

                  <div className="flex items-center gap-3">
                    {/* User pill */}
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold"
                        style={{
                          background: `${avatarColor}20`,
                          border: `1px solid ${avatarColor}35`,
                          color: avatarColor,
                          fontFamily: "'IBM Plex Mono', monospace",
                        }}
                      >
                        {activity.userInitials}
                      </div>
                      <span
                        className="text-[10px]"
                        style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.3)" }}
                      >
                        {activity.user}
                      </span>
                    </div>

                    {/* Job ref */}
                    {activity.jobRef && (
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded"
                        style={{
                          background: "rgba(0, 212, 255, 0.08)",
                          color: "rgba(0, 212, 255, 0.5)",
                          fontFamily: "'IBM Plex Mono', monospace",
                        }}
                      >
                        {activity.jobRef}
                      </span>
                    )}

                    {/* Meta */}
                    {activity.meta && (
                      <span
                        className="text-[10px]"
                        style={{ color: "rgba(255,255,255,0.2)", fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        {activity.meta}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {!showAll && activities.length > 5 && (
          <button
            onClick={() => setShowAll(true)}
            className="w-full py-3 text-xs transition-colors hover:bg-white/3"
            style={{
              borderTop: "1px solid rgba(0, 212, 255, 0.06)",
              color: "rgba(0, 212, 255, 0.4)",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Show {activities.length - 5} more activities
          </button>
        )}
      </div>

      {/* Fleet Status Panel */}
      <div
        className="rounded-xl overflow-hidden animate-slide-in-up stagger-6"
        style={{
          background: "rgba(17, 34, 64, 0.7)",
          border: "1px solid rgba(0, 212, 255, 0.1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-4"
          style={{ borderBottom: "1px solid rgba(0, 212, 255, 0.08)" }}
        >
          <h3
            className="text-sm font-bold"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.85)" }}
          >
            Fleet Status
          </h3>
          <div
            className="text-[10px] px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(46, 204, 143, 0.1)",
              border: "1px solid rgba(46, 204, 143, 0.2)",
              color: "#2ECC8F",
              fontFamily: "'IBM Plex Mono', monospace",
            }}
          >
            8 / 11 READY
          </div>
        </div>

        {/* Fleet items */}
        <div className="p-3 space-y-2">
          {fleetItems.map((drone) => {
            const sConf = fleetStatusConfig[drone.status];
            return (
              <div
                key={drone.id}
                className="rounded-lg p-3 transition-all hover:bg-white/4 cursor-pointer"
                style={{
                  background: "rgba(13, 27, 42, 0.5)",
                  border: "1px solid rgba(0, 212, 255, 0.06)",
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div
                      className="text-xs font-semibold"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.75)" }}
                    >
                      {drone.name}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={9} style={{ color: "rgba(255,255,255,0.25)" }} />
                      <span
                        className="text-[10px]"
                        style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.25)" }}
                      >
                        {drone.location}
                      </span>
                    </div>
                  </div>
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: sConf.bg,
                      border: `1px solid ${sConf.color}30`,
                      color: sConf.color,
                      fontFamily: "'IBM Plex Mono', monospace",
                    }}
                  >
                    {sConf.label}
                  </span>
                </div>
                {drone.status !== "maintenance" && (
                  <BatteryBar level={drone.battery} status={drone.status} />
                )}
                {drone.status === "maintenance" && (
                  <div
                    className="text-[10px]"
                    style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(248, 113, 113, 0.5)" }}
                  >
                    In workshop · ETA: 2d
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Manage fleet link */}
        <div
          className="px-4 py-3"
          style={{ borderTop: "1px solid rgba(0, 212, 255, 0.06)" }}
        >
          <button
            className="w-full py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
            style={{
              background: "rgba(0, 212, 255, 0.06)",
              border: "1px solid rgba(0, 212, 255, 0.12)",
              color: "rgba(0, 212, 255, 0.6)",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Manage Fleet
            <ChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
