
import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { GoalIcon, PlusIcon } from '../components/Icons';

const Goals: React.FC = () => {
  const { goals, addGoal, deleteGoal, updateGoal, profile } = useFinance();
  const [isAdding, setIsAdding] = useState(false);

  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addGoal({
      name,
      targetAmount: parseFloat(target),
      currentAmount: parseFloat(current) || 0,
      deadline,
      color: `hsl(${Math.random() * 360}, 70%, 50%)`
    });
    setIsAdding(false);
    setName(''); setTarget(''); setCurrent(''); setDeadline('');
  };

  return (
    <div className="space-y-10 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter">Savings Goals</h2>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mt-1">Track your progress towards big purchases</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-white text-slate-900 px-8 py-4 rounded-[2rem] font-black flex items-center gap-3 hover:scale-105 transition-all shadow-2xl active:scale-95"
        >
          <PlusIcon /> {isAdding ? 'Close Form' : 'Add New Goal'}
        </button>
      </div>

      {isAdding && (
        <div className="glass-card p-10 rounded-[2.5rem] border border-white/10 shadow-2xl animate-in zoom-in-95 duration-300">
          <div className="mb-8">
            <h3 className="text-xl font-black text-white">Set Up Your Goal</h3>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Tell us what you're saving for and how much you need</p>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">What are you saving for?</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-bold"
                placeholder="e.g. New Macbook"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Target Amount ({profile.currency})</label>
              <input
                type="number"
                required
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-bold"
                placeholder="0.00"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">When do you need it?</label>
              <input
                type="date"
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-bold"
              />
            </div>
            <div className="flex gap-4">
              <button type="submit" className="flex-1 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20">Save Goal</button>
              <button type="button" onClick={() => setIsAdding(false)} className="px-6 glass-morphism text-slate-400 font-bold rounded-2xl hover:text-white transition-all">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {goals.map((goal, idx) => {
          const progress = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
          return (
            <div
              key={goal.id}
              className="glass-card p-8 rounded-[2.5rem] border border-white/10 shadow-2xl hover:border-white/20 transition-all group animate-fade-in relative overflow-hidden"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                <div className="text-6xl">💎</div>
              </div>

              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-white/5 border border-white/5 shadow-inner group-hover:border-white/10 transition-all">
                  <GoalIcon />
                </div>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 transition-all"
                  title="Remove Goal"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <h3 className="text-xl font-black text-white mb-1 tracking-tight">{goal.name}</h3>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-8">
                <svg className="w-3.5 h-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Target Date: {new Date(goal.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>

              <div className="flex justify-between items-end text-sm font-black mb-3">
                <span className="text-xl text-white tracking-tighter">{profile.currency}{goal.currentAmount.toLocaleString()}</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-black">/ {profile.currency}{goal.targetAmount.toLocaleString()}</span>
              </div>

              <div className="w-full bg-white/5 rounded-full h-3 mb-8 overflow-hidden p-[2px] border border-white/5">
                <div
                  className="h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                  style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${goal.color}, white)` }}
                ></div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => updateGoal(goal.id, { currentAmount: goal.currentAmount + 100 })}
                  className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/5 text-slate-300 font-black text-xs uppercase tracking-widest hover:bg-white/10 hover:text-white hover:border-white/10 transition-all active:scale-95"
                >
                  Add {profile.currency}100
                </button>
                <div className="w-12 h-14 rounded-2xl glass-morphism border border-white/5 flex items-center justify-center text-xs font-black text-white">
                  {Math.round(progress)}%
                </div>
              </div>
            </div>
          );
        })}

        {goals.length === 0 && !isAdding && (
          <div className="col-span-full py-32 glass-card rounded-[3rem] border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-6 opacity-30">
            <div className="text-6xl">✨</div>
            <div className="text-center">
              <p className="font-black text-white uppercase tracking-[0.3em] text-sm">No Goals Yet</p>
              <p className="text-xs font-bold text-slate-500 mt-2">Start by creating your first savings goal!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Goals;
