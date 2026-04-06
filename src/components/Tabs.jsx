const TABS = ["Overview", "Transactions", "Insights"];

export default function Tabs({ active, onChange }) {
  return (
    <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#22263a] w-fit">
      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            active === tab
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}