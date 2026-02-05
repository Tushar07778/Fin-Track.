
import React from 'react';
import { Category } from './types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Salary', type: 'income', color: '#10b981', icon: '💰' },
  { id: '2', name: 'Freelance', type: 'income', color: '#3b82f6', icon: '💻' },
  { id: '3', name: 'Food & Dining', type: 'expense', color: '#f59e0b', icon: '🍔' },
  { id: '4', name: 'Rent/Home', type: 'expense', color: '#ef4444', icon: '🏠' },
  { id: '5', name: 'Transport', type: 'expense', color: '#8b5cf6', icon: '🚗' },
  { id: '6', name: 'Shopping', type: 'expense', color: '#ec4899', icon: '🛍️' },
  { id: '7', name: 'Bills & Utilities', type: 'expense', color: '#64748b', icon: '📄' },
  { id: '8', name: 'EMI', type: 'expense', color: '#334155', icon: '💳' },
  { id: '9', name: 'Investments', type: 'expense', color: '#0ea5e9', icon: '📈' },
  { id: '10', name: 'Others', type: 'expense', color: '#94a3b8', icon: '📁' },
  { id: '11', name: 'Others', type: 'income', color: '#94a3b8', icon: '📁' },
];

export const CURRENCIES = [
  { code: 'INR', symbol: '₹' },
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
];

export const PAYMENT_METHODS = ['Cash', 'UPI (PhonePe/GPay)', 'Net Banking', 'Credit/Debit Card'];
