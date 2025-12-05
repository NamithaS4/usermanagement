// src/hooks/useAuth.ts
import { useState, useCallback } from 'react';
import { api } from '../services/api';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Always check localStorage directly
  const isAuthenticated = !!localStorage.getItem('token');
  
  // Get user from localStorage
  const getUser = () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  };

  const login = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Attempting login...');
      const data = await api.login(email, password);
      
      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      
      console.log('Login successful! Token saved.');
      
      // Force state update by reloading the page
      window.location.href = '/';
      
      return data;
    } catch (err: any) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Attempting signup...');
      const data = await api.signup(name, email, password);
      
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      
      console.log('Signup successful! Token saved.');
      
      // Force state update by reloading the page
      window.location.href = '/';
      
      return data;
    } catch (err: any) {
      setError(err.message || 'Signup failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    console.log('Logging out...');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    
    // Force reload to clear all state
    window.location.href = '/login';
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    user: getUser(),
    isAuthenticated,
    loading,
    error,
    login,
    signup,
    logout,
    clearError
  };
};