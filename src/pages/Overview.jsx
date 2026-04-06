import { useApp } from "../context/AppContext";
import SummaryCards from "../components/SummaryCards";
import { BalanceTrend, SpendingBreakdown, NetLine } from "../components/Charts";

export default function Overview() {
  const { state } = useApp();
  const { transactions, darkMode } = state;

  return (
    <div className="space-y-4">
      <SummaryCards transactions={transactions} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceTrend transactions={transactions} dark={darkMode} />
        <SpendingBreakdown transactions={transactions} dark={darkMode} />
      </div>
      <NetLine transactions={transactions} dark={darkMode} />
    </div>
  );
}