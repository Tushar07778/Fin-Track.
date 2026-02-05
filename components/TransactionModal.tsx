
import React, { useState, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Transaction, TransactionType } from '../types';
import { PAYMENT_METHODS } from '../constants';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  editTransaction?: Transaction;
}

const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, editTransaction }) => {
  const { addTransaction, updateTransaction, categories, profile } = useFinance();
  const [type, setType] = useState<TransactionType>(editTransaction?.type || 'expense');
  const [amount, setAmount] = useState(editTransaction?.amount?.toString() || '');
  const [category, setCategory] = useState(editTransaction?.category || '');
  const [paymentMethod, setPaymentMethod] = useState(editTransaction?.paymentMethod || PAYMENT_METHODS[0]);
  const [date, setDate] = useState(editTransaction?.date || new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState(editTransaction?.notes || '');
  const [source, setSource] = useState(editTransaction?.source || '');

  useEffect(() => {
    const isValid = categories.find(c => c.name === category && c.type === type);
    if (!isValid && categories.length > 0) {
      const firstValid = categories.find(c => c.type === type);
      if (firstValid) setCategory(firstValid.name);
    }
  }, [type, categories]);

  useEffect(() => {
    if (editTransaction) {
      setType(editTransaction.type);
      setAmount(editTransaction.amount.toString());
      setCategory(editTransaction.category);
      setPaymentMethod(editTransaction.paymentMethod);
      setDate(editTransaction.date);
      setNotes(editTransaction.notes);
      setSource(editTransaction.source || '');
    } else {
      setAmount('');
      setNotes('');
      setCategory(categories.find(c => c.type === 'expense')?.name || '');
    }
  }, [editTransaction, categories, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      type,
      amount: parseFloat(amount),
      category,
      paymentMethod,
      date,
      notes,
      source: type === 'income' ? source : undefined,
    };

    if (editTransaction) {
      updateTransaction(editTransaction.id, data);
    } else {
      addTransaction(data);
    }
    onClose();
  };

  if (!isOpen) return null;

  const filteredCategories = categories.filter(c => c.type === type);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="glass-card rounded-[3rem] w-full max-w-xl shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-10 border-b border-white/5 flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-20"></div>
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              {editTransaction ? 'Edit Transaction' : 'Add Transaction'}
            </h2>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Keep your records up to date</p>
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-2xl text-slate-500 hover:text-white transition-all border border-transparent hover:border-white/5"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <div className="flex glass-morphism p-1.5 rounded-2xl border border-white/5">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${type === 'expense' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'text-slate-500 hover:text-slate-300'
                }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${type === 'income' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-500 hover:text-slate-300'
                }`}
            >
              Income
            </button>
          </div>

          <div className="space-y-3 relative group">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Valuation ({profile.currency})</label>
            <input
              type="number"
              required
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full text-5xl font-black bg-transparent border-b-4 border-white/10 focus:border-indigo-500 outline-none transition-all pb-4 text-white placeholder:text-slate-800"
              placeholder="0.00"
            />
            <div className="absolute bottom-4 right-0 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pointer-events-none">Amount</div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-black appearance-none"
              >
                {filteredCategories.map(c => (
                  <option key={c.id} value={c.name} className="bg-slate-900">{c.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-black"
              />
            </div>
          </div>

          {type === 'income' && (
            <div className="space-y-3 animate-fade-in">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Income Source</label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Where did this money come from?"
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-black"
              />
            </div>
          )}

          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Payment Method</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PAYMENT_METHODS.map(method => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`p-3 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${paymentMethod === method
                    ? 'bg-white border-white text-slate-950 shadow-xl scale-105'
                    : 'bg-white/5 border-white/5 text-slate-500 hover:border-white/20'
                    }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-5 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-indigo-500 text-white font-bold min-h-[100px] placeholder:text-slate-700"
              placeholder="Add a memo..."
            />
          </div>

          <button
            type="submit"
            className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl transition-all active:scale-95 text-white ${type === 'income'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-500/20'
              : 'bg-gradient-to-r from-rose-600 to-rose-500 shadow-rose-500/20'
              }`}
          >
            {editTransaction ? 'Save Changes' : 'Add Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
