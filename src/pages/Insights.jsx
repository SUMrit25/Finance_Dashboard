import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { fmt } from "../utils/format";

function InsightCard({ icon, title, body, accent }) {
  const styles = {
    rose:    "border-rose-500/30 bg-rose-500/5",
    amber:   "border-amber-500/30 bg-amber-500/5",
    emerald: "border-emerald-500/30 bg-emerald-500/5",
  };
  return (
    <div className={`rounded-xl border p-4 ${styles[accent]}`}>
      <div className="flex items-start gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-0.5">{title}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{body}</div>
        </div>
      </div>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const { transactions } = state;

  const insights = useMemo(() => {
    const expenses = transactions.filter((x) => x.type === "expense");
    const income   = transactions.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0);
    const totalExp = expenses.reduce((s, x) => s + x.amount, 0);

    const catMap = {};
    expenses.forEach((tx) => { catMap[tx.category] = (catMap[tx.category] || 0) + tx.amount; });
    const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

    const monthMap = {};
    expenses.forEach((tx) => {
      const m = new Date(tx.date).getMonth();
      monthMap[m] = (monthMap[m] || 0) + tx.amount;
    });
    const avgExpense = Object.values(monthMap).reduce((s, v) => s + v, 0) / (Object.keys(monthMap).length || 1);
    const rate = income ? (((income - totalExp) / income) * 100).toFixed(1) : 0;

    return [
      {
        icon: "🔥",
        title: "Top Spending Category",
        body: topCat
          ? `${topCat[0]} is your biggest spend at ${fmt(topCat[1])} total. Consider if this aligns with your priorities.`
          : "No expenses recorded yet.",
        accent: "rose",
      },
      {
        icon: "📊",
        title: "Avg Monthly Spend",
        body: `You're spending around ${fmt(Math.round(avgExpense))} per month on average across all categories.`,
        accent: "amber",
      },
      {
        icon: "💰",
        title: "Savings Health",
        body: Number(rate) >= 20
          ? `You're saving ${rate}% of your income — solid financial discipline. Keep building that buffer.`
          : `Your savings rate is at ${rate}%. Aiming for 20%+ would give you a much healthier cushion.`,
        accent: Number(rate) >= 20 ? "emerald" : "rose",
      },
    ];
  }, [transactions]);

  return (
    <div className="rounded-2xl bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-[#2e3250] p-5 space-y-4">
      <div>
        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Financial Insights</div>
        <div className="text-xs text-slate-400 dark:text-slate-500">Observations from your activity</div>
      </div>
      <div className="space-y-3">
        {insights.map((ins) => <InsightCard key={ins.title} {...ins} />)}
      </div>
    </div>
  );
}