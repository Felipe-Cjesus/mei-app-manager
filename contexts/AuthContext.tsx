// contexts/AuthContext.tsx
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import {
  deleteStorageItem,
  getStorageItem,
  setStorageItem,
} from '../src/utils/storage';

type User = {
  id: number;
  name: string;
  email: string;
};

type AuthContextData = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
};

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function login(email: string, password: string) {
    const response = await api.post('/login', { email, password });
    const { token, user } = response.data.data;

    console.log('🔍 response.data:', JSON.stringify(response.data, null, 2));
    
    if (!token || !user) {
        throw new Error('Token ou usuário não retornado pela API.');
    }

    // Armazenar token e user como string
    await setStorageItem('token', String(token));
    await setStorageItem('user', JSON.stringify(user));

    // Definir header global e estado
    api.defaults.headers.Authorization = `Bearer ${token}`;
    setUser(user);
  }

  async function clearLocalSession() {
    await deleteStorageItem('token');
    await deleteStorageItem('user');
    delete api.defaults.headers.Authorization;
    setUser(null);
  }

  async function logout() {
    const authHeader = api.defaults.headers.Authorization;
    const headerToken =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7)
        : null;
    const token = headerToken || (await getStorageItem('token'));

    try {
      if (token) {
        await api.post('/logout', undefined, {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 5000,
        });
      }
    } catch {
      // Se o token já estiver expirado ou sem rede, garante a limpeza local normalmente
    } finally {
      await clearLocalSession();
    }
  }

  async function loadUser() {
    const token = await getStorageItem('token');
    const storedUser = await getStorageItem('user');

    if (token && storedUser) {
      api.defaults.headers.Authorization = `Bearer ${token}`;
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch {
        // fallback se JSON estiver corrompido
        setUser(null);
      }
    }

    setLoading(false);
  }

  useEffect(() => {
    loadUser();

    // Adiciona interceptor de resposta
    const interceptor = api.interceptors.response.use(
      response => response,
      async error => {
        const requestUrl = String(error.config?.url || '');
        const isAuthEndpoint =
          requestUrl.includes('/login') ||
          requestUrl.includes('/register') ||
          requestUrl.includes('/logout');

        if (error.response?.status === 401 && !isAuthEndpoint) {
          await clearLocalSession();
        }
        return Promise.reject(error);
      }
    );

    // Remove interceptor ao desmontar
    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);