import React, { createContext, useContext, useState, useEffect } from 'react'
import { authApi } from '../services/api'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth token
    const storedUser = localStorage.getItem('logifleet_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('logifleet_user')
        localStorage.removeItem('logifleet_token')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const response = await authApi.login({ email: email.trim(), password })
    if (!response?.user) {
      throw new Error('Login failed')
    }
    setUser(response.user)
    localStorage.setItem('logifleet_user', JSON.stringify(response.user))
    localStorage.setItem('logifleet_token', response.token)
    return response.user
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('logifleet_user')
    localStorage.removeItem('logifleet_token')
  }

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('logifleet_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      updateProfile,
      loading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  )
}
