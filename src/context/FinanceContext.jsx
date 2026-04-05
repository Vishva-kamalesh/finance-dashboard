import React, { createContext, useContext, useReducer, useEffect } from "react";
import { mockTransactions } from "../data/mockData";

const FinanceContext = createContext();

const initialState = {
  transactions: [],
  role: "viewer", // "viewer" | "admin"
  darkMode: false,
  user: {
    name: "VISHVA KAMALESH",
    email: "user@gmail.com",
    avatar: "/Background.png"
  },
  filters: {
    search: "",
    type: "all", // "all" | "income" | "expense"
    category: "all",
    sortBy: "date-desc", // "date-desc" | "date-asc" | "amount-desc" | "amount-asc"
  },
};

function financeReducer(state, action) {
  switch (action.type) {
    case "LOAD_TRANSACTIONS":
      return { ...state, transactions: action.payload };

    case "ADD_TRANSACTION": {
      const updated = [action.payload, ...state.transactions];
      localStorage.setItem("ff_transactions", JSON.stringify(updated));
      return { ...state, transactions: updated };
    }

    case "EDIT_TRANSACTION": {
      const updated = state.transactions.map((t) =>
        t.id === action.payload.id ? action.payload : t
      );
      localStorage.setItem("ff_transactions", JSON.stringify(updated));
      return { ...state, transactions: updated };
    }

    case "DELETE_TRANSACTION": {
      const updated = state.transactions.filter((t) => t.id !== action.payload);
      localStorage.setItem("ff_transactions", JSON.stringify(updated));
      return { ...state, transactions: updated };
    }

    case "SET_ROLE":
      localStorage.setItem("ff_role", action.payload);
      return { ...state, role: action.payload };

    case "TOGGLE_DARK_MODE": {
      const val = !state.darkMode;
      localStorage.setItem("ff_dark", String(val));
      return { ...state, darkMode: val };
    }

    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    case "SET_USER": {
      const updatedUser = { ...state.user, ...action.payload };
      localStorage.setItem("ff_user", JSON.stringify(updatedUser));
      return { ...state, user: updatedUser };
    }

    default:
      return state;
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("ff_transactions");
    const role = localStorage.getItem("ff_role");
    const dark = localStorage.getItem("ff_dark");
    const userStored = localStorage.getItem("ff_user");
    dispatch({
      type: "LOAD_TRANSACTIONS",
      payload: stored ? JSON.parse(stored) : mockTransactions,
    });
    if (role) dispatch({ type: "SET_ROLE", payload: role });
    if (dark === "true") dispatch({ type: "TOGGLE_DARK_MODE" });
    if (userStored) dispatch({ type: "SET_USER", payload: JSON.parse(userStored) });
  }, []);

  // Dark mode class on html element
  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state.darkMode]);

  // Derived: filtered + sorted transactions
  const filteredTransactions = state.transactions
    .filter((t) => {
      const q = state.filters.search.toLowerCase();
      const matchSearch =
        !q ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      const matchType =
        state.filters.type === "all" || t.type === state.filters.type;
      const matchCategory =
        state.filters.category === "all" ||
        t.category === state.filters.category;
      return matchSearch && matchType && matchCategory;
    })
    .sort((a, b) => {
      switch (state.filters.sortBy) {
        case "date-desc": return new Date(b.date) - new Date(a.date);
        case "date-asc": return new Date(a.date) - new Date(b.date);
        case "amount-desc": return Math.abs(b.amount) - Math.abs(a.amount);
        case "amount-asc": return Math.abs(a.amount) - Math.abs(b.amount);
        default: return 0;
      }
    });

  const totalIncome = state.transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = state.transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  const totalBalance = totalIncome - totalExpense;

  return (
    <FinanceContext.Provider
      value={{ state, dispatch, filteredTransactions, totalIncome, totalExpense, totalBalance }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  return useContext(FinanceContext);
}
