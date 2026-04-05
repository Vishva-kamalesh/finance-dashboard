import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { CATEGORIES, CATEGORY_COLORS } from "../data/mockData";
import { Plus, Edit2, Trash2, ArrowUpRight, ArrowDownRight, FolderOpen, ArrowDown, ArrowUp } from "lucide-react";

const CustomSelect = ({ value, onChange, options, placeholder, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel = options.find(opt => opt.value === value)?.label || placeholder;

  return (
    <div className={`relative min-w-[180px] ${isOpen ? 'z-50' : 'z-0'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-3 px-5 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-2xl text-sm font-black transition-all hover:border-indigo-500/30 text-slate-700 dark:text-slate-300 shadow-sm"
      >
        <span className="truncate">{selectedLabel}</span>
        <ArrowDown className={`transition-transform duration-300 opacity-60 ${isOpen ? 'rotate-180' : ''}`} size={16} />
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-3 p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)] z-[100] animate-fade-in max-h-80 overflow-y-auto scrollbar-hide backdrop-blur-3xl ring-1 ring-black/5 dark:ring-white/5">
            {options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => { onChange(opt.value); setIsOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[11px] font-black uppercase tracking-tight transition-all text-left ${value === opt.value ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default function Transactions({ setEditingTx, setShowModal, showToast }) {
  const { state, dispatch, filteredTransactions } = useFinance();

  const typeOptions = [
    { value: "all", label: "All Realities" },
    { value: "income", label: "Credits Only" },
    { value: "expense", label: "Debits Only" }
  ];

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    ...CATEGORIES.map(cat => ({ value: cat, label: cat }))
  ];

  const openAddModal = () => {
    setEditingTx(null);
    setShowModal(true);
  };
   // ... rest of functions

  const openEditModal = (tx) => {
    setEditingTx(tx);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
      showToast("Transaction deleted successfully", "success");
    }
  };

  const handleSort = (field) => {
    let newSort = "";
    if (field === "date") {
      newSort = state.filters.sortBy === "date-desc" ? "date-asc" : "date-desc";
    } else {
      newSort = state.filters.sortBy === "amount-desc" ? "amount-asc" : "amount-desc";
    }
    dispatch({ type: "SET_FILTER", payload: { sortBy: newSort } });
  };

  const getSortIcon = (field) => {
    if (state.filters.sortBy === `${field}-desc`) return <ArrowDown size={14} className="inline ml-1" />;
    if (state.filters.sortBy === `${field}-asc`) return <ArrowUp size={14} className="inline ml-1" />;
    return <div className="w-4 inline ml-1 opacity-20" />;
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header with Search and Add Toggle */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors">
        <div>
          <h2 className="text-3xl font-bold font-heading text-slate-800 dark:text-slate-100 flex items-center gap-4 transition-colors">
             Transactions history
             <span className="text-xs font-bold px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors">{filteredTransactions.length} Items</span>
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-medium italic">Easily track and manage every expense and credit</p>
        </div>
        {state.role === "admin" && (
          <button 
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-600/20"
            onClick={openAddModal}
          >
            <Plus size={18} /> Add Transaction
          </button>
        )}
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-4 p-4 glass-card border-none bg-white dark:bg-white/5 shadow-sm dark:shadow-xl transition-colors relative z-20">
        <div className="flex-1 min-w-[240px] relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
            <FolderOpen size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search by description or category..." 
            className="w-full pl-12 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl text-sm font-bold focus:border-indigo-500 transition-all outline-none text-slate-700 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-inner"
            value={state.filters.search}
            onChange={(e) => dispatch({ type: "SET_FILTER", payload: { search: e.target.value } })}
          />
        </div>

        <CustomSelect 
          value={state.filters.type}
          options={typeOptions}
          placeholder="Filter Reality"
          onChange={(val) => dispatch({ type: "SET_FILTER", payload: { type: val } })}
        />

        <CustomSelect 
          value={state.filters.category}
          options={categoryOptions}
          placeholder="Category Hub"
          onChange={(val) => dispatch({ type: "SET_FILTER", payload: { category: val } })}
        />
      </div>

      {/* Modern Data Table */}
      <div className="glass-card overflow-hidden border-none shadow-sm dark:shadow-2xl bg-white dark:bg-slate-900 transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-white/[0.02] border-b border-slate-200 dark:border-white/5 transition-colors">
                <th className="px-6 py-5 cursor-pointer hover:text-indigo-600 dark:hover:text-white transition-colors" onClick={() => handleSort('date')}>
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500 flex items-center">
                    Date {getSortIcon('date')}
                  </span>
                </th>
                <th className="px-6 py-5 text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">Event Details</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">Tag Group</th>
                <th className="px-6 py-5 text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500">Flow</th>
                <th className="px-6 py-5 cursor-pointer hover:text-indigo-600 dark:hover:text-white transition-colors text-right" onClick={() => handleSort('amount')}>
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500 flex justify-end items-center">
                    Value {getSortIcon('amount')}
                  </span>
                </th>
                {state.role === "admin" && <th className="px-6 py-5 text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500 text-center">Manage</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/[0.03] transition-colors">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-all duration-300 group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs font-bold text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200">{formatDate(tx.date)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{tx.description}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 shadow-inner transition-transform group-hover:scale-105" style={{ color: CATEGORY_COLORS[tx.category] || "#94a3b8" }}>
                         <div className="w-1.5 h-1.5 rounded-full" style={{ background: CATEGORY_COLORS[tx.category] || "#94a3b8" }} />
                         <span className="text-[11px] font-black uppercase tracking-tight">{tx.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold text-[10px] uppercase tracking-tighter ${tx.type === "income" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border border-rose-500/20"}`}>
                        {tx.type === "income" ? <ArrowUpRight size={10} strokeWidth={3} /> : <ArrowDownRight size={10} strokeWidth={3} />}
                        {tx.type}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`text-sm font-bold font-heading ${tx.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
                        {tx.type === "income" ? "+" : "-"}₹{Math.abs(tx.amount).toLocaleString()}
                      </span>
                    </td>
                    {state.role === "admin" && (
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" onClick={() => openEditModal(tx)}>
                            <Edit2 size={14} />
                          </button>
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-slate-400 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors" onClick={() => handleDelete(tx.id)}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={state.role === "admin" ? 6 : 5} className="py-24">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900/50 rounded-3xl flex items-center justify-center mb-6 shadow-inner ring-1 ring-slate-200 dark:ring-white/5">
                         <FolderOpen size={40} className="text-slate-300 dark:text-slate-700" />
                      </div>
                      <h3 className="text-xl font-black font-heading text-slate-800 dark:text-slate-300 transition-colors">No transactions yet.</h3>
                      <p className="text-slate-500 text-sm mt-2 max-w-[280px] font-medium leading-relaxed">Add your first transaction using the button below to start building your ledger.</p>
                      {state.role === "admin" && (
                        <button className="mt-8 px-8 py-3 bg-indigo-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-xl shadow-indigo-600/20 active:scale-95" onClick={openAddModal}>
                          <Plus size={18} /> Add Your First One
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
