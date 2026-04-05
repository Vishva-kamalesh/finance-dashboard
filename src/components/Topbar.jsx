import React, { useEffect, useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { Search, Bell, Menu, User, ShieldCheck, Eye, Sun, Moon } from "lucide-react";

export default function Topbar({ setMobileOpen }) {
  const { state, dispatch } = useFinance();
  const [greeting, setGreeting] = useState("");
  const [showProfileDetails, setShowProfileDetails] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: "Quantum Sync Successful", time: "2m ago", type: "success", msg: "Main ledger has been synchronized." },
    { id: 2, title: "Anomaly Detected", time: "15m ago", type: "alert", msg: "Unexpected expense in Entertainment." },
    { id: 3, title: "Insight Ready", time: "1h ago", type: "info", msg: "Your monthly savings rate increased by 4%." }
  ];

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  const toggleRole = () => {
    const newRole = state.role === "admin" ? "viewer" : "admin";
    dispatch({ type: "SET_ROLE", payload: newRole });
  };

  const toggleDarkMode = () => {
    dispatch({ type: "TOGGLE_DARK_MODE" });
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/70 backdrop-blur-3xl border-b border-slate-200 dark:border-white/5 py-3 px-4 md:px-8 flex items-center justify-between transition-colors duration-500">
      {/* Top Left: Logo and Greeting */}
      <div className="flex items-center gap-6">
        <button 
          className="p-2 md:hidden hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl text-slate-500 dark:text-slate-400 transition-colors"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={24} />
        </button>
        <div className="hidden md:block">
           <h2 className="text-xl font-black font-heading tracking-tighter text-indigo-600 dark:text-indigo-400">FINFLOW</h2>
           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-tight">Insight Engine</p>
        </div>
        <div className="h-6 w-px bg-slate-200 dark:bg-white/5 hidden md:block mx-1" />
        <div className="hidden sm:block">
           <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{greeting}, {state.role === "admin" ? "Admin" : "Viewer"} 👋</h4>
           <p className="text-xs text-slate-500 font-medium tracking-tight">Your financial health is stable.</p>
        </div>
      </div>

      {/* Top Center: Search (Visible on large screens) */}
      <div className="hidden lg:flex flex-1 max-w-md mx-8 relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none" />
        <input 
          type="text" 
          placeholder="Jump to transaction or report..." 
          className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 rounded-2xl py-2.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:focus:border-indigo-500 transition-all outline-none text-slate-900 dark:text-slate-200" 
          value={state.filters.search}
          onChange={(e) => dispatch({ type: "SET_FILTER", payload: { search: e.target.value } })}
        />
      </div>

      {/* Top Right: Actions & Role Swapper */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleDarkMode}
          className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-all shadow-sm"
          title="Toggle Theme"
        >
           {state.darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div 
          onClick={toggleRole} 
          className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-2xl border cursor-pointer select-none transition-all duration-300 group ${state.role === 'admin' ? 'bg-indigo-500/10 border-indigo-500/20 active:scale-95 text-indigo-600 dark:text-indigo-400 shadow-xl shadow-indigo-500/5' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 active:scale-95 text-slate-500 dark:text-slate-400'}`}
        >
          {state.role === 'admin' ? <ShieldCheck size={16} /> : <Eye size={16} />}
          <span className="text-[11px] font-bold uppercase tracking-tighter">{state.role} MODE</span>
        </div>

        <div className="relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowProfileDetails(false); }}
            className={`p-2.5 border rounded-2xl transition-all relative group ${showNotifications ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/20' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10'}`}
          >
             <Bell size={18} className={showNotifications ? "" : "group-hover:rotate-12 transition-transform"} />
             {!showNotifications && <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse ring-2 ring-white dark:ring-slate-900" />}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 glass-card p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-2xl z-50 animate-fade-in flex flex-col gap-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-600 px-1">Alert Hub</span>
                <span className="text-[10px] font-black text-indigo-500 cursor-pointer hover:text-indigo-400">Clear protocols</span>
              </div>
              
              <div className="space-y-2">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-3 bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/5 rounded-2xl hover:border-indigo-500/20 transition-all cursor-pointer group">
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${notif.type === 'success' ? 'bg-emerald-500' : notif.type === 'alert' ? 'bg-rose-500' : 'bg-indigo-500'} shadow-xl`} />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-0.5">
                          <h6 className="text-[11px] font-black leading-none text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{notif.title}</h6>
                          <span className="text-[9px] font-bold text-slate-400 dark:text-slate-600 uppercase italic shrink-0 ml-2">{notif.time}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-500 font-medium leading-tight">{notif.msg}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button 
            onClick={() => setShowProfileDetails(!showProfileDetails)}
            className="w-10 h-10 bg-indigo-50/50 dark:bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 hover:bg-slate-200 dark:hover:bg-white/10 cursor-pointer transition-all shadow-sm active:scale-95"
          >
             <User size={18} />
          </button>

          {/* User Details Dropdown */}
          {showProfileDetails && (
            <div className="absolute right-0 mt-3 w-64 glass-card p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-2xl z-50 animate-fade-in ring-1 ring-black/5">
               <div className="flex flex-col items-center gap-3 text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
                     <User size={32} />
                  </div>
                  <div>
                    <h5 className="font-black text-slate-800 dark:text-white tracking-tight">{state.user.name}</h5>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">{state.role} MODE</p>
                  </div>
               </div>
               <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/50">
                  <div className="space-y-1 text-center">
                     <p className="text-[10px] text-slate-400 dark:text-slate-600 font-black uppercase tracking-[0.2em]">Primary Alias</p>
                     <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{state.user.email}</p>
                  </div>
                  <div className="space-y-1 text-center">
                     <p className="text-[10px] text-slate-400 dark:text-slate-600 font-black uppercase tracking-[0.2em]">Access Level</p>
                     <p className="text-sm font-black text-indigo-500 uppercase">{state.role}</p>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
