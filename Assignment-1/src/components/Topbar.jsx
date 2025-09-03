import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function Topbar({ setOpen }) {
  const { user, logout } = useAuth()
  return (
    <div className="flex items-center justify-between p-4 border-b bg-white md:ml-64">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 border rounded" onClick={() => setOpen(s => !s)} aria-label="Toggle sidebar">☰</button>
        <div className="text-lg font-semibold">Dashboard</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-slate-600 truncate w-44">{user?.name || user?.username || user?.email}</div>
        <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
      </div>
    </div>
  )
}
