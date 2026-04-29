import React, { createContext, useContext, useEffect, useState } from "react";
import { getAuth, setAuth, clearAuth } from "../utils/storage";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    if (auth) {
      setUser(auth.user);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (authData) => {
    setAuth(authData);
    setUser(authData.user);
    setIsAuthenticated(true);
  };

  const logout = () => {
    clearAuth();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};