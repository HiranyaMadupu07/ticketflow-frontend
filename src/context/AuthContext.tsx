import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import { User, UserRole } from '@/types/ticket';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (
    name: string,
    email: string,
    password: string,
    role?: UserRole
  ) => Promise<User>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);

  const API_ROOT =
    import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

  /* =========================
     LOAD USER FROM STORAGE
  ========================= */
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('authUser');
      const token = localStorage.getItem('authToken');
      if (storedUser && token) {
        const parsed = JSON.parse(storedUser);
        parsed.createdAt = new Date(parsed.createdAt);
        setUser(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persistSession = (u: User | null, token?: string | null) => {
    setUser(u);
    if (u && token) {
      localStorage.setItem('authUser', JSON.stringify(u));
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authUser');
      localStorage.removeItem('authToken');
    }
  };

  /* =========================
     LOGIN
  ========================= */
  const login = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    try {
      const res = await fetch(`${API_ROOT}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) return false;

      const { token, user } = await res.json();

      if (!token || !user?._id) return false;

      const normalized: User = {
        ...user,
        id: user._id,
        createdAt: new Date(user.createdAt),
      };

      persistSession(normalized, token);
      return true;
    } catch {
      return false;
    }
  };

  /* =========================
     REGISTER
     Note: Always creates 'client' role. Admins must be created via secure endpoint.
  ========================= */
  const register = async (
    name: string,
    email: string,
    password: string,
    role?: UserRole // Ignored - backend always creates 'client'
  ): Promise<User> => {
    const res = await fetch(`${API_ROOT}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }), // No role parameter sent
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || 'Registration failed');
    }

    const { token, user } = await res.json();

    const normalized: User = {
      ...user,
      id: user._id,
      createdAt: new Date(user.createdAt),
    };

    persistSession(normalized, token);
    return normalized;
  };

  /* =========================
     LOGOUT
  ========================= */
  const logout = () => {
    persistSession(null, null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated: !!user,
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
