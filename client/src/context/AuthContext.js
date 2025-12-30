import React, { createContext, useState } from 'react';
import { authAPI } from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await authAPI.login(email, password);
      
      if (response.success && response.user) {
        setIsAdmin(true);
        setUser(response.user);
        // Store user info in localStorage for persistence
        localStorage.setItem('adminUser', JSON.stringify(response.user));
        localStorage.setItem('isAdmin', 'true');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setIsAdmin(false);
    setUser(null);
    localStorage.removeItem('adminUser');
    localStorage.removeItem('isAdmin');
  };

  // Check if user is already logged in (on app load)
  React.useEffect(() => {
    const savedUser = localStorage.getItem('adminUser');
    const savedIsAdmin = localStorage.getItem('isAdmin');
    
    if (savedIsAdmin === 'true' && savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setIsAdmin(true);
        setUser(userData);
      } catch (err) {
        console.error('Error parsing saved user:', err);
        logout();
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ 
      isAdmin, 
      user,
      login, 
      logout,
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
