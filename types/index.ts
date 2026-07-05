export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  amount: number;
  category: string;
  transaction_date: string;
  note: string | null;
  created_at: string;
}

export type WishlistStatus = 'ONGOING' | 'ACHIEVED';

export interface Wishlist {
  id: string;
  user_id: string;
  target_name: string;
  target_amount: number;
  saved_amount: number;
  target_date: string | null;
  status: WishlistStatus;
  created_at: string;
}

export type DebtType = 'PAYABLE' | 'RECEIVABLE';
export type DebtStatus = 'UNPAID' | 'PAID';

export interface Debt {
  id: string;
  user_id: string;
  person_name: string;
  type: DebtType;
  amount: number;
  status: DebtStatus;
  due_date: string | null;
  created_at: string;
  note: string | null;
}
