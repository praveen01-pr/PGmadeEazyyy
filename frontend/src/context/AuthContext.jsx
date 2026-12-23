'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { API_BASE_URL } from '../services/api';

const AuthContext = createContext(null);

const normalizeUser = (userObj) => {
  if (!userObj) return null;
  const normalizedRole = (
    userObj.role ||
    userObj.userType?.replace('ROLE_', '') ||
    ''
  ).toLowerCase();
  return {
    ...userObj,
    role: normalizedRole,
    userType: userObj.userType || (normalizedRole ? `ROLE_${normalizedRole.toUpperCase()}` : undefined),
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = Cookies.get('token');
    const userData = Cookies.get('user');

    if (token && userData) {
      try {
        const userDataObj = normalizeUser(JSON.parse(userData));
        setUser(userDataObj);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      } catch {
        Cookies.remove('token');
        Cookies.remove('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);

      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email,
        password
      }, {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const { token, userType, id, name, email: userEmail } = response.data;

      if (token && userType && id) {
        const normalizedUser = normalizeUser({
          id,
          role: userType.toLowerCase(),
          userType: `ROLE_${userType.toUpperCase()}`,
          name,
          email: userEmail
        });

        Cookies.set('token', token, { expires: 1 });
        Cookies.set('user', JSON.stringify(normalizedUser), { expires: 1 });

        setUser(normalizedUser);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        axios.defaults.headers.common['Content-Type'] = 'application/json';

        return true;
      }

      throw new Error('Invalid credentials');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      console.error('Login error:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    Cookies.remove('token');
    Cookies.remove('user');
    setUser(null);
    setError(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  const isAuthenticated = () => {
    const token = Cookies.get('token');
    return !!token;
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      error,
      login,
      logout,
      isAuthenticated
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};