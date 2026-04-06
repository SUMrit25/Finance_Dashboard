import { fmt } from "../utils/format";

const accentMap = {
  indigo:  { ring: "ring-indigo-500/40",  icon: "text-indigo-500  dark:text-indigo-400"  },
  emerald: { ring: "ring-emerald-500/40", icon: "text-emerald-500 dark:text-emerald-400" },
  rose:    { ring: "ring-rose-500/40",    icon: "text-rose-500    dark:text-rose-400"    },
  amber:   { ring: "ring-amber-500/40",   icon: "text-amber-500   dark:text-amber-400"   },
};

export default function SummaryCards({ transactions }) {
  const income   = transactions.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0);
  const expenses = transactions.filter((x) => x.type === "expense").reduce((s, x) => s + x.amount, 0);
  const balance  = income - expenses;
  const rate     = income ? ((balance / income) * 100).toFixed(1) : 0;

  const cards = [
    { label: "Total Balance",  value: fmt(balance),              sub: "across all time",    accent: "indigo",  icon: "◈" },
    { label: "Total Income",   value: fmt(income),               sub: "all sources",        accent: "emerald", icon: "↑" },
    { label: "Total Expenses", value: fmt(expenses),             sub: "all categories",     accent: "rose",    icon: "↓" },
    { label: "Savings Rate",   value: income ? `${rate}%` : "—", sub: "of income saved",   accent: "amber",   icon: "%" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => {
        const a = accentMap[c.accent];
        return (
          <div key={c.label} className={`rounded-2xl bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-[#2e3250] p-5 ring-1 ${a.ring}`}>
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {c.label}
              </span>
              <span className={`text-lg font-bold ${a.icon}`}>{c.icon}</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">{c.value}</div>
            <div className="text-xs text-slate-400 dark:text-slate-500">{c.sub}</div>
          </div>
        );
      })}
    </div>
  );
}