export interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  balance: number;
  upiId: string;
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  recipient?: string;
  sender?: string;
  description: string;
  date: string;
  status: 'success' | 'pending' | 'failed';
  category?: string;
}

export interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  upiId?: string;
}

export interface PaymentRequest {
  amount: number;
  recipient: string;
  description?: string;
  upiPin: string;
}

export interface BillPayment {
  id: string;
  type: 'electricity' | 'water' | 'gas' | 'mobile' | 'dth' | 'broadband';
  provider: string;
  accountNumber: string;
  amount: number;
  dueDate: string;
}
