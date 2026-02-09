import { useState, useEffect } from 'react';
import { DEFAULT_CREDENTIALS } from './credentials';

const AUTH_STORAGE_KEY = 'student_portal_auth';

interface AuthState {
  isAuthenticated: boolean;
  isInitializing: boolean;
}

export function useLocalAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    isInitializing: true,
  });

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    setAuthState({
      isAuthenticated: storedAuth === 'true',
      isInitializing: false,
    });
  }, []);

  const login = (username: string, password: string): boolean => {
    const isValid =
      username === DEFAULT_CREDENTIALS.username &&
      password === DEFAULT_CREDENTIALS.password;

    if (isValid) {
      localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      setAuthState({
        isAuthenticated: true,
        isInitializing: false,
      });
    }

    return isValid;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthState({
      isAuthenticated: false,
      isInitializing: false,
    });
  };

  return {
    isAuthenticated: authState.isAuthenticated,
    isInitializing: authState.isInitializing,
    login,
    logout,
  };
}
