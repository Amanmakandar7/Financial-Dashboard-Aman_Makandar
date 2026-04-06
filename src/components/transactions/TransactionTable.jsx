import { useState,useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { Search } from "lucide-react";
import AddTransactionModal from "./AddTransactionModal";
const categoryMeta = {
  Salary:    { bg: "bg-blue-50",   color: "text-blue-700"  },
  Rent:      { bg: "bg-amber-50",  color: "text-amber-700" },
  Grocery:   { bg: "bg-emerald-50",color: "text-emerald-700"},
  Transport: { bg: "bg-red-50",    color: "text-red-700"   },
  Freelance: { bg: "bg-purple-50", color: "text-purple-700"},
};

const TransactionTable = () => {
  const { transactions, search, setSearch, filter, setFilter, role, deleteTransaction } = useContext(AppContext);

  const filtered = transactions.filter((t) => {
    const matchesSearch = t.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ? true : t.type === filter;
    return matchesSearch && matchesFilter;
  });

  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden mt-6">

      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">

        {role === "admin" && (
                <button
          onClick={() => setShowModal(true)}
          className="relative inline-flex items-center gap-2 px-2 py-1 rounded-xl 
          bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium
          shadow-md hover:shadow-xl transition-all duration-300
          hover:scale-[1.03] active:scale-[0.97]"
        >
          <span className="text-lg">+</span>
          Add Transaction
        </button>
        )}
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium text-gray-800">Transactions</h2>
          <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
          </span>
        </div>
        <span className="text-xs text-gray-400">April 2026</span>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 px-5 py-3 bg-gray-50 border-b border-gray-100">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 w-full sm:max-w-xs">
          <Search size={13} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none w-full"
          />
        </div>

        <div className="flex gap-2">
          {["all", "income", "expense"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors
                ${filter === f && f === "all"    ? "bg-blue-600 text-white border-blue-600"         : ""}
                ${filter === f && f === "income" ? "bg-emerald-50 text-emerald-800 border-emerald-200" : ""}
                ${filter === f && f === "expense"? "bg-red-50 text-red-800 border-red-200"           : ""}
                ${filter !== f                   ? "bg-white text-gray-500 border-gray-200 hover:border-gray-300" : ""}
              `}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            {["Date", "Category", "Amount", "Type", "Action"].map((h) => (
              <th key={h} className="text-left text-[11px] font-medium uppercase tracking-wide text-gray-400 px-5 py-2.5">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center text-sm text-gray-400 py-10">
                No transactions found
              </td>
            </tr>
          ) : (
            filtered.map((t) => {
              const meta = categoryMeta[t.category] ?? { bg: "bg-gray-100", color: "text-gray-600" };
              const isIncome = t.type === "income";
              return (
                <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 text-xs text-gray-400">{t.date}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold ${meta.bg} ${meta.color}`}>
                        {t.category.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{t.category}</span>
                    </div>
                  </td>
                  <td className={`px-5 py-3 text-sm font-medium ${isIncome ? "text-emerald-700" : "text-red-700"}`}>
                    {isIncome ? "+" : "−"}₹{t.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full
                      ${isIncome ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isIncome ? "bg-emerald-500" : "bg-red-500"}`} />
                      {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                    </span>
                  </td>
                                <td className="px-5 py-3">
                {role === "admin" && (
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Delete
                  </button>
                )}
                </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
       {showModal && (
          <AddTransactionModal onClose={() => setShowModal(false)} />
        )}
    </div>
  );
};

export default TransactionTable;