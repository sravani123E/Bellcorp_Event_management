import React, { createContext, useState, useEffect } from 'react'
import api from '../api'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('bc_auth')
    if (stored) {
      const parsed = JSON.parse(stored)
      setUser(parsed.user)
      setToken(parsed.token)
      api.defaults.headers.common['Authorization'] = `Bearer ${parsed.token}`
    }
  }, [])

  const saveAuth = (user, token) => {
    setUser(user); setToken(token);
    localStorage.setItem('bc_auth', JSON.stringify({ user, token }));
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  }

  const logout = () => {
    setUser(null); setToken(null);
    localStorage.removeItem('bc_auth');
    delete api.defaults.headers.common['Authorization'];
  }

  return (
    <AuthContext.Provider value={{ user, token, saveAuth, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
