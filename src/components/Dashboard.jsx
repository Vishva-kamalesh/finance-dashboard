import React, { useMemo } from "react";
import { useFinance } from "../context/FinanceContext";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip, PieChart, Pie, Cell, CartesianGrid } from "recharts";
import { monthlyData, CATEGORY_COLORS } from "../data/mockData";

const Card = ({ title, value, color, icon: Icon, subtitle, iconClass }) => (
  <div className="glass-card p-6 flex flex-col justify-between h-44 hover:translate-y-[-4px] transition-all duration-300 dark:bg-white/5 bg-white border-slate-200 dark:border-white/5 shadow-sm dark:shadow-xl">
    <div className="flex justify-between items-start">
      <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase">{title}</span>
      <div className={`p-3 rounded-2xl ${iconClass}`}>
        <Icon size={24} />
      </div>
    </div>
    <div>
      <h2 className={`text-4xl font-bold font-heading mt-2 ${color}`}>{value < 0 ? '-' : ''}₹{Math.abs(value).toLocaleString()}</h2>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 font-medium">{subtitle}</p>
    </div>
  </div>
);

export default function Dashboard() {
  const { totalIncome, totalExpense, totalBalance, filteredTransactions } = useFinance();

  const expensesByCategory = useMemo(() => {
    const expenses = filteredTransactions.filter(t => t.type === "expense");
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Math.abs(curr.amount);
      return acc;
    }, {});
    
    return Object.keys(grouped)
      .map(key => ({ name: key, value: grouped[key] }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  const topCategory = expensesByCategory.length > 0 ? expensesByCategory[0] : null;
  const SavingsRate = totalIncome > 0 ? ((totalBalance / totalIncome) * 100).toFixed(1) : 0;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-4 bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-white/5 shadow-2xl backdrop-blur-md">
          <p className="text-slate-500 dark:text-slate-400 font-black mb-2 text-[10px] uppercase tracking-widest">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-3 py-1">
              <div className="w-2 h-2 rounded-full shadow-sm" style={{ background: entry.color }} />
              <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                {entry.name}: <span className={entry.name === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>₹{entry.value.toLocaleString()}</span>
              </p>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card 
          title="Total Balance" 
          value={totalBalance} 
          color="text-indigo-400" 
          icon={Wallet} 
          iconClass="bg-indigo-500/10 text-indigo-400"
          subtitle="Available across all accounts"
        />
        <Card 
          title="Total Income" 
          value={totalIncome} 
          color="text-emerald-400" 
          icon={TrendingUp} 
          iconClass="bg-emerald-500/10 text-emerald-400"
          subtitle={`${filteredTransactions.filter(t => t.type === "income").length} credit transactions this month`}
        />
        <Card 
          title="Total Expenses" 
          value={totalExpense} 
          color="text-rose-400" 
          icon={TrendingDown} 
          iconClass="bg-rose-500/10 text-rose-400"
          subtitle={`${filteredTransactions.filter(t => t.type === "expense").length} debit transactions this month`}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Line Chart */}
        <div className="lg:col-span-2 glass-card p-6 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5">
          <div className="flex justify-between items-center mb-8 transition-colors">
            <div>
              <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-slate-100 transition-colors">Financial Trend</h3>
              <p className="text-sm text-slate-500">Income vs Expenses Analysis</p>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm" />
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-tighter transition-colors">Income</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500 shadow-sm" />
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-tighter transition-colors">Expenses</span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }} tickFormatter={(val) => `₹${val/1000}k`} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorIncome)" animationDuration={1500} />
                <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={4} fillOpacity={1} fill="url(#colorExpense)" animationDuration={1800} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart Card */}
        <div className="glass-card p-6 flex flex-col justify-between bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 transition-colors">
          <div>
            <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-slate-100 transition-colors">Category Mix</h3>
            <p className="text-sm text-slate-500 mb-6 font-medium">Spending distribution</p>
          </div>
          
          <div className="flex-1 min-h-[300px] flex flex-col">
            {expensesByCategory.length > 0 ? (
              <>
                <div className="h-48 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expensesByCategory}
                        innerRadius={65}
                        outerRadius={85}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        {expensesByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || "#94a3b8"} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">₹{totalExpense > 1000 ? `${(totalExpense/1000).toFixed(1)}k` : totalExpense}</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Total Spent</span>
                  </div>
                </div>
                <div className="mt-8 space-y-3 overflow-y-auto max-h-48 pr-2">
                  {expensesByCategory.slice(0, 5).map((category, idx) => (
                    <div key={idx} className="flex items-center justify-between group cursor-default">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full ring-4 ring-slate-100 dark:ring-white/5" style={{ background: CATEGORY_COLORS[category.name] || "#94a3b8" }} />
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-slate-200 transition-colors">{category.name}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors">
                        {((category.value / totalExpense) * 100).toFixed(0)}%
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center opacity-40">
                <span className="text-4xl mb-2">📉</span>
                <p className="text-xs font-bold uppercase tracking-tighter">No expense insights</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-amber-500/50 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">🍔</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">Top Spending</span>
          </div>
          <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">{topCategory?.name || 'No data'}</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">You spend most on food. Consistently high over the last 30 days.</p>
        </div>
        
        <div className="glass-card p-6 border-l-4 border-l-indigo-500/50 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">🚀</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">Savings Health</span>
          </div>
          <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">{SavingsRate}% Saved</h4>
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-4 overflow-hidden shadow-inner">
             <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{ width: `${Math.min(SavingsRate, 100)}%` }} />
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-emerald-500/50 bg-white dark:bg-white/5 border-slate-200 dark:border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">✨</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">Quick Insight</span>
          </div>
          <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">Expenses down by 18%</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">Amazing job! You managed to keep your non-essential spending low this week.</p>
        </div>
      </div>
    </div>
  );
}
