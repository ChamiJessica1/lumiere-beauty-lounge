import { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../services/api.js';
import { AUTH_STORAGE_KEY } from '../constants/auth.js';

const AuthContext = createContext(null);

function loadStored() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadStored);

  function persist(next) {
    setAuth(next);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
  }

  async function login(email, password) {
    const { token, user } = await api.login({ email, password });
    persist({ token, user });
    return user;
  }

  async function signup(name, email, password) {
    const { token, user } = await api.signup({ name, email, password });
    persist({ token, user });
    return user;
  }

  function logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuth({ user: null, token: null });
  }

  // The axios response interceptor dispatches this on a 401 from any
  // request, so an expired/invalid token logs the user out everywhere.
  useEffect(() => {
    window.addEventListener('auth:logout', logout);
    return () => window.removeEventListener('auth:logout', logout);
  }, []);

  return (
    <AuthContext.Provider value={{ ...auth, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
