'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { checkAuth, logout as logoutApi } from '@/lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);     // { email } or null
  const [loading, setLoading] = useState(true);  // true while checking cookie

  useEffect(() => {
    checkAuth()
      .then((data) => setAdmin(data))
      .catch(() => setAdmin(null))
      .finally(() => setLoading(false));
  }, []);

  const loginSuccess = (data) => {
    setAdmin(data);
  };

  const logout = async () => {
    await logoutApi();
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, loginSuccess, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
