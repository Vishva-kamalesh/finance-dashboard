import React, { useState, useEffect } from "react";
import { useFinance } from "../context/FinanceContext";
import { CATEGORIES } from "../data/mockData";
import { X, ArrowUpRight, ArrowDownRight, Save, Trash2 } from "lucide-react";

export default function TransactionModal({ editingTx, onClose, showToast }) {
  const { dispatch } = useFinance();
  
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Other");

  useEffect(() => {
    if (editingTx) {
      setType(editingTx.type);
      setAmount(Math.abs(editingTx.amount).toString());
      setDescription(editingTx.description);
      setDate(editingTx.date);
      setCategory(editingTx.category);
    } else {
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [editingTx]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !description || !date || !category) {
      showToast("Please fill all fields", "error");
      return;
    }

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      showToast("Please enter a valid amount", "error");
      return;
    }

    const tx = {
      id: editingTx ? editingTx.id : Date.now(),
      type,
      amount: type === "expense" ? -numericAmount : numericAmount,
      description,
      date,
      category
    };

    if (editingTx) {
      dispatch({ type: "EDIT_TRANSACTION", payload: tx });
      showToast("Transaction updated successfully", "success");
    } else {
      dispatch({ type: "ADD_TRANSACTION", payload: tx });
      showToast("Transaction added successfully", "success");
    }
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-3xl transition-opacity animate-fade-in" onClick={onClose}>
      <div className="bg-slate-900 border border-white/5 rounded-[32px] p-6 md:p-10 w-full max-w-lg shadow-2xl shadow-indigo-500/10 transition-transform scale-100" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6 md:mb-10">
          <div>
            <h3 className="text-3xl font-black font-heading tracking-tighter text-indigo-400">
               {editingTx ? "REFINE" : "RESERVE"}
               <span className="text-white"> LEDGER</span>
            </h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Transaction Identity Engine</p>
          </div>
          <button onClick={onClose} className="p-3 bg-slate-800/50 hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 rounded-2xl transition-all">
             <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Type Toggle Switch */}
          <div className="bg-slate-950 p-2 rounded-2xl flex gap-2 border border-white/5 shadow-inner">
            <button 
              type="button" 
              className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl font-bold transition-all duration-300 ${type === 'income' ? 'bg-indigo-500 text-white shadow-xl shadow-indigo-500/20' : 'text-slate-500 hover:text-slate-400 hover:bg-white/5'}`}
              onClick={() => setType('income')}
            >
              <ArrowUpRight size={18} /> Credits
            </button>
            <button 
              type="button" 
              className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl font-bold transition-all duration-300 ${type === 'expense' ? 'bg-rose-500 text-white shadow-xl shadow-rose-500/20' : 'text-slate-500 hover:text-slate-400 hover:bg-white/5'}`}
              onClick={() => setType('expense')}
            >
              <ArrowDownRight size={18} /> Debits
            </button>
          </div>

          <div className="space-y-6">
            <div className="relative group">
               <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Magnitude (₹)</label>
               <input 
                 type="number" 
                 className="w-full bg-slate-950 border border-white/5 hover:border-white/10 rounded-2xl p-5 text-xl font-black font-heading focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-100 placeholder:text-slate-800 tracking-tight" 
                 placeholder="0.00"
                 value={amount}
                 onChange={(e) => setAmount(e.target.value)}
                 step="0.01"
                 min="0"
               />
            </div>

            <div className="relative">
               <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Narrative</label>
               <input 
                 type="text" 
                 className="w-full bg-slate-900 border border-white/5 hover:border-white/10 rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-200 placeholder:text-slate-700" 
                 placeholder="Short description of event"
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
               />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Event Date</label>
                <input 
                  type="date" 
                  className="w-full bg-slate-900 border border-white/5 hover:border-white/10 rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-200" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="relative">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block ml-1">Tag Group</label>
                <select 
                  className="w-full bg-slate-900 border border-white/5 hover:border-white/10 rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-200 cursor-pointer appearance-none"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 flex gap-4">
             <button type="button" onClick={onClose} className="flex-1 py-4 text-slate-500 font-bold hover:text-slate-300 transition-colors bg-white/5 rounded-2xl">Abort</button>
             <button type="submit" className="flex-[2] py-4 bg-indigo-500 text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-2xl shadow-indigo-500/30 hover:bg-indigo-600 transition-all active:scale-[0.98]">
                Execute Save
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}
