import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar({ open, setOpen }) {
  return (
    <aside className={`fixed inset-y-0 left-0 transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform bg-white w-64 border-r z-30`}>
      <div className="p-6">
        <div className="text-xl font-bold">MERN Dashboard</div>
        <nav className="mt-6 space-y-2">
          <NavLink to="/" end className={({isActive}) => `block px-3 py-2 rounded ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'}`}>Dashboard</NavLink>
          <NavLink to="/profile" className={({isActive}) => `block px-3 py-2 rounded ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'}`}>Profile</NavLink>
        </nav>
        <div className="mt-6 text-xs text-slate-400">Demo project • Use any email to login</div>
      </div>
    </aside>
  )
}
