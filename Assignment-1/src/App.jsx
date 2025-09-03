import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginSignup from './pages/LoginSignup'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import { useAuth } from './context/AuthContext'

const PrivateRoute = ({ children }) => {
  const { user } = useAuth()
  return user ? children : <Navigate to="/auth" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/auth" element={<LoginSignup />} />
      <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
