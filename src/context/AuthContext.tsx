import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, Transaction } from '../types';
import { authAPI, userAPI, transactionAPI } from '../services/api';

interface AuthContextType {
  user: User | null;
  transactions: Transaction[];
  isLoading: boolean;
  login: (phoneNumber: string, pin: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  register: (name: string, email: string, phoneNumber: string, pin: string) => Promise<{ success: boolean; error?: string }>;
  refreshUser: () => Promise<void>;
  refreshTransactions: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
      loadTransactions();
    }
    setIsLoading(false);
  }, []);

  const loadTransactions = async () => {
    try {
      const txns = await transactionAPI.getAll();
      setTransactions(txns);
    } catch (error) {
      console.error('Failed to load transactions:', error);
    }
  };

  const login = async (phoneNumber: string, pin: string) => {
    setIsLoading(true);
    try {
      const response = await authAPI.login(phoneNumber, pin);
      
      if (response.user) {
        setUser(response.user);
        await loadTransactions();
        return { success: true };
      }
      
      return { success: false, error: 'Login failed' };
    } catch (error: any) {
      return { success: false, error: error.message || 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, phoneNumber: string, pin: string) => {
    setIsLoading(true);
    try {
      const response = await authAPI.register(name, email, phoneNumber, pin);
      
      if (response.user) {
        setUser(response.user);
        return { success: true };
      }
      
      return { success: false, error: 'Registration failed' };
    } catch (error: any) {
      return { success: false, error: error.message || 'Registration failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setTransactions([]);
    authAPI.logout();
  };

  const refreshUser = async () => {
    try {
      const updatedUser = await userAPI.getProfile();
      setUser(updatedUser);
    } catch (error) {
      console.error('Failed to refresh user:', error);
    }
  };

  const refreshTransactions = async () => {
    await loadTransactions();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        transactions,
        isLoading,
        login,
        logout,
        register,
        refreshUser,
        refreshTransactions,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
