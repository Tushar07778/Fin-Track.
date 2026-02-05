
import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const Analytics: React.FC = () => {
    const { transactions, profile } = useFinance();

    // Aggregate by Month for Line Chart
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();

    const monthlyData = months.map((month, index) => {
        const expenses = transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === index && new Date(t.date).getFullYear() === currentYear)
            .reduce((sum, t) => sum + t.amount, 0);
        const income = transactions
            .filter(t => t.type === 'income' && new Date(t.date).getMonth() === index && new Date(t.date).getFullYear() === currentYear)
            .reduce((sum, t) => sum + t.amount, 0);
        return { name: month, income, expenses };
    });

    // Payment Method Breakdown
    const methods = ['UPI (PhonePe/GPay)', 'Cash', 'Credit Card', 'Debit Card', 'Net Banking'];
    const methodData = methods.map(m => {
        const value = transactions
            .filter(t => t.paymentMethod === m)
            .reduce((sum, t) => sum + t.amount, 0);
        return { name: m, value };
    }).filter(d => d.value > 0);

    const COLORS = ['#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6'];

    return (
        <div className="space-y-10 animate-fade-in pb-24">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">Money Insights</h2>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mt-1">Take a closer look at your finances</p>
                </div>
                <div className="flex gap-4">
                    <div className="glass-card px-6 py-3 rounded-2xl border border-white/5 flex flex-col items-center">
                        <span className="text-[10px] font-black text-slate-500 uppercase">Year</span>
                        <span className="text-lg font-black text-white">{currentYear}</span>
                    </div>
                </div>
            </div>

            {/* Main Trend Chart */}
            <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <div className="text-6xl">📈</div>
                </div>
                <div className="mb-10">
                    <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                        <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                        Income vs Expenses
                    </h3>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">How your money moved this year</p>
                </div>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: '#64748b', fontWeight: 800 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: '#64748b', fontWeight: 800 }}
                                tickFormatter={(value) => `${profile.currency}${value > 1000 ? value / 1000 + 'k' : value}`}
                            />
                            <Tooltip
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="glass-card p-6 rounded-[2rem] border border-white/20 shadow-2xl space-y-3">
                                                <p className="text-sm font-black text-white uppercase tracking-widest border-b border-white/10 pb-2">{payload[0].payload.name} Analysis</p>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] font-black text-emerald-400 uppercase">Inflow</p>
                                                    <p className="text-xl font-black text-white">{profile.currency}{payload[1].value?.toLocaleString()}</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] font-black text-rose-400 uppercase">Outflow</p>
                                                    <p className="text-xl font-black text-white">{profile.currency}{payload[0].value?.toLocaleString()}</p>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="expenses"
                                stroke="#f43f5e"
                                strokeWidth={5}
                                dot={{ fill: '#f43f5e', strokeWidth: 2, r: 6, stroke: '#0f172a' }}
                                activeDot={{ r: 8, strokeWidth: 0 }}
                                animationDuration={2000}
                            />
                            <Line
                                type="monotone"
                                dataKey="income"
                                stroke="#10b981"
                                strokeWidth={5}
                                dot={{ fill: '#10b981', strokeWidth: 2, r: 6, stroke: '#0f172a' }}
                                activeDot={{ r: 8, strokeWidth: 0 }}
                                animationDuration={2000}
                                animationBegin={500}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Method Distribution */}
                <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                    <h3 className="text-xl font-black text-white mb-8 tracking-tight flex items-center gap-3">
                        <span className="w-2 h-6 bg-amber-500 rounded-full"></span>
                        Payment Methods
                    </h3>
                    <div className="h-[300px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={methodData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={110}
                                    paddingAngle={10}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {methodData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Aggregate</span>
                            <span className="text-2xl font-black text-white">{methodData.length}</span>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Methods</span>
                        </div>
                    </div>
                    <div className="mt-8 grid grid-cols-2 gap-4">
                        {methodData.map((d, i) => (
                            <div key={d.name} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
                                <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.3)]" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                <div className="min-w-0">
                                    <p className="text-[9px] font-black text-slate-500 uppercase truncate">{d.name}</p>
                                    <p className="text-sm font-black text-white">{profile.currency}{d.value.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Intelligence Report */}
                <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl flex flex-col justify-center text-center relative overflow-hidden">
                    <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500/10 to-rose-500/10 opacity-50 blur-3xl"></div>
                    <div className="relative z-10 space-y-6">
                        <div className="w-20 h-20 bg-indigo-600/20 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-2xl border border-indigo-500/20">
                            💡
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-2xl font-black text-white tracking-tight">Personal Insight</h4>
                            <p className="text-sm font-bold text-slate-400 max-w-xs mx-auto leading-relaxed">
                                Your spending on <span className="text-white">Investments</span> has increased by <span className="text-emerald-400 font-black">15%</span> this cycle—great job on saving!
                            </p>
                        </div>
                        <div className="pt-4">
                            <button className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all">
                                Download Report
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
