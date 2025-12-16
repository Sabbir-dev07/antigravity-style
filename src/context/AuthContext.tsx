import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Address, Order } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  orders: Order[];
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    orders: [],
  });

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('antigravity-user');
    const savedOrders = localStorage.getItem('antigravity-orders');
    
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setState(prev => ({ ...prev, user, isAuthenticated: true }));
      } catch (error) {
        console.error('Failed to load user from localStorage:', error);
      }
    }

    if (savedOrders) {
      try {
        const orders = JSON.parse(savedOrders);
        setState(prev => ({ ...prev, orders }));
      } catch (error) {
        console.error('Failed to load orders from localStorage:', error);
      }
    }
  }, []);

  // Save user to localStorage on change
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('antigravity-user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('antigravity-user');
    }
  }, [state.user]);

  // Save orders to localStorage on change
  useEffect(() => {
    localStorage.setItem('antigravity-orders', JSON.stringify(state.orders));
  }, [state.orders]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For demo purposes, accept any valid email format
    if (email && password.length >= 6) {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0],
        email,
        addresses: [],
      };
      setState(prev => ({ ...prev, user, isAuthenticated: true }));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (name && email && password.length >= 6) {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        addresses: [],
      };
      setState(prev => ({ ...prev, user, isAuthenticated: true }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setState(prev => ({ ...prev, user: null, isAuthenticated: false }));
    localStorage.removeItem('antigravity-user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (state.user) {
      setState(prev => ({
        ...prev,
        user: { ...prev.user!, ...data },
      }));
    }
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (state.user) {
      const newAddress: Address = {
        ...address,
        id: Math.random().toString(36).substr(2, 9),
      };
      setState(prev => ({
        ...prev,
        user: {
          ...prev.user!,
          addresses: [...prev.user!.addresses, newAddress],
        },
      }));
    }
  };

  const removeAddress = (id: string) => {
    if (state.user) {
      setState(prev => ({
        ...prev,
        user: {
          ...prev.user!,
          addresses: prev.user!.addresses.filter(a => a.id !== id),
        },
      }));
    }
  };

  const setDefaultAddress = (id: string) => {
    if (state.user) {
      setState(prev => ({
        ...prev,
        user: {
          ...prev.user!,
          addresses: prev.user!.addresses.map(a => ({
            ...a,
            isDefault: a.id === id,
          })),
        },
      }));
    }
  };

  const addOrder = (order: Omit<Order, 'id' | 'createdAt'>) => {
    const newOrder: Order = {
      ...order,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    setState(prev => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
        addOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
