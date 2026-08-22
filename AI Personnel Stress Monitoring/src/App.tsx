import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import PersonnelRisk from "./components/PersonnelRisk";
import OperationalPatterns from "./components/OperationalPatterns";
import Alerts from "./components/Alerts";
import Interventions from "./components/Interventions";
import SelfAssessment from "./components/SelfAssessment";
import Rewards from "./components/Rewards";

export type View = "dashboard" | "personnel" | "operational" | "alerts" | "interventions" | "assessment" | "rewards";

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#060b14", fontFamily: "var(--font-body)" }}>
      <Sidebar
        activeView={view}
        setView={setView}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <main className="flex-1 overflow-y-auto" style={{ background: "#060b14" }}>
        {view === "dashboard" && <Dashboard />}
        {view === "personnel" && <PersonnelRisk />}
        {view === "operational" && <OperationalPatterns />}
        {view === "alerts" && <Alerts />}
        {view === "interventions" && <Interventions />}
        {view === "assessment" && <SelfAssessment />}
        {view === "rewards" && <Rewards />}
      </main>
    </div>
  );
}
