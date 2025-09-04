import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, User, X } from 'lucide-react'

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black/40 z-20 md:hidden transition-opacity ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setOpen(false)}
      ></div>

      <aside
        className={`fixed inset-y-0 left-0 transform ${
          open ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition-transform duration-300 
        bg-white w-64 border-r z-30 flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <span className="text-lg font-bold text-indigo-600">
            MERN Dashboard
          </span>
          {/* Close button for mobile */}
          <button
            className="md:hidden p-2 rounded hover:bg-slate-100"
            onClick={() => setOpen(false)}
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex-1 space-y-1 px-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
              }`
            }
          >
            <User className="w-5 h-5" />
            Profile
          </NavLink>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t text-xs text-slate-400">
          Demo project • Use any email to login
        </div>
      </aside>
    </>
  )
}
