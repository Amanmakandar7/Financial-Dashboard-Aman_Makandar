import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter((t) => t.type === "expense");
  const incomes = transactions.filter((t) => t.type === "income");

  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);
  const totalIncome = incomes.reduce((acc, t) => acc + t.amount, 0);
  const savingsRate = totalIncome > 0
    ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1)
    : 0;

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  let highestCategory = "";
  let highestAmount = 0;
  for (let key in categoryMap) {
    if (categoryMap[key] > highestAmount) {
      highestAmount = categoryMap[key];
      highestCategory = key;
    }
  }

  const highestPct = totalExpense > 0
    ? Math.round((highestAmount / totalExpense) * 100)
    : 0;

  const savingsNum = totalIncome - totalExpense;
  const savingsPct = totalIncome > 0
    ? Math.round((savingsNum / totalIncome) * 100)
    : 0;

  const cards = [
    {
      tag: "Top category",
      tagStyle: "bg-blue-50 text-blue-800",
      title: highestCategory || "—",
      sub: `₹${highestAmount.toLocaleString("en-IN")} of total expenses`,
      pct: highestPct,
      barColor: "bg-blue-400",
      pctColor: "text-blue-700",
    },
    {
      tag: "Total expenses",
      tagStyle: "bg-red-50 text-red-800",
      title: `₹${totalExpense.toLocaleString("en-IN")}`,
      sub: `Across ${expenses.length} transaction${expenses.length !== 1 ? "s" : ""}`,
      pct: totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0,
      barColor: "bg-red-400",
      pctColor: "text-red-700",
    },
    {
      tag: "Savings",
      tagStyle: "bg-emerald-50 text-emerald-800",
      title: `₹${savingsNum.toLocaleString("en-IN")}`,
      sub: `${savingsRate}% of total income saved`,
      pct: savingsPct,
      barColor: "bg-emerald-400",
      pctColor: "text-emerald-700",
    },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden mt-6">

      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="text-sm font-medium text-gray-800">Insights</h2>
        <span className="text-xs text-gray-400">Based on current data</span>
      </div>

      <div className="divide-y divide-gray-50">
        {cards.map((c) => (
          <div key={c.tag} className="px-5 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${c.tagStyle}`}>
                {c.tag}
              </span>
              <span className={`text-xs font-medium ${c.pctColor}`}>
                {c.pct}%
              </span>
            </div>

            <div className="text-sm font-medium text-gray-900 mb-0.5">{c.title}</div>
            <div className="text-xs text-gray-400 mb-3">{c.sub}</div>

            <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-1 rounded-full ${c.barColor} transition-all duration-500`}
                style={{ width: `${Math.min(c.pct, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {expenses.length === 0 && (
        <div className="px-5 py-10 text-center text-sm text-gray-400">
          No expense data available yet
        </div>
      )}
    </div>
  );
};

export default Insights;