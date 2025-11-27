import type { Transaction, Contact } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('token');
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  
  return data;
};

// Auth API
export const authAPI = {
  login: async (phoneNumber: string, pin: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phoneNumber, pin }),
    });
    
    const data = await handleResponse(response);
    
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return data;
  },

  register: async (name: string, email: string, phoneNumber: string, pin: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, phoneNumber, pin }),
    });
    
    const data = await handleResponse(response);
    
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return data;
  },

  verifyPin: async (pin: string) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/auth/verify-pin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ pin }),
    });
    
    return handleResponse(response);
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

// User API
export const userAPI = {
  getProfile: async () => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/user/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    const data = await handleResponse(response);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data.user;
  },

  updateProfile: async (name: string, email: string) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/user/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email }),
    });
    
    const data = await handleResponse(response);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data.user;
  },

  addMoney: async (amount: number) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/user/add-money`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ amount }),
    });
    
    const data = await handleResponse(response);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  },

  getBalance: async () => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/user/balance`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    const data = await handleResponse(response);
    return data.balance;
  },
};

// Payment API
export const paymentAPI = {
  sendMoney: async (amount: number, recipient: string, description: string, pin: string) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/payment/send-money`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ amount, recipient, description, pin }),
    });
    
    return handleResponse(response);
  },

  requestMoney: async (amount: number, requester: string, description: string) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/payment/request-money`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ amount, requester, description }),
    });
    
    return handleResponse(response);
  },

  recharge: async (phoneNumber: string, amount: number, operator: string, pin: string) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/payment/recharge`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ phoneNumber, amount, operator, pin }),
    });
    
    return handleResponse(response);
  },

  payBill: async (billType: string, provider: string, accountNumber: string, amount: number, pin: string) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/payment/pay-bill`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ billType, provider, accountNumber, amount, pin }),
    });
    
    return handleResponse(response);
  },
};

// Transaction API
export const transactionAPI = {
  getAll: async (): Promise<Transaction[]> => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/transactions`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    const data = await handleResponse(response);
    return data.transactions;
  },

  getById: async (id: string): Promise<Transaction> => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/transactions/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    const data = await handleResponse(response);
    return data.transaction;
  },

  filterByType: async (type: 'credit' | 'debit'): Promise<Transaction[]> => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/transactions/filter/${type}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    const data = await handleResponse(response);
    return data.transactions;
  },
};

// Contact API
export const contactAPI = {
  getAll: async (): Promise<Contact[]> => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    const data = await handleResponse(response);
    return data.contacts;
  },

  add: async (name: string, phoneNumber: string, upiId?: string): Promise<Contact> => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ name, phoneNumber, upiId }),
    });
    
    const data = await handleResponse(response);
    return data.contact;
  },

  delete: async (id: string) => {
    const token = getAuthToken();
    
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
};
