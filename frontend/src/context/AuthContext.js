import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

// 1. Create context
const AuthContext = createContext();

// 2. Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Login function
  const login = (userData) => {
    setUser(userData);
    navigate("/dashboard"); // redirect after login
  };

  // Logout function
  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};