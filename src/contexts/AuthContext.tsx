import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { useAppUsers } from '../hooks/useSupabaseData';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'policy_admin' | 'claims_adjuster' | 'billing_admin' | 'super_admin';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { data: appUsers } = useAppUsers();

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('insurance_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication with fallback demo users
    let foundUser = null;
    
    // First try to find user in Supabase data
    if (appUsers && appUsers.length > 0) {
      foundUser = appUsers.find((u: any) => u.email === email);
    }
    
    // Fallback to demo users if not found in database
    if (!foundUser) {
      const demoUsers = [
        { id: '1', name: 'Sarah Johnson', email: 'sarah@insurance.com', role: 'policy_admin' },
        { id: '2', name: 'Mike Chen', email: 'mike@insurance.com', role: 'claims_adjuster' },
        { id: '3', name: 'Lisa Rodriguez', email: 'lisa@insurance.com', role: 'billing_admin' },
        { id: '4', name: 'System Administrator', email: 'admin@insurance.com', role: 'super_admin' },
      ];
      foundUser = demoUsers.find(u => u.email === email);
    }
    
    if (foundUser) {
      const userWithRole = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: (foundUser.user_roles?.name || foundUser.role) as 'policy_admin' | 'claims_adjuster' | 'billing_admin' | 'super_admin',
        avatar: foundUser.avatar || null,
      };
      setUser(userWithRole);
      localStorage.setItem('insurance_user', JSON.stringify(userWithRole));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('insurance_user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}