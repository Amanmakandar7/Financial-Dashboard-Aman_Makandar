import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    const isPositive = value >= 0;
    return (
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-lg text-sm">
        <p className="text-gray-400 text-xs mb-1">{label}</p>
        <p
          className={`font-semibold text-base ${
            isPositive ? "text-emerald-600" : "text-rose-500"
          }`}
        >
          {isPositive ? "+" : ""}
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

const BalanceChart = () => {
  const { transactions } = useContext(AppContext);

  const data = transactions.map((t) => ({
    date: t.date,
    amount: t.type === "income" ? t.amount : -t.amount,
  }));

  const total = data.reduce((sum, d) => sum + d.amount, 0);
  const isPositive = total >= 0;
  const maxAbs = Math.max(...data.map((d) => Math.abs(d.amount)), 1);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-1">
            Balance Trend
          </p>
          <p
            className={`text-2xl font-semibold ${
              isPositive ? "text-emerald-600" : "text-rose-500"
            }`}
          >
            {isPositive ? "+" : ""}
            {total.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            })}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">Net across all transactions</p>
        </div>

        <span
          className={`text-xs font-medium px-3 py-1.5 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-500"
          }`}
        >
          {isPositive ? "▲ Positive" : "▼ Negative"}
        </span>
      </div>

      {data.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-gray-300">
          <svg
            className="w-10 h-10 mb-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <p className="text-sm">No transactions yet</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="lineGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isPositive ? "#10b981" : "#f43f5e"} stopOpacity={0.15} />
                <stop offset="100%" stopColor={isPositive ? "#10b981" : "#f43f5e"} stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#f1f5f9"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              dy={8}
            />

            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              width={60}
              tickFormatter={(v) =>
                v === 0
                  ? "₹0"
                  : `${v >= 0 ? "+" : ""}${(v / 1000).toFixed(0)}k`
              }
            />

            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#e2e8f0", strokeWidth: 1.5 }} />

            <ReferenceLine y={0} stroke="#e2e8f0" strokeWidth={1.5} />

            <Line
              type="monotone"
              dataKey="amount"
              stroke={isPositive ? "#10b981" : "#f43f5e"}
              strokeWidth={2.5}
              dot={{
                r: 4,
                fill: isPositive ? "#10b981" : "#f43f5e",
                stroke: "#fff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: isPositive ? "#10b981" : "#f43f5e",
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}

      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span className="text-xs text-gray-400">Income</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
          <span className="text-xs text-gray-400">Expense</span>
        </div>
        <div className="ml-auto text-xs text-gray-300">
          {data.length} transaction{data.length !== 1 ? "s" : ""}
        </div>
      </div>
    </div>
  );
};

export default BalanceChart;