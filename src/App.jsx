import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Tabs from "./components/Tabs";
import Overview from "./pages/Overview";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";

function Dashboard() {
  const { state } = useApp();
  const { role } = state;
  const [tab, setTab] = useState("Overview");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0f1117] transition-colors duration-200">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {role === "admin" && (
          <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 flex items-center gap-2 text-xs text-indigo-500 dark:text-indigo-400">
            <span className="font-bold">Admin mode:</span>
            <span>You can add, edit, and delete transactions.</span>
          </div>
        )}
        <Tabs active={tab} onChange={setTab} />
        {tab === "Overview"     && <Overview />}
        {tab === "Transactions" && <Transactions />}
        {tab === "Insights"     && <Insights />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}