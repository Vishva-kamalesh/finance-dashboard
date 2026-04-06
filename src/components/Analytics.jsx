import React, { useMemo } from "react";
import { useFinance } from "../context/FinanceContext";
import { 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Calendar,
  BarChart3,
  PieChart as PieIcon,
  Activity,
  ArrowRight
} from "lucide-react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ChartTooltip, 
  Legend, 
  Cell,
  LineChart,
  Line
} from "recharts";
import { monthlyData, CATEGORY_COLORS } from "../data/mockData";

const MetricCard = ({ title, value, change, isPositive, extra }) => (
  <div className="glass-card p-6 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 shadow-sm dark:shadow-xl transition-all">
    <div className="flex justify-between items-start mb-4">
      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">{title}</h4>
      <div className={`px-2 py-0.5 rounded-md text-[10px] font-black ${isPositive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'}`}>
        {isPositive ? '+' : '-'}{change}%
      </div>
    </div>
    <div className="flex items-end gap-3 font-heading">
       <span className="text-3xl font-black text-slate-800 dark:text-slate-100">₹{value.toLocaleString()}</span>
    </div>
    <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-tight">{extra}</p>
  </div>
);

export default function Analytics() {
  const { filteredTransactions, totalIncome, totalExpense, totalBalance } = useFinance();

  const categoryDeepDive = useMemo(() => {
    const expenses = filteredTransactions.filter(t => t.type === "expense");
    const counts = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Math.abs(curr.amount);
      return acc;
    }, {});
    
    return Object.keys(counts).map(name => ({
      name,
      value: counts[name],
      fill: CATEGORY_COLORS[name] || "#6366f1"
    })).sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  const savingsRate = totalIncome > 0 ? ((totalBalance / totalIncome) * 100).toFixed(1) : 0;

  const handleExport = () => {
    if (filteredTransactions.length === 0) {
      alert("No data available to export.");
      return;
    }

    const BOM = "\uFEFF";
    const headers = ["Transaction Date", "Event Description", "Flow Category", "Transaction Type", "Value (INR)"];
    const csvRows = filteredTransactions.map(t => [
      t.date,
      `"${t.description.replace(/"/g, '""')}"`,
      t.category,
      t.type,
      t.amount
    ].join(","));

    const csvString = [headers.join(","), ...csvRows].join("\n");
    const blob = new Blob([BOM + csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `FinFlow_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      {/* Header with Search and Add Toggle */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black font-heading text-slate-900 dark:text-white tracking-tighter transition-colors">
             Intelligence <span className="text-indigo-600 dark:text-indigo-400">Hub</span>
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-medium italic">Deep dive into your financial flows and monthly habits</p>
        </div>
        <button 
          onClick={handleExport}
          className="group flex items-center gap-3 px-6 py-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-indigo-500/30 text-slate-600 dark:text-slate-300 font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-sm active:scale-95"
        >
          <Download size={16} className="group-hover:translate-y-0.5 transition-transform" /> 
          Generate Report
        </button>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Avg. Daily Spend" 
          value={Math.round(totalExpense / 30)} 
          change="4.2" 
          isPositive={false} 
          extra="vs. previous month"
        />
        <MetricCard 
          title="Retention Rate" 
          value={Math.round(totalBalance)} 
          change="12.5" 
          isPositive={true} 
          extra="Assets remaining"
        />
        <MetricCard 
          title="Forecasted Savings" 
          value={Math.round(totalBalance * 1.05)} 
          change="5.0" 
          isPositive={true} 
          extra="Projected for next month"
        />
         <MetricCard 
          title="Savings Performance" 
          value={Math.round(savingsRate)} 
          change="0.8" 
          isPositive={true} 
          extra="Percentage of income"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Spending Volume Distribution */}
         <div className="glass-card p-8 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 transition-colors">
            <div className="flex justify-between items-center mb-10">
               <div>
                  <h3 className="text-xl font-black font-heading text-slate-800 dark:text-slate-100 tracking-tight">Category Intensity</h3>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Resource allocation by Tag</p>
               </div>
               <BarChart3 size={20} className="text-indigo-500 opacity-50" />
            </div>
            <div className="h-80 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryDeepDive} layout="vertical" margin={{ left: 30, right: 30 }}>
                     <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                     <XAxis type="number" hide />
                     <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 10, fontWeight: 900 }} />
                     <ChartTooltip 
                        cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                             return (
                                <div className="glass-card p-3 bg-white dark:bg-slate-900 border-none shadow-2xl">
                                   <p className="text-[10px] font-black uppercase text-slate-500 mb-1">{payload[0].payload.name}</p>
                                   <p className="text-lg font-black text-indigo-500 font-heading">₹{payload[0].value.toLocaleString()}</p>
                                </div>
                             )
                          }
                          return null;
                        }}
                     />
                     <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                        {categoryDeepDive.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Efficiency Line Chart */}
         <div className="glass-card p-8 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 transition-colors">
            <div className="flex justify-between items-center mb-10">
               <div>
                  <h3 className="text-xl font-black font-heading text-slate-800 dark:text-slate-100 tracking-tight">Monthly Velocity</h3>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Cashflow Momentum Pulse</p>
               </div>
               <Activity size={20} className="text-emerald-500 opacity-50" />
            </div>
            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 10, fontWeight: 900 }} dy={10} />
                      <YAxis hide />
                      <ChartTooltip 
                         content={({ active, payload }) => {
                           if (active && payload && payload.length) {
                              return (
                                 <div className="glass-card p-4 bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-white/5 shadow-2xl backdrop-blur-md">
                                    <p className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 mb-3 tracking-widest border-b border-slate-100 dark:border-white/5 pb-2 transition-colors">{payload[0].payload.month}</p>
                                    <div className="space-y-2">
                                       <div className="flex justify-between items-center gap-8">
                                          <div className="flex items-center gap-2">
                                             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                             <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter transition-colors">Inflow</span>
                                          </div>
                                          <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 transition-colors">₹{payload[0].value.toLocaleString()}</span>
                                       </div>
                                       <div className="flex justify-between items-center gap-8">
                                          <div className="flex items-center gap-2">
                                             <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                             <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter transition-colors">Outflow</span>
                                          </div>
                                          <span className="text-xs font-black text-rose-600 dark:text-rose-400 transition-colors">₹{payload[1].value.toLocaleString()}</span>
                                       </div>
                                    </div>
                                 </div>
                              )
                           }
                           return null;
                         }}
                      />
                      <Line type="stepAfter" dataKey="income" stroke="#10b981" strokeWidth={4} dot={false} activeDot={{ r: 6, fill: '#10b981', strokeWidth: 0 }} />
                      <Line type="stepAfter" dataKey="expense" stroke="#f43f5e" strokeWidth={4} dot={false} activeDot={{ r: 6, fill: '#f43f5e', strokeWidth: 0 }} />
                   </LineChart>
                </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* Advanced Statistical Rows */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="glass-card p-8 bg-indigo-600 dark:bg-indigo-600 shadow-2xl shadow-indigo-500/20 text-white relative overflow-hidden group">
            <div className="relative z-10">
               <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Financial Status</span>
               <h3 className="text-4xl font-black font-heading mt-4 tracking-tighter italic">OPTIMIZED</h3>
               <p className="text-sm mt-4 opacity-80 leading-relaxed font-medium">Your current spending habits are 12% more efficient than last quarter. No immediate adjustment required.</p>
               <button className="mt-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest group/btn bg-white text-indigo-600 px-6 py-3 rounded-xl transition-all hover:pr-4 active:scale-95">
                  Full Audit <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
               </button>
            </div>
            <Activity size={180} className="absolute -right-12 -bottom-12 text-white/5 group-hover:text-white/10 transition-colors duration-700 -rotate-12" />
         </div>

         <div className="md:col-span-2 glass-card p-8 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 flex flex-col justify-between">
            <div className="flex items-center gap-6 mb-8">
               <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-[24px] flex items-center justify-center text-indigo-500 shadow-inner">
                  <PieIcon size={28} />
               </div>
               <div>
                  <h4 className="text-xl font-black font-heading text-slate-800 dark:text-slate-100 tracking-tight">Spending Concentration</h4>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Density of your financial outflow</p>
               </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {categoryDeepDive.slice(0, 4).map((cat, i) => (
                  <div key={i} className="space-y-2">
                     <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: cat.fill }} />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter truncate">{cat.name}</span>
                     </div>
                     <p className="text-2xl font-black font-heading text-slate-800 dark:text-slate-100 tracking-tighter">₹{(cat.value/1000).toFixed(1)}k</p>
                  </div>
               ))}
            </div>
            <div className="mt-10 pt-10 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
               <p className="text-xs text-slate-500 font-bold uppercase tracking-widest text-center md:text-left">Projected annual retention: <span className="text-emerald-500 ml-2">₹{(totalBalance*12/1000).toFixed(0)}k Assets</span></p>
               <div className="flex -space-x-3">
                  {[1,2,3,4].map(v => <div key={v} className="w-8 h-8 rounded-full border-4 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800" />)}
                  <div className="w-8 h-8 rounded-full border-4 border-white dark:border-slate-900 bg-indigo-500 text-[8px] flex items-center justify-center font-black">+2</div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
