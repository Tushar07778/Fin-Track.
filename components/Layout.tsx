
import React, { useState } from 'react';
import { HomeIcon, ChartIcon, TransactionIcon, GoalIcon, SettingIcon, PlusIcon, UserIcon } from './Icons';
import Logo from './Logo';
import { useFinance } from '../context/FinanceContext';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onAddClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onAddClick }) => {
  const { profile, logout } = useFinance();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <HomeIcon /> },
    { id: 'transactions', label: 'Transactions', icon: <TransactionIcon /> },
    { id: 'analytics', label: 'Analytics', icon: <ChartIcon /> },
    { id: 'goals', label: 'Goals', icon: <GoalIcon /> },
    { id: 'profile', label: 'Account Profile', icon: <UserIcon /> },
    { id: 'settings', label: 'Preferences', icon: <SettingIcon /> },
  ];

  return (
    <div className="relative flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-inter">
      {/* Dynamic Background */}
      <div className="bg-mesh opacity-40"></div>
      <div className="blob top-[-10%] left-[-10%] opacity-20"></div>
      <div className="blob bottom-[-10%] right-[-10%] opacity-10 h-[600px] w-[600px]" style={{ animationDelay: '-5s' }}></div>

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 glass-card border-r border-white/5 z-20 m-4 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

        <div className="p-8">
          <Logo withText size={42} />
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4 relative z-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all duration-300 transform group ${activeTab === item.id
                ? 'bg-accent text-white shadow-accent translate-x-3'
                : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
            >
              <div className={`${activeTab === item.id ? 'text-indigo-400' : 'text-slate-500'}`}>{item.icon}</div>
              {item.label}
              {activeTab === item.id && (
                <span className="absolute right-4 w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"></span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 space-y-4">
          <button
            onClick={onAddClick}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-4 rounded-2xl font-black text-lg shadow-2xl shadow-indigo-500/20 hover:scale-[1.02] hover:brightness-110 active:scale-95 transition-all"
          >
            <PlusIcon />
            Add New
          </button>

          <div
            onClick={() => setActiveTab('profile')}
            className="p-4 glass-morphism rounded-2xl flex items-center gap-4 border border-white/5 group/profile cursor-pointer hover:bg-white/5 transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-rose-500 p-[2px] shadow-lg">
              <div className="w-full h-full rounded-[14px] bg-slate-900 flex items-center justify-center text-white font-black text-xl">
                {profile.name?.[0] || 'U'}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">Premium User</p>
              <p className="text-sm font-black text-white truncate">{profile.name || 'User'}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between px-8 md:px-12 h-20 shrink-0">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight capitalize animate-fade-in">{activeTab}</h2>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mt-1">Personal Wealth Tracking</p>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Account Holder</span>
              <span className="text-sm font-black text-white">{profile.name}</span>
            </div>
            <button
              onClick={logout}
              className="px-6 py-2 rounded-xl glass-morphism text-rose-400 font-bold text-xs uppercase tracking-widest hover:bg-rose-500/10 transition-all border border-rose-500/20"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Page Container */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-8 md:px-12 py-4">
          <div className="max-w-7xl mx-auto pb-24">
            {children}
          </div>
        </div>
      </main>

      {/* Mobile Nav Overlay */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-[100]">
        <nav className="glass-card border border-white/10 rounded-3xl p-3 flex justify-around items-end shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center p-3 rounded-2xl transition-all"
            >
              <div className={`p-4 rounded-xl transition-all duration-500 ${activeTab === item.id ? 'bg-accent text-white shadow-accent scale-110' : 'bg-white/5 text-slate-500'}`}>
                {item.icon}
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest mt-2 transition-colors ${activeTab === item.id ? 'text-accent' : 'text-slate-600'}`}>
                {item.label === 'Account Profile' ? 'Account' : item.label}
              </span>
            </button>
          ))}
          <button
            onClick={onAddClick}
            className="bg-white text-slate-950 w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
          >
            <PlusIcon />
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Layout;
