import { useState, useCallback } from 'react';
import axios from 'axios';
import { useLocalStorage } from './useLocalStorage';

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({ token: null, isAuthenticated: false });
  const [storedToken, setStoredToken] = useLocalStorage<string | null>('authToken', null);

  const login = useCallback(async (username: string, password: string) => {
    try {
      const response = await axios.post('/api/users/login', { username, password });
      const { token } = response.data;
      setAuthState({ token, isAuthenticated: true });
      setStoredToken(token);
    } catch (error) {
      console.error('Login failed', error);
      throw new Error('Login failed');
    }
  }, [setStoredToken]);

  const logout = useCallback(() => {
    setAuthState({ token: null, isAuthenticated: false });
    setStoredToken(null);
  }, [setStoredToken]);

  return { ...authState, login, logout };
};