import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  ChartPie, 
  Settings, 
  ShieldCheck, 
  Eye, 
  LogOut,
  ChevronLeft,
  PieChart
} from "lucide-react";

export default function Sidebar({ mobileOpen, setMobileOpen, onLogout }) {
  const { state, dispatch } = useFinance();
  const [activeTab, setActiveTab] = useState("dashboard");

  const toggleRole = () => {
    const newRole = state.role === "admin" ? "viewer" : "admin";
    dispatch({ type: "SET_ROLE", payload: newRole });
  };

  const navItems = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "transactions", label: "Ledger", icon: ArrowRightLeft },
    { id: "reports", label: "Analytics", icon: PieChart },
  ];

  const handleNav = (id) => {
    setActiveTab(id);
    window.location.hash = id;
    setMobileOpen(false);
  };

  return (
    <>
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-white/5 flex flex-col transform transition-all duration-500 ease-in-out md:translate-x-0 md:static ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Sidebar Header */}
        <div className="p-8 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/20 font-black italic">FF</div>
              <span className="text-xl font-black font-heading tracking-tighter text-slate-900 dark:text-white transition-colors">FINFLOW</span>
           </div>
           <button onClick={() => setMobileOpen(false)} className="md:hidden p-2 text-slate-500 hover:text-white transition-colors">
              <ChevronLeft size={20} />
           </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <p className="px-4 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-4 mt-2">Personal Hub</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button 
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all group ${isActive ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20" : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"}`}
              >
                <Icon size={20} className={`${isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"} transition-colors`} />
                <span className="text-sm tracking-tight">{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />}
              </button>
            );
          })}

          <p className="px-4 text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] mb-4 mt-8 transition-colors">Configuration</p>
          <button 
            onClick={() => handleNav("settings")}
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all group ${activeTab === "settings" ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20" : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"}`}
          >
            <Settings size={20} className={`${activeTab === "settings" ? "text-white" : "text-slate-400 group-hover:text-amber-500"} transition-colors`} />
            <span className="text-sm tracking-tight">Settings</span>
          </button>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-6 space-y-4">
          <div 
            onClick={toggleRole}
            className="glass-card p-4 bg-slate-50 dark:bg-white/[0.02] border-slate-200 dark:border-white/5 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 cursor-pointer flex items-center gap-4 group transition-colors"
          >
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${state.role === 'admin' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>
              {state.role === 'admin' ? <ShieldCheck size={20} /> : <Eye size={20} />}
            </div>
            <div className="flex-1">
               <p className="text-xs font-bold text-slate-900 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{state.role === 'admin' ? 'Admin Access' : 'Viewer Only'}</p>
               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{state.role} mode active</p>
            </div>
          </div>
          
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/5 transition-all group"
          >
            <LogOut size={20} className="text-slate-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
            <span className="text-sm tracking-tight">Sign Out</span>
          </button>
        </div>
      </aside>
      
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm md:hidden transition-opacity" 
          onClick={() => setMobileOpen(false)} 
        />
      )}
    </>
  );
}
