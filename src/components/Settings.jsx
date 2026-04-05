import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { User, Bell, Shield, Palette, Globe, Save, Loader2 } from "lucide-react";

export default function Settings() {
  const { state, dispatch } = useFinance();
  const [formData, setFormData] = useState({
    name: state.user.name,
    email: state.user.email
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Premium Simulated Save Delay
    setTimeout(() => {
      dispatch({ type: "SET_USER", payload: formData });
      setIsSaving(false);
      alert("Configuration Committed. Workspace synchronized.");
    }, 1200);
  };

  const sections = [
    {
      id: "profile",
      title: "Profile Management",
      icon: User,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
      fields: [
        { 
          label: "Display Name", 
          value: formData.name, 
          type: "text", 
          key: "name",
          onChange: (val) => setFormData(prev => ({ ...prev, name: val }))
        },
        { 
          label: "Email Address", 
          value: formData.email, 
          type: "email", 
          key: "email",
          onChange: (val) => setFormData(prev => ({ ...prev, email: val }))
        },
      ]
    },
    {
      id: "preferences",
      title: "System Preferences",
      icon: Palette,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      fields: [
        { label: "Currency", value: "INR (₹)", type: "select", options: ["INR (₹)", "USD ($)", "EUR (€)"] },
        { label: "Date Format", value: "DD/MM/YYYY", type: "select", options: ["DD/MM/YYYY", "MM/DD/YYYY"] },
      ]
    },
    {
      id: "security",
      title: "Security & Privacy",
      icon: Shield,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      fields: [
        { label: "Two-Factor Auth", value: "Enabled", type: "status" },
        { label: "Data Encryption", value: "Quantum-Safe", type: "status" },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-fade-in px-4">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter transition-colors">Core Settings</h2>
        <p className="text-sm text-slate-500 font-bold uppercase tracking-widest opacity-70">Workspace Intelligence Protocol</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {sections.map((section) => (
          <div key={section.id} className="glass-card bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 overflow-hidden transition-all duration-300 hover:border-indigo-500/30">
            <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${section.bg} ${section.color}`}>
                  <section.icon size={22} />
                </div>
                <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 tracking-tight transition-colors">{section.title}</h3>
              </div>
              <button className="text-[10px] font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-400">Settings Protocol</button>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.fields.map((field, idx) => (
                <div key={idx} className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-600 ml-1">{field.label}</label>
                  {field.type === "status" ? (
                    <div className="px-5 py-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-white/5 rounded-2xl text-slate-700 dark:text-slate-300 font-bold flex items-center gap-2 transition-colors">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-xl shadow-emerald-500/20" />
                       {field.value}
                    </div>
                  ) : field.type === "select" ? (
                    <select className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-white/5 rounded-2xl text-slate-700 dark:text-slate-300 font-bold outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none cursor-pointer transition-all">
                       {field.options?.map(opt => <option key={opt}>{opt}</option>)}
                    </select>
                  ) : (
                    <input 
                      type={field.type} 
                      value={field.value}
                      onChange={(e) => field.onChange?.(e.target.value)}
                      className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-white/5 rounded-2xl text-slate-700 dark:text-slate-300 font-bold outline-none focus:border-indigo-500 transition-all font-sans shadow-inner focus:bg-white dark:focus:bg-slate-900"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
         <button 
           onClick={handleSave}
           disabled={isSaving}
           className="flex items-center gap-3 px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-3xl shadow-2xl shadow-indigo-600/30 transition-all transform active:scale-95 uppercase tracking-tighter text-sm disabled:opacity-80 overflow-hidden relative group"
         >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            {isSaving ? (
              <Loader2 size={18} className="animate-spin relative z-10" />
            ) : (
              <Save size={18} className="relative z-10" />
            )}
            <span className="relative z-10">{isSaving ? "Synchronizing..." : "Commit Configuration"}</span>
         </button>
      </div>
    </div>
  );
}
