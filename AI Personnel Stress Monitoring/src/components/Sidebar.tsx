import { LayoutDashboard, Users, Activity, Bell, ClipboardList, ChevronLeft, ChevronRight, ClipboardCheck, Award } from "lucide-react";
import type { View } from "../App";
import logoImg from "../imports/WhatsApp_Image_2026-08-22_at_18.40.33.jpeg";

interface Props {
  activeView: View;
  setView: (v: View) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

const navItems: { id: View; label: string; icon: React.ReactNode; badge?: number; dividerBefore?: boolean }[] = [
  { id: "dashboard", label: "Overview", icon: <LayoutDashboard size={17} /> },
  { id: "personnel", label: "Personnel Risk", icon: <Users size={17} />, badge: 31 },
  { id: "operational", label: "Op Patterns", icon: <Activity size={17} /> },
  { id: "alerts", label: "Alerts", icon: <Bell size={17} />, badge: 5 },
  { id: "interventions", label: "Interventions", icon: <ClipboardList size={17} /> },
  { id: "assessment", label: "Self-Assessment", icon: <ClipboardCheck size={17} />, dividerBefore: true },
  { id: "rewards", label: "Rewards", icon: <Award size={17} /> },
];

export default function Sidebar({ activeView, setView, collapsed, setCollapsed }: Props) {
  return (
    <aside
      className="flex flex-col transition-all duration-300 relative z-10 shrink-0"
      style={{
        width: collapsed ? 64 : 240,
        background: "#080f1e",
        borderRight: "1px solid #1a2840",
      }}
    >
      {/* Logo + Brand */}
      <div
        className="flex items-center gap-3 px-4 py-4"
        style={{ borderBottom: "1px solid #1a2840" }}
      >
        <img
          src={logoImg}
          alt="KARTVION — कर्तव्य"
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            objectFit: "cover",
            border: "1px solid #2a4060",
            flexShrink: 0,
            background: "#000",
          }}
        />
        {!collapsed && (
          <div>
            <div
              className="font-display font-bold tracking-widest"
              style={{ color: "#c8a84b", letterSpacing: "0.22em", fontSize: 15, lineHeight: 1 }}
            >
              KARTVION
            </div>
            <div
              className="tracking-wider mt-0.5"
              style={{ color: "#4a5a6b", fontFamily: "var(--font-mono)", fontSize: 8.5, letterSpacing: "0.14em" }}
            >
              कर्तव्य · WELFARE AI v2.1
            </div>
          </div>
        )}
      </div>

      {/* Tagline strip */}
      {!collapsed && (
        <div className="px-4 py-2.5" style={{ borderBottom: "1px solid #1a2840", background: "#060b14" }}>
          <div className="text-xs italic" style={{ color: "#3a5a4a" }}>
            "Early support, not surveillance"
          </div>
        </div>
      )}

      {/* Org badge */}
      {!collapsed && (
        <div className="mx-3 mt-3 mb-1 px-3 py-2 rounded" style={{ background: "#0a1830", border: "1px solid #1a3050" }}>
          <div className="font-display font-semibold text-xs tracking-widest" style={{ color: "#5a8abf", letterSpacing: "0.12em" }}>
            CRPF · WELFARE CELL
          </div>
          <div className="text-xs mt-0.5" style={{ color: "#3a4a5a" }}>AOR: Northern Sector</div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 flex flex-col gap-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const active = activeView === item.id;
          return (
            <div key={item.id}>
              {item.dividerBefore && !collapsed && (
                <div className="mx-2 my-2" style={{ height: 1, background: "#1a2840" }} />
              )}
              {item.dividerBefore && collapsed && <div className="my-1" />}
              <button
                onClick={() => setView(item.id)}
                className="flex items-center gap-3 w-full text-left transition-all duration-150 rounded relative group"
                style={{
                  padding: "8px 11px",
                  background: active ? "linear-gradient(90deg, #0c2540 0%, #081a30 100%)" : "transparent",
                  borderLeft: active ? "2px solid #c8a84b" : "2px solid transparent",
                  color: active ? "#d8c87e" : "#5a6a7a",
                }}
              >
                <span style={{ color: active ? "#c8a84b" : "#3a4a5a" }}>{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="font-display font-semibold text-sm flex-1" style={{ letterSpacing: "0.05em" }}>
                      {item.label}
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{
                          background: item.id === "alerts" ? "#3a1010" : "#0a2030",
                          color: item.id === "alerts" ? "#e74c3c" : "#5aaaf0",
                          fontSize: 10,
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.badge !== undefined && (
                  <span
                    className="absolute top-1 right-1 rounded-full"
                    style={{ width: 6, height: 6, background: item.id === "alerts" ? "#e74c3c" : "#c8a84b" }}
                  />
                )}
              </button>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ borderTop: "1px solid #1a2840" }}>
        {!collapsed && (
          <div className="px-4 py-3">
            <div className="text-xs" style={{ color: "#3a4a5a", fontFamily: "var(--font-mono)", lineHeight: 1.6 }}>
              LAST SYNC<br />
              <span style={{ color: "#5a6a7a" }}>22 AUG 2026 · 14:37 IST</span>
            </div>
          </div>
        )}
        <div className="px-3 pb-4">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center justify-center w-full rounded transition-colors"
            style={{ height: 30, background: "#0a1020", border: "1px solid #1a2840", color: "#3a4a5a" }}
          >
            {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
          </button>
        </div>
      </div>
    </aside>
  );
}
