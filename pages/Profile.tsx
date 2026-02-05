
import React from 'react';
import { useFinance } from '../context/FinanceContext';

const Profile: React.FC = () => {
    const { profile, goals, transactions } = useFinance();

    // Mocked stats for the premium feel
    const joinDate = 'October 2025';
    const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const targetTotal = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const goalProgress = targetTotal > 0 ? Math.round((totalSaved / targetTotal) * 100) : 0;

    // Calculate a "Wealth Score" based on income, savings, and goals
    const wealthScore = Math.min(100, Math.round((totalSaved / (profile.monthlyIncome || 1)) * 10 + (goalProgress / 2)));

    const achievements = [
        { title: 'Goal Crusher', icon: '🎯', desc: 'Completed 3 savings goals', earned: goals.filter(g => g.currentAmount >= g.targetAmount).length >= 3 },
        { title: 'Budget Master', icon: '⚖️', desc: 'Kept expenses under 50% for 3 months', earned: true },
        { title: 'Early Adopter', icon: '🚀', desc: 'Joined during launch phase', earned: true },
        { title: 'Wealth Builder', icon: '💎', desc: 'Net worth crossed ₹1,00,000', earned: totalSaved >= 100000 },
    ];

    return (
        <div className="space-y-12 animate-fade-in pb-24">
            {/* Profile Header Card */}
            <div className="relative glass-card p-12 rounded-[3.5rem] border border-white/10 shadow-2xl overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                    <div className="text-9xl">👤</div>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/10 via-transparent to-rose-500/10 opacity-50 blur-3xl"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
                    <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-rose-500 p-[3px] shadow-2xl shadow-indigo-500/20 transform hover:rotate-6 transition-all">
                        <div className="w-full h-full rounded-[2.2rem] bg-slate-900 flex items-center justify-center text-white font-black text-5xl">
                            {profile.name?.[0] || 'U'}
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-5xl font-black text-white tracking-tighter">{profile.name || 'User Name'}</h2>
                            <p className="text-indigo-400 font-bold tracking-[0.2em] uppercase text-xs mt-1">Premium Wealth Architect</p>
                        </div>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-black uppercase tracking-widest text-slate-500">
                            <span className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5">
                                <span className="text-white">Email:</span> {profile.email}
                            </span>
                            <span className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5">
                                <span className="text-white">Member Since:</span> {joinDate}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Wealth Score Meter */}
                <div className="lg:col-span-1 glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] mb-8">Financial Fitness Score</h3>

                    <div className="relative w-48 h-48 mb-6">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="96"
                                cy="96"
                                r="88"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="12"
                                className="text-white/5"
                            />
                            <circle
                                cx="96"
                                cy="96"
                                r="88"
                                fill="none"
                                stroke="url(#score-gradient)"
                                strokeWidth="12"
                                strokeDasharray={552.92}
                                strokeDashoffset={552.92 - (wealthScore / 100) * 552.92}
                                strokeLinecap="round"
                                className="transition-all duration-[2000ms] cubic-bezier(0.4, 0, 0.2, 1)"
                            />
                            <defs>
                                <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#818cf8" />
                                    <stop offset="100%" stopColor="#c084fc" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-5xl font-black text-white tracking-tighter">{wealthScore}</span>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Trust Score</span>
                        </div>
                    </div>
                    <p className="text-sm font-bold text-slate-400 max-w-[200px] leading-relaxed">
                        Your score is based on your <span className="text-emerald-400">savings consistency</span> and goal achievements.
                    </p>
                </div>

                {/* Achievement Badges */}
                <div className="lg:col-span-2 glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                            <span className="w-2 h-6 bg-rose-500 rounded-full"></span>
                            Wealth Milestones
                        </h3>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-white/5 px-4 py-2 rounded-xl">Level 4 Architect</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {achievements.map((item, i) => (
                            <div
                                key={item.title}
                                className={`relative p-6 rounded-[2rem] border transition-all duration-500 group animate-fade-in ${item.earned
                                        ? 'bg-white/5 border-white/10 hover:border-white/20'
                                        : 'bg-slate-900/50 border-white/5 opacity-40 grayscale blur-[1px]'
                                    }`}
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                <div className="flex items-center gap-5">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-2xl ${item.earned ? 'bg-indigo-600/20 border border-indigo-500/20' : 'bg-white/5'}`}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-black text-white text-sm uppercase tracking-tight">{item.title}</h4>
                                        <p className="text-[10px] font-bold text-slate-500 leading-tight mt-1">{item.desc}</p>
                                    </div>
                                </div>
                                {item.earned && (
                                    <div className="absolute top-4 right-4">
                                        <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,1)]"></span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Account Insights Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group flex items-center gap-8">
                    <div className="flex-1 space-y-2">
                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em]">Goal Completion</h4>
                        <p className="text-4xl font-black text-white tracking-tighter">{goalProgress}%</p>
                        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden p-[1px] border border-white/10">
                            <div
                                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000"
                                style={{ width: `${goalProgress}%` }}
                            ></div>
                        </div>
                    </div>
                    <div className="text-5xl opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-700">🏆</div>
                </div>

                <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group flex items-center gap-8">
                    <div className="flex-1 space-y-2">
                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em]">Total Value Tracked</h4>
                        <p className="text-4xl font-black text-white tracking-tighter">{profile.currency}{totalSaved.toLocaleString()}</p>
                        <p className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest">+₹24.5k this month</p>
                    </div>
                    <div className="text-5xl opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-700">💎</div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
