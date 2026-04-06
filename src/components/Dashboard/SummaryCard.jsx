import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

const configs = {
  income: {
    icon: TrendingUp,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-700",
    amountColor: "text-emerald-700",
    trendBg: "bg-emerald-50",
    trendColor: "text-emerald-800",
    trendArrow: "↑",
    barColor: "bg-emerald-200",
    trend: "+5.1%",
  },
  expense: {
    icon: TrendingDown,
    iconBg: "bg-red-50",
    iconColor: "text-red-700",
    amountColor: "text-red-700",
    trendBg: "bg-red-50",
    trendColor: "text-red-800",
    trendArrow: "↓",
    barColor: "bg-red-200",
    trend: "+3.4%",
  },
  default: {
    icon: Wallet,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-700",
    amountColor: "text-gray-900",
    trendBg: "bg-blue-50",
    trendColor: "text-blue-800",
    trendArrow: "↑",
    barColor: "bg-blue-200",
    trend: "+8.2%",
  },
};

const SummaryCard = ({ title, amount, type }) => {
  const cfg = configs[type] ?? configs.default;
  const Icon = cfg.icon;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-gray-200 transition-colors duration-200 flex flex-col gap-4">
      
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          {title}
        </span>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cfg.iconBg}`}>
          <Icon size={15} className={cfg.iconColor} strokeWidth={1.8} />
        </div>
      </div>

      <div className={`text-3xl font-semibold tracking-tight ${cfg.amountColor}`}>
        ₹{amount.toLocaleString("en-IN")}
      </div>

      <div className="flex items-center gap-2">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.trendBg} ${cfg.trendColor}`}>
          {cfg.trendArrow} {cfg.trend}
        </span>
        <span className="text-xs text-gray-400">vs last month</span>
      </div>

      <div className={`h-0.5 rounded-full w-full ${cfg.barColor}`} />
    </div>
  );
};

export default SummaryCard;