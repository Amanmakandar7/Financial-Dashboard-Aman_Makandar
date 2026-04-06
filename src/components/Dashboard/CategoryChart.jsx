import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";

const COLORS = ["#6366f1","#10b981","#f59e0b","#f43f5e","#3b82f6","#8b5cf6","#ec4899"];
const LIGHT   = ["#eef2ff","#d1fae5","#fef3c7","#ffe4e6","#dbeafe","#ede9fe","#fce7f3"];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value } = payload[0].payload;
    return (
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-lg text-sm">
        <p className="text-gray-400 text-xs mb-1">{name}</p>
        <p className="font-semibold text-gray-800">
          {value.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
          })}
        </p>
      </div>
    );
  }
  return null;
};

const CategoryChart = () => {
  const { transactions } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("expense");

  const categoryMap = {};
  transactions.forEach((t) => {
    if (t.type === activeTab) {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const data = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  const total = data.reduce((sum, d) => sum + d.value, 0);

  const isIncome = activeTab === "income";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-6">

      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-1">
            {isIncome ? "Income Breakdown" : "Spending Breakdown"}
          </p>
          <p className="text-2xl font-semibold text-gray-800">
            {total.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            })}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            Total across {data.length} {data.length === 1 ? "category" : "categories"}
          </p>
        </div>

        <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setActiveTab("expense")}
            className={`text-xs font-medium px-4 py-1.5 rounded-lg transition-all ${
              activeTab === "expense"
                ? "bg-white text-rose-500 shadow-sm"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Expenses
          </button>
          <button
            onClick={() => setActiveTab("income")}
            className={`text-xs font-medium px-4 py-1.5 rounded-lg transition-all ${
              activeTab === "income"
                ? "bg-white text-emerald-600 shadow-sm"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            Income
          </button>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-gray-300">
          <svg className="w-10 h-10 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/>
          </svg>
          <p className="text-sm">No {isIncome ? "income" : "expense"} data yet</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">

          <div className="relative">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {data.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-xs text-gray-400">{isIncome ? "Total income" : "Total spend"}</p>
              <p className="text-lg font-semibold text-gray-800">
                ₹{(total / 1000).toFixed(1)}k
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {data.map((entry, i) => {
              const pct = total > 0 ? ((entry.value / total) * 100).toFixed(1) : 0;
              return (
                <div
                  key={entry.name}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                  style={{ backgroundColor: LIGHT[i % LIGHT.length] }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-gray-700 truncate">{entry.name}</p>
                    <p className="text-xs text-gray-400">
                      ₹{entry.value.toLocaleString("en-IN")} · {pct}%
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-1">
            <div className="flex w-full rounded-full overflow-hidden h-2 gap-0.5">
              {data.map((entry, i) => (
                <div
                  key={entry.name}
                  style={{
                    width: `${(entry.value / total) * 100}%`,
                    backgroundColor: COLORS[i % COLORS.length],
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-300 mt-1">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default CategoryChart;