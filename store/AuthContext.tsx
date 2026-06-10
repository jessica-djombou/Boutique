import React, { createContext, useContext, useMemo, useState } from 'react';

export type UserProfile = {
  email: string;
  phone?: string;
  avatar?: string;
  firstName?: string;
  onboardingDone?: boolean;
};

type AuthContextValue = {
  user: UserProfile | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, phone?: string, avatar?: string) => Promise<void>;
  logout: () => void;
  markOnboardingDone: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);

  const login = async (email: string, password: string) => {
    if (!email.trim() || !password) return false;

    setUser({
      email,
      firstName: email.split('@')[0] || 'User',
      onboardingDone: false,
    });

    return true;
  };

  const register = async (email: string, password: string, phone?: string, avatar?: string) => {
    if (!email.trim() || !password) return;

    setUser({
      email,
      phone,
      avatar,
      firstName: email.split('@')[0] || 'User',
      onboardingDone: false,
    });
  };

  const logout = () => {
    setUser(null);
  };

  const markOnboardingDone = async () => {
    setUser((current) =>
      current
        ? { ...current, onboardingDone: true }
        : current
    );
  };

  const value = useMemo(
    () => ({ user, login, register, logout, markOnboardingDone }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
