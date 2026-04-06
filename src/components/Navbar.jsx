import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { state, dispatch } = useApp();
  const { darkMode, role } = state;

  return (
    <header className="bg-white dark:bg-[#1a1d27] border-b border-slate-200 dark:border-[#2e3250] sticky top-0 z-1">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            FA
          </div>
          <span className="font-bold text-sm text-slate-900 dark:text-slate-100">FinApp</span>
        </div>

        <div className="flex items-center gap-1 sm:gap-3 ">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span className={`w-1.5 h-1.5 rounded-full ${role === "admin" ? "bg-indigo-400" : "bg-slate-400"}`} />
            {role === "admin" ? "Admin" : "Viewer"}
          </div>

          <select
            value={role}
            onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
            className="text-xs rounded-lg border border-slate-200 dark:border-[#2e3250] px-2 py-1.5 bg-white dark:bg-[#22263a] text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={() => dispatch({ type: "TOGGLE_DARK" })}
            className="w-8 h-8 rounded-lg border border-slate-200 dark:border-[#2e3250] bg-white dark:bg-[#22263a] flex items-center justify-center text-sm hover:opacity-70 transition-opacity"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

      </div>
    </header>
  );
}