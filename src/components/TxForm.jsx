import { useState } from "react";
import { CATEGORIES } from "../data/transactions";

const blank = {
  description: "",
  category: "Food",
  amount: "",
  date: new Date().toISOString().slice(0, 10),
  type: "expense",
};

const inputCls =
  "w-full rounded-lg border border-slate-200 dark:border-[#2e3250] px-3 py-2 text-sm bg-white dark:bg-[#22263a] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500";

const labelCls =
  "block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400 uppercase tracking-widest";

export default function TxForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || blank);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.description || !form.amount || !form.date) return;
    onSave({
      ...form,
      amount: parseFloat(form.amount),
      id: initial?.id || Date.now(),
      type: form.category === "Income" ? "income" : "expense",
    });
    onClose();
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
        {initial ? "Edit Transaction" : "Add Transaction"}
      </h3>

      <div>
        <label className={labelCls}>Description</label>
        <input
          className={inputCls}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="e.g. Grocery Run"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Amount (₹)</label>
          <input
            className={inputCls}
            type="number"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            placeholder="0"
          />
        </div>
        <div>
          <label className={labelCls}>Date</label>
          <input
            className={inputCls}
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Category</label>
        <select
          className={inputCls}
          value={form.category}
          onChange={(e) => set("category", e.target.value)}
        >
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          onClick={onClose}
          className="flex-1 rounded-lg border border-slate-200 dark:border-[#2e3250] py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:opacity-70 transition-opacity"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="flex-1 rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
        >
          {initial ? "Save Changes" : "Add"}
        </button>
      </div>
    </div>
  );
}