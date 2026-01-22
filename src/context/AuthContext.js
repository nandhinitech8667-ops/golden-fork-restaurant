// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("restaurant_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // ✅ REAL LOGIN (used after backend auth)
  const login = (userData) => {
    // userData = { id, name, email }
    console.log("AuthContext login:", userData);

    setUser(userData);
    localStorage.setItem("restaurant_user", JSON.stringify(userData));
  };

  // ❌ Register is handled by backend now (keep simple or remove)
  const register = () => {
    throw new Error("Use backend register API");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("restaurant_user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
