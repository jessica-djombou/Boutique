import React, {
  createContext, useContext, useState, useEffect,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ── Types ──────────────────────────────────────────────
export type User = {
  id:         string;
  firstName:  string;
  lastName:   string;
  email:      string;
  phone:      string;
  avatar:     string;
  createdAt:  string;
};

type AuthCtx = {
  user:                 User | null;
  isLoading:            boolean;
  hasSeenOnboarding:    boolean;
  login:                (email: string, password: string) => Promise<void>;
  register:             (email: string, password: string, phone?: string, avatar?: string) => Promise<void>;
  logout:               () => void;
  updateUser:           (data: Partial<User>) => void;   // ✅ MET À JOUR LE PROFIL
  setHasSeenOnboarding: (v: boolean) => void;
};

// ── Context ────────────────────────────────────────────
const AuthContext = createContext<AuthCtx | null>(null);

// ── Helpers ────────────────────────────────────────────
const STORAGE_KEY       = '@shoppe_user';
const ONBOARDING_KEY    = '@shoppe_onboarding';
const DEFAULT_AVATAR    = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80';

function getNameFromEmail(email: string): string {
  return email.split('@')[0]
    .replace(/[._-]/g, ' ')
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
    .trim();
}

// ══════════════════════════════════════════════════════
//  PROVIDER
// ══════════════════════════════════════════════════════
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user,              setUser]              = useState<User | null>(null);
  const [isLoading,         setIsLoading]         = useState(true);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  // ── Charger l'user sauvegardé au démarrage ──────────
  useEffect(() => {
    const loadUser = async () => {
      try {
        const [storedUser, storedOnboarding] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(ONBOARDING_KEY),
        ]);
        if (storedUser)      setUser(JSON.parse(storedUser));
        if (storedOnboarding) setHasSeenOnboarding(storedOnboarding === 'true');
      } catch (e) {
        console.warn('AuthContext: erreur chargement user', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  // ── Sauvegarder l'user à chaque changement ──────────
  useEffect(() => {
    if (user) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
  }, [user]);

  // ── Login ────────────────────────────────────────────
  const login = async (email: string, password: string): Promise<void> => {
    // Simulation d'une API (remplacer par Supabase plus tard)
    const fullName = getNameFromEmail(email);
    const nameParts = fullName.split(' ');

    const loggedUser: User = {
      id:        `user_${Date.now()}`,
      firstName: nameParts[0] ?? 'Utilisateur',
      lastName:  nameParts.slice(1).join(' ') ?? '',
      email:     email.toLowerCase().trim(),
      phone:     '',
      avatar:    DEFAULT_AVATAR,
      createdAt: new Date().toISOString(),
    };

    setUser(loggedUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
  };

  // ── Register ─────────────────────────────────────────
  const register = async (
    email: string,
    password: string,
    phone?: string,
    avatar?: string,
  ): Promise<void> => {
    const fullName  = getNameFromEmail(email);
    const nameParts = fullName.split(' ');

    const newUser: User = {
      id:        `user_${Date.now()}`,
      firstName: nameParts[0] ?? 'Utilisateur',
      lastName:  nameParts.slice(1).join(' ') ?? '',
      email:     email.toLowerCase().trim(),
      phone:     phone ?? '',
      avatar:    avatar ?? DEFAULT_AVATAR,
      createdAt: new Date().toISOString(),
    };

    setUser(newUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
  };

  // ── ✅ UpdateUser — met à jour le profil depuis settings-profile ──
  const updateUser = (data: Partial<User>): void => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      // Sauvegarder immédiatement dans AsyncStorage
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  // ── Logout ────────────────────────────────────────────
  const logout = (): void => {
    setUser(null);
    AsyncStorage.removeItem(STORAGE_KEY);
  };

  // ── Onboarding ────────────────────────────────────────
  const handleSetOnboarding = (v: boolean): void => {
    setHasSeenOnboarding(v);
    AsyncStorage.setItem(ONBOARDING_KEY, String(v));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        hasSeenOnboarding,
        login,
        register,
        logout,
        updateUser,
        setHasSeenOnboarding: handleSetOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ──────────────────────────────────────────────
export const useAuth = (): AuthCtx => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};