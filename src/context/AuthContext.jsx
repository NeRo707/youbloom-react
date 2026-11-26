import { createContext, useState } from 'react';

const AUTH_STORAGE_KEY = 'auth_phone';
const ACCEPTED_PHONE = '+254712345678';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(AUTH_STORAGE_KEY) === ACCEPTED_PHONE;
  });

  const login = (phone) => {
    localStorage.setItem(AUTH_STORAGE_KEY, phone);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

