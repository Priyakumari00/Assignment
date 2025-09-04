import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Menu, LogOut, User } from 'lucide-react'

export default function Topbar({ setOpen }) {
  const { user, logout } = useAuth()

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b bg-white md:ml-64 shadow-sm sticky top-0 z-20">
      {/* Left section: menu + title */}
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5 text-slate-600" />
        </button>

        <h1 className="text-lg font-semibold text-slate-700">Dashboard</h1>
      </div>

      {/* Right section: user + logout */}
      <div className="flex items-center gap-4">
        {/* User info */}
        <div className="flex items-center gap-2 max-w-[10rem] truncate">
          <User className="w-5 h-5 text-slate-500" />
          <span className="text-sm font-medium text-slate-600 truncate">
            {user?.name || user?.username || user?.email}
          </span>
        </div>

        {/* Logout button */}
        <button
          onClick={logout}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </header>
  )
}
