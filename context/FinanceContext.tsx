
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FinanceState, Transaction, Category, Goal, UserProfile } from '../types';
import { DEFAULT_CATEGORIES } from '../constants';

interface FinanceContextType extends FinanceState {
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (c: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, c: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addGoal: (g: Omit<Goal, 'id'>) => void;
  updateGoal: (id: string, g: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  updateProfile: (p: Partial<UserProfile>) => void;
  login: (name: string, email: string) => void;
  logout: () => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<FinanceState>(() => {
    const saved = localStorage.getItem('fintrack_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure new default categories are added even to existing saves
      const existingNames = new Set(parsed.categories.map((c: any) => `${c.name}-${c.type}`));
      const missingDefaults = DEFAULT_CATEGORIES.filter(d => !existingNames.has(`${d.name}-${d.type}`));
      if (missingDefaults.length > 0) {
        parsed.categories = [...parsed.categories, ...missingDefaults];
      }
      return parsed;
    }
    return {
      transactions: [],
      categories: DEFAULT_CATEGORIES,
      goals: [],
      profile: {
        name: '',
        email: '',
        currency: '₹',
        monthlyIncome: 50000,
        theme: 'dark',
        accentColor: '#6366f1',
      },
      isLoggedIn: false,
    };
  });

  useEffect(() => {
    // Data Fix: If an income transaction has category 'Food', change it to 'Salary'
    const hasBrokenData = state.transactions.some(t => t.type === 'income' && t.category === 'Food');
    if (hasBrokenData) {
      setState(prev => ({
        ...prev,
        transactions: prev.transactions.map(t =>
          (t.type === 'income' && t.category === 'Food') ? { ...t, category: 'Salary' } : t
        )
      }));
    }
    localStorage.setItem('fintrack_state', JSON.stringify(state));

    // Apply accent color to CSS variables
    if (state.profile.accentColor) {
      document.documentElement.style.setProperty('--accent-primary', state.profile.accentColor);
      // Generate a lighter/secondary color based on accent (simplified)
      document.documentElement.style.setProperty('--accent-secondary', state.profile.accentColor + 'dd');
      document.documentElement.style.setProperty('--accent-glow', state.profile.accentColor + '44');
    }
  }, [state]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...t, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, transactions: [newTransaction, ...prev.transactions] }));
  };

  const updateTransaction = (id: string, t: Partial<Transaction>) => {
    setState(prev => ({
      ...prev,
      transactions: prev.transactions.map(item => item.id === id ? { ...item, ...t } : item)
    }));
  };

  const deleteTransaction = (id: string) => {
    setState(prev => ({
      ...prev,
      transactions: prev.transactions.filter(item => item.id !== id)
    }));
  };

  const addCategory = (c: Omit<Category, 'id'>) => {
    const newCategory = { ...c, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, categories: [...prev.categories, newCategory] }));
  };

  const updateCategory = (id: string, c: Partial<Category>) => {
    setState(prev => ({
      ...prev,
      categories: prev.categories.map(item => item.id === id ? { ...item, ...c } : item)
    }));
  };

  const deleteCategory = (id: string) => {
    setState(prev => ({
      ...prev,
      categories: prev.categories.filter(item => item.id !== id)
    }));
  };

  const addGoal = (g: Omit<Goal, 'id'>) => {
    const newGoal = { ...g, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, goals: [...prev.goals, newGoal] }));
  };

  const updateGoal = (id: string, g: Partial<Goal>) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.map(item => item.id === id ? { ...item, ...g } : item)
    }));
  };

  const deleteGoal = (id: string) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.filter(item => item.id !== id)
    }));
  };

  const updateProfile = (p: Partial<UserProfile>) => {
    setState(prev => ({ ...prev, profile: { ...prev.profile, ...p } }));
  };

  const login = (name: string, email: string) => {
    setState(prev => ({ ...prev, isLoggedIn: true, profile: { ...prev.profile, name, email } }));
  };

  const logout = () => {
    setState(prev => ({ ...prev, isLoggedIn: false }));
  };

  return (
    <FinanceContext.Provider value={{
      ...state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addCategory,
      updateCategory,
      deleteCategory,
      addGoal,
      updateGoal,
      deleteGoal,
      updateProfile,
      login,
      logout
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};
