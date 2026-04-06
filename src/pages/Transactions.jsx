import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import TxForm from "../components/TxForm";
import { CATEGORY_COLORS } from "../data/transactions";
import { fmt, fmtDate } from "../utils/format";

const inputCls =
  "rounded-lg border border-slate-200 dark:border-[#2e3250] px-3 py-2 text-sm bg-white dark:bg-[#22263a] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500";

export default function Transactions() {
  const { state, dispatch } = useApp();
  const { transactions, role, filters } = state;
  const [editTx, setEditTx] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const setF = (k, v) => dispatch({ type: "SET_FILTER", payload: { [k]: v } });
  const allCategories = ["all", ...Array.from(new Set(transactions.map((x) => x.category)))];

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (filters.type !== "all")     list = list.filter((x) => x.type === filters.type);
    if (filters.category !== "all") list = list.filter((x) => x.category === filters.category);
    if (filters.search)             list = list.filter((x) => x.description.toLowerCase().includes(filters.search.toLowerCase()));
    if (filters.sortBy === "date-desc")   list.sort((a, b) => new Date(b.date) - new Date(a.date));
    if (filters.sortBy === "date-asc")    list.sort((a, b) => new Date(a.date) - new Date(b.date));
    if (filters.sortBy === "amount-desc") list.sort((a, b) => b.amount - a.amount);
    if (filters.sortBy === "amount-asc")  list.sort((a, b) => a.amount - b.amount);
    return list;
  }, [transactions, filters]);

  return (
    <div className="rounded-2xl bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-[#2e3250] p-5">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Transactions</div>
          <div className="text-xs text-slate-400 dark:text-slate-500">{filtered.length} records</div>
        </div>
        {role === "admin" && (
          <button
            onClick={() => setShowAdd(true)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            + Add Transaction
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        <input
          className={`${inputCls} flex-1 min-w-[140px]`}
          placeholder="Search transactions…"
          value={filters.search}
          onChange={(e) => setF("search", e.target.value)}
        />
        <select className={inputCls} value={filters.type} onChange={(e) => setF("type", e.target.value)}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className={inputCls} value={filters.category} onChange={(e) => setF("category", e.target.value)}>
          {allCategories.map((c) => (
            <option key={c} value={c}>{c === "all" ? "All categories" : c}</option>
          ))}
        </select>
        <select className={inputCls} value={filters.sortBy} onChange={(e) => setF("sortBy", e.target.value)}>
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-400 dark:text-slate-500 text-sm">
          No transactions match your filters.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-[#2e3250]">
          {filtered.map((tx) => (
            <div key={tx.id} className="flex items-center gap-3 py-3 group">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{
                  background: (CATEGORY_COLORS[tx.category] || "#6366f1") + "25",
                  color: CATEGORY_COLORS[tx.category] || "#6366f1",
                }}
              >
                {tx.category[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{tx.description}</div>
                <div className="text-xs text-slate-400 dark:text-slate-500">{tx.category} · {fmtDate(tx.date)}</div>
              </div>
              <div className={`text-sm font-bold ${tx.type === "income" ? "text-emerald-500 dark:text-emerald-400" : "text-rose-500 dark:text-rose-400"}`}>
                {tx.type === "income" ? "+" : "−"}{fmt(tx.amount)}
              </div>
              {role === "admin" && (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditTx(tx)}
                    className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#22263a] text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                  >Edit</button>
                  <button
                    onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: tx.id })}
                    className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#22263a] text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
                  >Del</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)}>
        <TxForm onSave={(data) => dispatch({ type: "ADD_TRANSACTION", payload: data })} onClose={() => setShowAdd(false)} />
      </Modal>
      <Modal open={!!editTx} onClose={() => setEditTx(null)}>
        <TxForm initial={editTx} onSave={(data) => dispatch({ type: "EDIT_TRANSACTION", payload: data })} onClose={() => setEditTx(null)} />
      </Modal>

    </div>
  );
}