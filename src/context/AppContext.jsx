import { createContext, useState, useEffect } from "react";
import { transactions as initialData } from "../data/transactions";

// create context
export const AppContext = createContext();

// provider component
export const AppProvider = ({ children }) => {
     const [transactions, setTransactions] = useState(() => {
     const stored = localStorage.getItem("transactions");
     return stored ? JSON.parse(stored) : initialData;
      });  

     const [role, setRole] = useState(() => {
        return localStorage.getItem("role") || "viewer";
      });
      const [search, setSearch] = useState("");
      const [filter, setFilter] = useState("all");

      useEffect(() => {
        localStorage.setItem("transactions", JSON.stringify(transactions));
      }, [transactions]);

      useEffect(() => {
        localStorage.setItem("role", role);
      }, [role]);
    // ✅ DELETE FUNCTION
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // ✅ ADD FUNCTION
  const addTransaction = (newTransaction) => {
    setTransactions((prev) => [...prev, newTransaction]);
  };



  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        role,
        setRole,
        search,
        setSearch,
        filter,
        setFilter,
        deleteTransaction,   // 👈 added
        addTransaction
      }}
    >
      {children}
    </AppContext.Provider>
  );
};