import type { User, Transaction, Contact } from '../types';

// Mock user data
const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phoneNumber: '+91 9876543210',
  balance: 5000,
  upiId: 'johndoe@phonepe',
};

// Mock transactions
const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'debit',
    amount: 500,
    recipient: 'Zomato',
    description: 'Food delivery',
    date: '2025-11-24T10:30:00Z',
    status: 'success',
    category: 'Food & Dining',
  },
  {
    id: '2',
    type: 'credit',
    amount: 1000,
    sender: 'Jane Smith',
    description: 'Payment received',
    date: '2025-11-23T15:20:00Z',
    status: 'success',
    category: 'Transfer',
  },
  {
    id: '3',
    type: 'debit',
    amount: 250,
    recipient: 'Uber',
    description: 'Ride payment',
    date: '2025-11-23T09:15:00Z',
    status: 'success',
    category: 'Travel',
  },
  {
    id: '4',
    type: 'debit',
    amount: 1500,
    recipient: 'Amazon',
    description: 'Online shopping',
    date: '2025-11-22T18:45:00Z',
    status: 'success',
    category: 'Shopping',
  },
  {
    id: '5',
    type: 'credit',
    amount: 3000,
    sender: 'Salary Credit',
    description: 'Monthly salary',
    date: '2025-11-20T00:00:00Z',
    status: 'success',
    category: 'Salary',
  },
];

// Mock contacts
const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Jane Smith',
    phoneNumber: '+91 9876543211',
    upiId: 'janesmith@phonepe',
  },
  {
    id: '2',
    name: 'Mike Johnson',
    phoneNumber: '+91 9876543212',
    upiId: 'mikej@phonepe',
  },
  {
    id: '3',
    name: 'Sarah Williams',
    phoneNumber: '+91 9876543213',
    upiId: 'sarah.w@phonepe',
  },
  {
    id: '4',
    name: 'David Brown',
    phoneNumber: '+91 9876543214',
    upiId: 'davidb@phonepe',
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Auth API
export const authAPI = {
  login: async (phoneNumber: string, pin: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    await delay(1000);
    
    if (phoneNumber === '+91 9876543210' && pin === '1234') {
      return { success: true, user: mockUser };
    }
    
    return { success: false, error: 'Invalid credentials' };
  },
  
  register: async (name: string, email: string, phoneNumber: string, _pin: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    await delay(1000);
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      phoneNumber,
      balance: 0,
      upiId: `${name.toLowerCase().replace(/\s+/g, '')}@phonepe`,
    };
    
    return { success: true, user: newUser };
  },
};

// Mock Payment API
export const paymentAPI = {
  sendMoney: async (amount: number, recipient: string, description: string, upiPin: string): Promise<{ success: boolean; transaction?: Transaction; error?: string }> => {
    await delay(1500);
    
    if (upiPin !== '1234') {
      return { success: false, error: 'Invalid UPI PIN' };
    }
    
    if (amount > mockUser.balance) {
      return { success: false, error: 'Insufficient balance' };
    }
    
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'debit',
      amount,
      recipient,
      description,
      date: new Date().toISOString(),
      status: 'success',
      category: 'Transfer',
    };
    
    mockUser.balance -= amount;
    mockTransactions.unshift(transaction);
    
    return { success: true, transaction };
  },
  
  requestMoney: async (_amount: number, _from: string, _description: string): Promise<{ success: boolean; error?: string }> => {
    await delay(1000);
    
    return { success: true };
  },
  
  payBill: async (type: string, provider: string, _accountNumber: string, amount: number, upiPin: string): Promise<{ success: boolean; transaction?: Transaction; error?: string }> => {
    await delay(1500);
    
    if (upiPin !== '1234') {
      return { success: false, error: 'Invalid UPI PIN' };
    }
    
    if (amount > mockUser.balance) {
      return { success: false, error: 'Insufficient balance' };
    }
    
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'debit',
      amount,
      recipient: provider,
      description: `${type} bill payment`,
      date: new Date().toISOString(),
      status: 'success',
      category: 'Bills',
    };
    
    mockUser.balance -= amount;
    mockTransactions.unshift(transaction);
    
    return { success: true, transaction };
  },
  
  recharge: async (phoneNumber: string, amount: number, upiPin: string): Promise<{ success: boolean; transaction?: Transaction; error?: string }> => {
    await delay(1500);
    
    if (upiPin !== '1234') {
      return { success: false, error: 'Invalid UPI PIN' };
    }
    
    if (amount > mockUser.balance) {
      return { success: false, error: 'Insufficient balance' };
    }
    
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'debit',
      amount,
      recipient: phoneNumber,
      description: 'Mobile recharge',
      date: new Date().toISOString(),
      status: 'success',
      category: 'Recharge',
    };
    
    mockUser.balance -= amount;
    mockTransactions.unshift(transaction);
    
    return { success: true, transaction };
  },
};

// Mock User API
export const userAPI = {
  getProfile: async (): Promise<User> => {
    await delay(500);
    return mockUser;
  },
  
  updateProfile: async (updates: Partial<User>): Promise<{ success: boolean; user?: User; error?: string }> => {
    await delay(1000);
    
    Object.assign(mockUser, updates);
    
    return { success: true, user: mockUser };
  },
  
  addMoney: async (amount: number): Promise<{ success: boolean; error?: string }> => {
    await delay(1000);
    
    mockUser.balance += amount;
    
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'credit',
      amount,
      sender: 'Bank Account',
      description: 'Money added to wallet',
      date: new Date().toISOString(),
      status: 'success',
      category: 'Transfer',
    };
    
    mockTransactions.unshift(transaction);
    
    return { success: true };
  },
};

// Mock Transaction API
export const transactionAPI = {
  getTransactions: async (): Promise<Transaction[]> => {
    await delay(500);
    return mockTransactions;
  },
  
  getTransactionById: async (id: string): Promise<Transaction | undefined> => {
    await delay(300);
    return mockTransactions.find(t => t.id === id);
  },
};

// Mock Contact API
export const contactAPI = {
  getContacts: async (): Promise<Contact[]> => {
    await delay(500);
    return mockContacts;
  },
  
  searchContacts: async (query: string): Promise<Contact[]> => {
    await delay(300);
    return mockContacts.filter(
      contact =>
        contact.name.toLowerCase().includes(query.toLowerCase()) ||
        contact.phoneNumber.includes(query) ||
        contact.upiId?.toLowerCase().includes(query.toLowerCase())
    );
  },
};
