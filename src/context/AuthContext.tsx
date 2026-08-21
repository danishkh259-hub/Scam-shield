import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { getCurrentUser, loginUser, registerUser } from '../services/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string, role?: string) => Promise<void>;
  logout: () => void;
  loginAsDemoAnalyst: () => Promise<void>;
  loginAsAdmin: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initUser() {
      try {
        const u = await getCurrentUser();
        setUser(u);
      } catch (err) {
        console.error('Failed to restore session:', err);
      } finally {
        setLoading(false);
      }
    }
    initUser();
  }, []);

  const login = async (email: string, pass: string) => {
    const { user: loggedInUser, token } = await loginUser(email, pass);
    localStorage.setItem('scamshield_token', token);
    setUser(loggedInUser);
  };

  const register = async (name: string, email: string, pass: string, role = 'user') => {
    const { user: registeredUser, token } = await registerUser(name, email, pass, role);
    localStorage.setItem('scamshield_token', token);
    setUser(registeredUser);
  };

  const logout = () => {
    localStorage.removeItem('scamshield_token');
    setUser(null);
  };

  const loginAsDemoAnalyst = async () => {
    await login('analyst@scamshield.ai', 'ScamShield@2026');
  };

  const loginAsAdmin = async () => {
    await login('admin@scamshield.ai', 'AdminSecure#2026');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        loginAsDemoAnalyst,
        loginAsAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
