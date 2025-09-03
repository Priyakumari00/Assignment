import React, { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user))
  }, [user])

  const login = async ({ email, password }) => {
    setLoading(true)
    try {
      // demo: fetch a sample user from jsonplaceholder
      const res = await axios.get('https://jsonplaceholder.typicode.com/users/1')
      const userObj = { ...res.data, email }
      setUser(userObj)
      toast.success('Logged in')
      setLoading(false)
      return { success: true }
    } catch (err) {
      setLoading(false)
      toast.error('Login failed')
      return { success: false, error: err.message }
    }
  }

  const signup = async ({ name, email }) => {
    setLoading(true)
    try {
      // demo signup: create local user
      const demoUser = { id: Date.now(), name, email }
      setUser(demoUser)
      toast.success('Account created')
      setLoading(false)
      return { success: true }
    } catch (err) {
      setLoading(false)
      toast.error('Signup failed')
      return { success: false, error: err.message }
    }
  }

  const logout = () => {
    setUser(null)
    toast.success('Logged out')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
