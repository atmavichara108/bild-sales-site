import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Order, WholesaleRequest } from '../types';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  register: (data: Partial<User>) => void;
  logout: () => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  wholesaleRequests: WholesaleRequest[];
  addWholesaleRequest: (req: WholesaleRequest) => void;
  updateWholesaleStatus: (id: string, status: WholesaleRequest['status']) => void;
  paymentEnabled: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'admin@stroymarket.ru';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('orders');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [wholesaleRequests, setWholesaleRequests] = useState<WholesaleRequest[]>(() => {
    try {
      const saved = localStorage.getItem('wholesale_requests');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Флаг: приём оплаты включён или работает режим «заявка без оплаты»
  // По умолчанию выключен — см. спецификацию раздел 4.2
  const paymentEnabled = false;

  const login = (email: string, _password: string): boolean => {
    if (email === ADMIN_EMAIL) {
      const adminUser: User = {
        id: 'admin-1',
        email: ADMIN_EMAIL,
        phone: '+7 (999) 000-00-00',
        name: 'Администратор',
        type: 'individual',
        isWholesale: false,
        orders: []
      };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return true;
    }
    const mockUser: User = {
      id: 'user-' + Date.now(),
      email,
      phone: '+7 (999) 123-45-67',
      name: email.split('@')[0],
      type: 'individual',
      isWholesale: false,
      orders: []
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return true;
  };

  const register = (data: Partial<User>) => {
    const newUser: User = {
      id: 'user-' + Date.now(),
      email: data.email || '',
      phone: data.phone || '',
      name: data.name || '',
      type: data.type || 'individual',
      isWholesale: false,
      orders: []
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const addOrder = (order: Order) => {
    const updated = [order, ...orders];
    setOrders(updated);
    localStorage.setItem('orders', JSON.stringify(updated));
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    setOrders(updated);
    localStorage.setItem('orders', JSON.stringify(updated));
  };

  const addWholesaleRequest = (req: WholesaleRequest) => {
    const updated = [req, ...wholesaleRequests];
    setWholesaleRequests(updated);
    localStorage.setItem('wholesale_requests', JSON.stringify(updated));
  };

  const updateWholesaleStatus = (id: string, status: WholesaleRequest['status']) => {
    const updated = wholesaleRequests.map(r => r.id === id ? { ...r, status } : r);
    setWholesaleRequests(updated);
    localStorage.setItem('wholesale_requests', JSON.stringify(updated));
  };

  const isAdmin = user?.email === ADMIN_EMAIL;

  return (
    <AuthContext.Provider value={{
      user, isAdmin, login, register, logout,
      orders, addOrder, updateOrderStatus,
      wholesaleRequests, addWholesaleRequest, updateWholesaleStatus,
      paymentEnabled
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
