import React, { createContext, useState, useEffect, useContext } from 'react';
import api, { tokenStorage } from '../api/client';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const token = await tokenStorage.getItem('access_token');
      if (token) {
        const response = await api.get('/accounts/profile/');
        setUser(response.data);
      }
    } catch (error) {
      console.log('Not authenticated');
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    const response = await api.post('/accounts/login/', { username, password });
    const { access, refresh } = response.data;
    await tokenStorage.setItem('access_token', access);
    await tokenStorage.setItem('refresh_token', refresh);
    const profileResponse = await api.get('/accounts/profile/');
    setUser(profileResponse.data);
    return profileResponse.data;
  };

  const register = async (data) => {
    const response = await api.post('/accounts/register/', data);
    const { tokens, user: userData } = response.data;
    await tokenStorage.setItem('access_token', tokens.access);
    await tokenStorage.setItem('refresh_token', tokens.refresh);
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    await tokenStorage.deleteItem('access_token');
    await tokenStorage.deleteItem('refresh_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
