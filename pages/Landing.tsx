
import React, { useState } from 'react';
import Logo from '../components/Logo';

interface LandingProps {
  onLogin: (name: string, email: string) => void;
}

const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'login') {
      onLogin(name || 'Tushar', email || 'tushar@example.com');
    } else {
      onLogin(name, email);
    }
    setShowAuthModal(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 font-inter text-slate-200">
      {/* Dynamic Cinematic Background */}
      <div className="bg-mesh opacity-50"></div>
      <div className="blob top-[-20%] left-[-10%] opacity-30 h-[800px] w-[800px] bg-indigo-600/20 blur-[120px]"></div>
      <div className="blob bottom-[-20%] right-[-10%] opacity-20 h-[900px] w-[900px] bg-violet-600/20 blur-[150px]" style={{ animationDelay: '-7s' }}></div>

      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto px-8 py-10 flex justify-between items-center animate-fade-in">
        <Logo withText size={42} />
        <div className="flex gap-8 items-center">
          <button
            onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
            className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all"
          >
            Login
          </button>
          <button
            onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
            className="px-8 py-4 rounded-2xl bg-white text-slate-950 font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl active:scale-95"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-20 lg:py-40 grid lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-morphism border border-white/10 shadow-2xl">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,1)]"></span>
            <span className="text-[10px] font-black tracking-[0.3em] text-indigo-400 uppercase">Professional Financial Experience</span>
          </div>

          <div className="space-y-6">
            <h2 className="text-7xl md:text-[92px] font-black text-white leading-[0.9] tracking-tighter">
              Track your <br />
              <span className="gradient-text">money future.</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-xl leading-relaxed font-bold border-l-2 border-indigo-500/30 pl-8 ml-2">
              Simple, powerful tools to track your spending and reach your savings goals faster.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 pt-6">
            <button
              onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
              className="px-12 py-6 bg-indigo-600 text-white rounded-3xl font-black text-sm uppercase tracking-[0.3em] shadow-[0_20px_50px_rgba(79,70,229,0.3)] hover:bg-indigo-500 transition-all hover:-translate-y-2 active:scale-95 group text-center border border-indigo-400/20"
            >
              Get Started
              <span className="inline-block ml-4 transition-transform group-hover:translate-x-2">→</span>
            </button>
            <button className="px-12 py-6 glass-card text-slate-300 rounded-3xl font-black text-sm uppercase tracking-[0.2em] hover:bg-white/5 transition-all border border-white/10 text-center">
              View Demo
            </button>
          </div>

          <div className="flex items-center gap-8 pt-10 text-slate-500 font-black text-[10px] tracking-[0.3em] uppercase">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="w-12 h-12 rounded-2xl border-4 border-slate-950 bg-slate-900 flex items-center justify-center overflow-hidden shadow-2xl">
                  <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="investor" className="opacity-80 grayscale hover:grayscale-0 transition-all" />
                </div>
              ))}
            </div>
            <p className="max-w-[150px] leading-tight text-slate-600">Managing wealth for over <span className="text-white">50k+ Users</span> globally.</p>
          </div>
        </div>

        <div className="relative animate-fade-in h-full flex items-center justify-center" style={{ animationDelay: '0.4s' }}>
          <div className="absolute -inset-10 bg-indigo-500/20 rounded-full blur-[150px] animate-pulse-slow"></div>
          <div className="relative group perspective-1000">
            <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-rose-500 rounded-[3rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
            <div className="relative glass-card p-4 rounded-[3.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.6)] border border-white/20 animate-float transform transition-all duration-700 hover:rotate-2 hover:scale-[1.02]">
              <img
                src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070&auto=format&fit=crop"
                alt="FinTrack Pro Intelligence Interface"
                className="rounded-[2.5rem] shadow-2xl grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-10 -left-10 glass-card p-6 rounded-3xl shadow-2xl border border-white/10 animate-bounce-slow">
                <div className="text-emerald-400 font-black text-2xl tracking-tighter">+₹12,480.00</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Recent Growth</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="relative z-10 py-40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24 max-w-2xl mx-auto space-y-4">
            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.4em]">Everything you need</h3>
            <h2 className="text-5xl font-black text-white tracking-tighter">Simple finance for everyone.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <FeatureCard
              title="Money Analytics"
              desc="See where your money goes with clear charts and automatic categorization."
              icon="📊"
              delay="0.6s"
            />
            <FeatureCard
              title="Savings Goals"
              desc="Save for the things that matter. Track your progress and celebrate your wins."
              icon="🎯"
              delay="0.8s"
            />
            <FeatureCard
              title="Private & Secure"
              desc="Your data is yours. We use leading security standards to keep your information safe."
              icon="🔒"
              delay="1s"
            />
          </div>
        </div>
      </section>

      <footer className="relative z-10 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-12">
          <Logo withText size={32} className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
          <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] italic">Premium Standard &copy; 2026 FinTrack. All rights reserved.</p>
          <div className="flex gap-10 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-white transition-colors">Terminals</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Node</a>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-2xl animate-in fade-in duration-500">
          <div className="glass-card rounded-[3.5rem] w-full max-w-lg shadow-[0_0_150px_rgba(0,0,0,0.8)] border border-white/10 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-12 pb-6 flex justify-between items-center relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
              <div>
                <h2 className="text-4xl font-black text-white tracking-tighter">
                  {authMode === 'login' ? 'Login' : 'Create Account'}
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">{authMode === 'login' ? 'Welcome back to FinTrack Pro' : 'Start your financial journey'}</p>
              </div>
              <button
                onClick={() => setShowAuthModal(false)}
                className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-2xl text-slate-500 hover:text-white transition-all border border-transparent hover:border-white/5"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-12 pt-6 space-y-8">
              {authMode === 'signup' && (
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] px-2">Account Holder Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 transition-all font-black text-white placeholder:text-slate-800"
                    placeholder="Legal Name"
                  />
                </div>
              )}

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] px-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 transition-all font-black text-white placeholder:text-slate-800"
                  placeholder="name@nexus.com"
                />
              </div>

              {authMode === 'login' && (
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] px-2">Security Password</label>
                  <input
                    type="password"
                    className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 transition-all font-black text-white placeholder:text-slate-800"
                    placeholder="••••••••"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-6 bg-white text-slate-950 rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:scale-105 transition-all active:scale-95"
              >
                {authMode === 'login' ? 'Authorize Session' : 'Confirm Initialization'}
              </button>

              <p className="text-center text-slate-500 font-black text-[10px] uppercase tracking-widest">
                {authMode === 'login' ? "New here? " : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                  className="text-indigo-400 hover:text-indigo-300 transition-colors underline decoration-2 underline-offset-4"
                >
                  {authMode === 'login' ? 'Create Registry' : 'Access Portal'}
                </button>
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const FeatureCard = ({ title, desc, icon, delay }: any) => (
  <div
    className="glass-card p-12 rounded-[3.5rem] border border-white/5 hover:border-indigo-500/40 hover:bg-white/5 transition-all group hover:-translate-y-6 animate-fade-in shadow-2xl overflow-hidden relative"
    style={{ animationDelay: delay }}
  >
    <div className="absolute top-0 right-0 p-10 bg-indigo-500/5 rounded-bl-[5rem] translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700"></div>
    <div className={`text-6xl mb-12 transform group-hover:scale-125 transition-transform duration-700 relative z-10`}>{icon}</div>
    <h4 className="text-2xl font-black text-white mb-6 tracking-tight relative z-10">{title}</h4>
    <p className="text-slate-500 leading-relaxed font-bold text-sm relative z-10">{desc}</p>
  </div>
);

export default Landing;
