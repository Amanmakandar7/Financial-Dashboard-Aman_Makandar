import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";

const AddTransactionModal = ({ onClose }) => {
  const { addTransaction } = useContext(AppContext);

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    date: "",
  });

  const handleSubmit = () => {
    if (!form.amount || !form.category || !form.date) return;

    addTransaction({
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      
      <div className="bg-white rounded-2xl p-6 w-[380px] shadow-2xl animate-[fadeIn_0.2s_ease-in-out]">
        
        {/* Title */}
        <h2 className="text-xl font-semibold mb-5 text-gray-800">
          Add Transaction
        </h2>

        {/* Inputs */}
        <div className="space-y-4">

          <input
            type="number"
            placeholder="Amount"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            type="text"
            placeholder="Category"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <input
            type="date"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <select
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition shadow-md"
          >
            Add
          </button>

        </div>
      </div>
    </div>
  );
};

export default AddTransactionModal;