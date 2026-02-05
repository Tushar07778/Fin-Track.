
export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  source?: string;
  paymentMethod: string;
  date: string;
  notes: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  color: string;
}

export interface UserProfile {
  name: string;
  email: string;
  currency: string;
  monthlyIncome: number;
  theme: 'light' | 'dark';
  accentColor: string;
}

export interface FinanceState {
  transactions: Transaction[];
  categories: Category[];
  goals: Goal[];
  profile: UserProfile;
  isLoggedIn: boolean;
}
