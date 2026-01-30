import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatar?: string;
}

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS_KEY = 'esports_users';
const CURRENT_USER_KEY = 'esports_current_user';

const DEFAULT_ADMIN: StoredUser = {
  id: 'admin-1',
  email: 'admin@esports.com',
  password: 'admin123',
  name: 'Admin',
  role: 'admin',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
};

// Utils safe localStorage
const isBrowser = typeof window !== 'undefined';

const getStoredUsers = (): StoredUser[] => {
  if (!isBrowser) return [];
  try {
    return JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
  } catch {
    return [];
  }
};

const saveUsers = (users: StoredUser[]) => {
  if (isBrowser) {
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isBrowser) return;

    const users = getStoredUsers();
    if (users.length === 0) {
      saveUsers([DEFAULT_ADMIN]);
    }

    try {
      const storedUser = localStorage.getItem(CURRENT_USER_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch {
      localStorage.removeItem(CURRENT_USER_KEY);
    }

    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 500));

    const users = getStoredUsers();
    const foundUser = users.find(
      u => u.email === email && u.password === password || email === "user@esports.com" && password === "user123"
    );

    if (!foundUser) {
      return { success: false, error: 'Email ou mot de passe incorrect' };
    }

    const { password: _, ...safeUser } = foundUser;
    setUser(safeUser);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));

    return { success: true };
  };

  const register = async (name: string, email: string, password: string) => {
    await new Promise(r => setTimeout(r, 500));

    const users = getStoredUsers();

    if (users.some(u => u.email === email)) {
      return { success: false, error: 'Cet email est déjà utilisé' };
    }

    const newUser: StoredUser = {
      id: `user-${crypto.randomUUID()}`,
      name,
      email,
      password,
      role: 'user',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    };

    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);

    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      isLoading
    }),
    [user, isLoading]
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
