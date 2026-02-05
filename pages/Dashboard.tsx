
import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const Dashboard: React.FC = () => {
  const { transactions, profile, categories, goals } = useFinance();

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const categoryData = categories
    .filter(c => c.type === 'expense')
    .map(c => {
      const amount = transactions
        .filter(t => t.category === c.name && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      return { name: c.name, value: amount, color: c.color };
    })
    .filter(d => d.value > 0);

  const recentTransactions = transactions.slice(0, 5);

  const getInsights = () => {
    const insights = [];

    // Insight 1: Savings Rate
    const savingsRate = profile.monthlyIncome > 0 ? ((profile.monthlyIncome - totalExpense) / profile.monthlyIncome) * 100 : 0;
    if (savingsRate > 30) {
      insights.push({ title: 'Pro Saver', text: `Saving ${Math.round(savingsRate)}% of income. Excellent!`, icon: '🌟', color: 'text-emerald-400' });
    } else if (savingsRate < 10 && savingsRate > 0) {
      insights.push({ title: 'Efficiency Alert', text: 'Low savings detected. Review non-essentials.', icon: '⚖️', color: 'text-amber-400' });
    }

    // Insight 2: Category Heavy
    const highestCategory = [...categoryData].sort((a, b) => b.value - a.value)[0];
    if (highestCategory && highestCategory.value > totalIncome * 0.4) {
      insights.push({ title: 'Category Drift', text: `${highestCategory.name} is consuming 40%+ of income.`, icon: '⚠️', color: 'text-rose-400' });
    }

    // Insight 3: Goal Proximity
    const closeGoal = goals.find(g => (g.targetAmount - g.currentAmount) < (g.targetAmount * 0.1) && g.currentAmount < g.targetAmount);
    if (closeGoal) {
      insights.push({ title: 'Goal Within Reach', text: `${closeGoal.name} is almost complete!`, icon: '🏁', color: 'text-indigo-400' });
    }

    // Default insight if none above
    if (insights.length === 0) {
      insights.push({ title: 'Consistency is Key', text: 'Keep tracking to unlock deeper insights.', icon: '📈', color: 'text-slate-400' });
    }

    return insights;
  };

  const insights = getInsights();

  return (
    <div className="space-y-10 animate-fade-in pb-20">
      {/* Dynamic Header Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Balance"
          value={balance}
          currency={profile.currency}
          trend="+12.5%"
          trendType="up"
          gradient="from-accent-primary to-accent-secondary"
          delay="0s"
          isPrimary={true}
        />
        <StatCard
          label="Monthly Income"
          value={totalIncome}
          currency={profile.currency}
          trend="+8.2%"
          trendType="up"
          gradient="from-emerald-500 to-teal-600"
          delay="0.1s"
        />
        <StatCard
          label="Monthly Expenses"
          value={totalExpense}
          currency={profile.currency}
          trend="-2.4%"
          trendType="down"
          gradient="from-rose-500 to-orange-600"
          delay="0.2s"
        />
        <StatCard
          label="Current Savings"
          value={Math.max(0, profile.monthlyIncome - totalExpense)}
          currency={profile.currency}
          trend="Stable"
          trendType="neutral"
          gradient="from-amber-400 to-orange-500"
          delay="0.3s"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Analytics Hub */}
        <div className="lg:col-span-2 space-y-10">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="text-6xl">📊</div>
            </div>
            <h3 className="text-xl font-black text-white mb-8 tracking-tight flex items-center gap-3">
              <span className="w-2 h-6 bg-accent rounded-full shadow-accent"></span>
              Where your money goes
            </h3>
            {categoryData.length > 0 ? (
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 700 }}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.05)', radius: 12 }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="glass-card p-4 rounded-2xl border border-white/20 shadow-2xl">
                              <p className="text-xs font-black text-slate-400 uppercase mb-1">{payload[0].payload.name}</p>
                              <p className="text-xl font-black text-white">{profile.currency}{payload[0].value?.toLocaleString()}</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="value" radius={[12, 12, 12, 12]} barSize={40}>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[350px] flex flex-col items-center justify-center text-slate-500 gap-4">
                <div className="text-6xl opacity-20">🌫️</div>
                <p className="font-bold tracking-widest uppercase text-xs">Awaiting Data Streams...</p>
              </div>
            )}
          </div>

          <div className="glass-card p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                <span className="w-2 h-6 bg-rose-500 rounded-full"></span>
                Recent Transactions
              </h3>
              <button className="text-xs font-black text-indigo-400 uppercase tracking-widest hover:text-indigo-300 transition-colors">View All</button>
            </div>
            <div className="space-y-4">
              {recentTransactions.length > 0 ? (
                recentTransactions.map((t, idx) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between p-5 rounded-[2rem] bg-white/5 border border-white/5 hover:border-white/10 transition-all group/item hover:bg-white/10 animate-fade-in"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                        }`}>
                        {t.type === 'income' ? '↓' : '↑'}
                      </div>
                      <div>
                        <p className="font-black text-white leading-tight">{t.category}</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-black ${t.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                        {t.type === 'income' ? '+' : '-'}{profile.currency}{t.amount.toLocaleString()}
                      </p>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{t.paymentMethod}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 border-2 border-dashed border-white/5 rounded-[2rem] flex flex-col items-center justify-center gap-4">
                  <div className="text-4xl opacity-20">📒</div>
                  <p className="font-bold text-slate-500 uppercase text-xs tracking-[0.2em]">Transaction log is empty</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Global Wealth Metrics */}
        <div className="space-y-10">
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-600/20 blur-[60px] rounded-full"></div>
            <h3 className="text-xl font-black text-white mb-8 tracking-tight">Spending Categories</h3>
            <div className="flex justify-center h-[240px] relative">
              {categoryData.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        innerRadius={75}
                        outerRadius={100}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Active</span>
                    <span className="text-2xl font-black text-white">{categoryData.length}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Tags</span>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center text-slate-600 font-bold uppercase text-xs tracking-widest italic">No Diversification.</div>
              )}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {categoryData.slice(0, 4).map(c => (
                <div key={c.name} className="p-3 bg-white/5 rounded-2xl flex flex-col gap-1 border border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }}></span>
                    <span className="text-[10px] font-black text-slate-400 uppercase truncate">{c.name}</span>
                  </div>
                  <span className="font-black text-white text-sm">{profile.currency}{c.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-card p-8 rounded-[2.5rem] border border-white/10 shadow-2xl text-white overflow-hidden">
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="font-black text-xs uppercase tracking-[0.2em] text-accent">Monthly Budget</h4>
                  <div className="text-2xl">💰</div>
                </div>
                <p className="text-4xl font-black mb-2 tracking-tighter">
                  {Math.round((totalExpense / (profile.monthlyIncome || 1)) * 100)}% Used
                </p>
                <p className="text-xs font-bold text-slate-400 leading-relaxed mb-6">
                  Percentage of your monthly income spent so far.
                </p>
                <div className="w-full bg-white/5 rounded-full h-3 mb-4 overflow-hidden p-[2px] border border-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary transition-all duration-1000 shadow-accent"
                    style={{ width: `${Math.min(100, (totalExpense / (profile.monthlyIncome || 1)) * 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <span>Min Consumption</span>
                  <span className="text-white">{profile.currency}{profile.monthlyIncome?.toLocaleString()} Max</span>
                </div>
              </div>
            </div>
          </div>

          {/* Smart Advisor Section */}
          <div className="glass-card p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-rose-500/10 blur-[50px] rounded-full"></div>
            <h3 className="text-xl font-black text-white mb-8 tracking-tight flex items-center gap-3">
              <span className="w-2 h-6 bg-accent rounded-full shadow-accent"></span>
              Smart Advisor
            </h3>
            <div className="space-y-4">
              {insights.map((insight, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group/insight animate-fade-in"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-2xl pt-1">{insight.icon}</div>
                    <div>
                      <h4 className={`text-xs font-black uppercase tracking-widest ${insight.color}`}>{insight.title}</h4>
                      <p className="text-sm font-bold text-slate-400 leading-tight mt-1">{insight.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, currency, trend, trendType, gradient, delay, isPrimary }: any) => {
  return (
    <div
      className={`glass-card p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-500 animate-fade-in ${isPrimary ? 'ring-1 ring-white/10' : ''}`}
      style={{ animationDelay: delay }}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-20 blur-[40px] transition-opacity duration-700 ${isPrimary ? 'bg-accent shadow-accent' : `bg-gradient-to-br ${gradient}`}`}></div>

      <div className="relative z-10 flex justify-between items-start mb-6">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{label}</p>
        <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter ${trendType === 'up' ? 'bg-emerald-500/20 text-emerald-400' : trendType === 'down' ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-500/20 text-slate-400'
          }`}>
          {trend}
        </span>
      </div>

      <div className="relative z-10 flex flex-col">
        <h4 className="text-3xl font-black text-white tracking-tighter">
          {currency}{value.toLocaleString()}
        </h4>
        <div className="flex items-center gap-1 mt-2">
          <div className={`w-1 h-3 rounded-full ${isPrimary ? 'bg-accent shadow-accent' : `bg-gradient-to-b ${gradient}`}`}></div>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Real-time valuation</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
