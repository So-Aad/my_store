'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AdminAuthContextType } from '../types/admin';

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

// Default admin credentials (in production, use proper authentication)
const DEFAULT_ADMIN = {
  username: 'admin',
  password: 'admin123'
};

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if admin is logged in on mount
  useEffect(() => {
    const adminSession = localStorage.getItem('adminSession');
    if (adminSession === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (username === DEFAULT_ADMIN.username && password === DEFAULT_ADMIN.password) {
      setIsAuthenticated(true);
      localStorage.setItem('adminSession', 'authenticated');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminSession');
  };

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}

