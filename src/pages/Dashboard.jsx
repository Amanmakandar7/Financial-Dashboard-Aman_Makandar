import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCard from "../components/Dashboard/SummaryCard";
import BalanceChart from "../components/Dashboard/BalanceChart"; 
import CategoryChart from "../components/Dashboard/CategoryChart";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  // calculate values
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
 
        <SummaryCard title="Total Balance" amount={balance} />
        <SummaryCard title="Income" amount={income} />
        <SummaryCard title="Expense" amount={expense} />
              

      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <BalanceChart />
          <CategoryChart />
        </div>
    </div>
  );
};

export default Dashboard;