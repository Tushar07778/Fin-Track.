
import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { CURRENCIES } from '../constants';

const Settings: React.FC = () => {
  const { profile, updateProfile, categories, addCategory, deleteCategory } = useFinance();

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateProfile({ currency: e.target.value });
  };

  const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateProfile({ monthlyIncome: parseFloat(e.target.value) || 0 });
  };

  const incomeCategories = categories.filter(c => c.type === 'income');
  const expenseCategories = categories.filter(c => c.type === 'expense');

  return (
    <div className="max-w-4xl space-y-10 pb-24 animate-fade-in shadow-2xl">
      <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group">
        <h3 className="text-xl font-black text-white mb-8 tracking-tight flex items-center gap-3">
          <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
          Profile Settings
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Your Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-bold"
              placeholder="Enter your name"
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Monthly Income ({profile.currency})</label>
            <input
              type="number"
              value={profile.monthlyIncome || ''}
              onChange={(e) => updateProfile({ monthlyIncome: parseFloat(e.target.value) || 0 })}
              className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-bold"
              placeholder="0.00"
            />
          </div>
        </div>
      </div>

      <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl">
        <h3 className="text-xl font-black text-white mb-8 tracking-tight flex items-center gap-3">
          <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
          Preferences
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Default Currency</label>
            <select
              value={profile.currency}
              onChange={(e) => updateProfile({ currency: e.target.value })}
              className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-bold"
            >
              {CURRENCIES.map(curr => (
                <option key={curr.code} value={curr.symbol} className="bg-slate-900">{curr.code} - {curr.symbol}</option>
              ))}
            </select>
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Visual Aura (Theme)</label>
            <div className="flex flex-wrap gap-4">
              {[
                { name: 'Midnight', color: '#6366f1', label: 'Indigo' },
                { name: 'Forest', color: '#10b981', label: 'Emerald' },
                { name: 'Sunset', color: '#fb7185', label: 'Rose' },
                { name: 'Amber', color: '#f59e0b', label: 'Gold' },
                { name: 'Electric', color: '#8b5cf6', label: 'Violet' },
              ].map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => updateProfile({ accentColor: theme.color })}
                  className={`group relative w-12 h-12 rounded-2xl transition-all duration-300 ${profile.accentColor === theme.color ? 'scale-110 shadow-lg shadow-white/10 ring-2 ring-white/20' : 'opacity-40 hover:opacity-100 hover:scale-105'
                    }`}
                  title={theme.label}
                  style={{ backgroundColor: theme.color }}
                >
                  {profile.accentColor === theme.color && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-xs">✓</span>
                  )}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-white/10 px-2 py-1 rounded text-[8px] font-black uppercase text-white whitespace-nowrap z-20 pointer-events-none">
                    {theme.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Management */}
      <div className="glass-card p-10 rounded-[3rem] border border-white/10 shadow-2xl space-y-10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
          <div className="text-6xl">📂</div>
        </div>
        <div className="border-b border-white/5 pb-6 flex justify-between items-center group/title">
          <div>
            <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
              <span className="w-2 h-6 bg-indigo-500 rounded-full group-hover/title:h-8 transition-all"></span>
              Income Categories
            </h3>
          </div>
          <button
            onClick={() => {
              const name = prompt('Enter new income category name:');
              if (name) addCategory({ name, type: 'income', color: '#10b981', icon: '💰' });
            }}
            className="px-6 py-2 rounded-xl bg-indigo-600/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all border border-indigo-600/20"
          >
            + Add Category
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {incomeCategories.map((c, idx) => (
            <CategoryCard key={c.id} category={c} onDelete={() => deleteCategory(c.id)} delay={`${idx * 0.05}s`} />
          ))}
        </div>

        <div className="border-b border-white/5 pb-6 pt-6 flex justify-between items-center group/title">
          <div>
            <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
              <span className="w-2 h-6 bg-rose-500 rounded-full group-hover/title:h-8 transition-all"></span>
              Expense Categories
            </h3>
          </div>
          <button
            onClick={() => {
              const name = prompt('Enter new expense category name:');
              if (name) addCategory({ name, type: 'expense', color: '#f59e0b', icon: '🍔' });
            }}
            className="px-6 py-2 rounded-xl bg-rose-600/10 text-rose-400 text-[10px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all border border-rose-600/20"
          >
            + Add Category
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {expenseCategories.map((c, idx) => (
            <CategoryCard key={c.id} category={c} onDelete={() => deleteCategory(c.id)} delay={`${idx * 0.05}s`} />
          ))}
        </div>
      </div>
    </div>
  );
};

const CategoryCard = ({ category, onDelete, delay }: any) => (
  <div
    className="p-5 bg-white/5 rounded-[2rem] border border-white/5 flex items-center justify-between group/card hover:bg-white/10 hover:border-white/20 transition-all animate-fade-in relative overflow-hidden"
    style={{ animationDelay: delay }}
  >
    <div className="flex items-center gap-4 relative z-10">
      <div className="w-10 h-10 rounded-xl bg-slate-900/50 flex items-center justify-center text-xl shadow-lg border border-white/5">
        {category.icon}
      </div>
      <span className="text-xs font-black text-slate-300 uppercase tracking-tighter truncate max-w-[80px]">{category.name}</span>
    </div>
    <button
      onClick={onDelete}
      className="w-8 h-8 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all hover:bg-rose-500 hover:text-white shadow-lg relative z-10"
      title="Remove Category"
    >
      <span className="text-xl leading-none">×</span>
    </button>
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
  </div>
);

export default Settings;
