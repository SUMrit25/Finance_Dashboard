import { useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { CATEGORY_COLORS } from "../data/transactions";
import { fmt } from "../utils/format";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const tooltipDark  = { background: "#1a1d27", border: "1px solid #2e3250", color: "#e2e8f0", borderRadius: "8px", fontSize: "12px" };
const tooltipLight = { background: "#ffffff",  border: "1px solid #e2e8f0", color: "#1e293b", borderRadius: "8px", fontSize: "12px" };

export function BalanceTrend({ transactions, dark }) {
  const tip  = dark ? tooltipDark : tooltipLight;
  const tick = dark ? "#64748b" : "#94a3b8";

  const data = useMemo(() => {
    const map = {};
    transactions.forEach((tx) => {
      const key = MONTHS[new Date(tx.date).getMonth()];
      if (!map[key]) map[key] = { month: key, income: 0, expenses: 0 };
      tx.type === "income" ? (map[key].income += tx.amount) : (map[key].expenses += tx.amount);
    });
    return Object.values(map);
  }, [transactions]);

  return (
    <div className="rounded-2xl bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-[#2e3250] p-5">
      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Balance Trend</div>
      <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 mb-5">Monthly income vs expenses</div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barGap={4}>
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
          <Tooltip contentStyle={tip} formatter={(v) => fmt(v)} />
          <Bar dataKey="income"   name="Income"   fill="#22c55e" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpendingBreakdown({ transactions, dark }) {
  const tip = dark ? tooltipDark : tooltipLight;

  const data = useMemo(() => {
    const map = {};
    transactions.filter((x) => x.type === "expense").forEach((tx) => {
      map[tx.category] = (map[tx.category] || 0) + tx.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, [transactions]);

  if (!data.length)
    return (
      <div className="rounded-2xl bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-[#2e3250] p-5 flex items-center justify-center h-64">
        <span className="text-slate-400 text-sm">No expense data yet</span>
      </div>
    );

  return (
    <div className="rounded-2xl bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-[#2e3250] p-5">
      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Spending Breakdown</div>
      <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 mb-4">By category</div>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value" paddingAngle={3}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "#6366f1"} />
              ))}
            </Pie>
            <Tooltip contentStyle={tip} formatter={(v) => fmt(v)} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-col gap-1.5 flex-1 w-full">
          {data.slice(0, 6).map((d) => (
            <div key={d.name} className="flex items-center gap-2 text-xs">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[d.name] || "#6366f1" }} />
              <span className="flex-1 text-slate-500 dark:text-slate-400">{d.name}</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{fmt(d.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NetLine({ transactions, dark }) {
  const tip  = dark ? tooltipDark : tooltipLight;
  const tick = dark ? "#64748b" : "#94a3b8";

  const data = useMemo(() => {
    const map = {};
    transactions.forEach((tx) => {
      const key = MONTHS[new Date(tx.date).getMonth()];
      if (!map[key]) map[key] = { month: key, net: 0 };
      map[key].net += tx.type === "income" ? tx.amount : -tx.amount;
    });
    return Object.values(map);
  }, [transactions]);

  return (
    <div className="rounded-2xl bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-[#2e3250] p-5">
      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Net Cash Flow</div>
      <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 mb-4">Monthly net position</div>
      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={data}>
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
          <Tooltip contentStyle={tip} formatter={(v) => fmt(v)} />
          <Line type="monotone" dataKey="net" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: "#6366f1", r: 4 }} activeDot={{ r: 6 }} name="Net" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}