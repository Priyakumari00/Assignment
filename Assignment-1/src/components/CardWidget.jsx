import React from 'react'
import { cn } from "../lib/utils"

export default function CardWidget({ title, value, icon: Icon, children }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg 
                    transition-shadow duration-300 flex flex-col gap-3">
      
      {/* Header with optional Icon */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        {Icon && (
          <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {/* Value */}
      <h2 className="text-3xl font-bold text-slate-800">{value}</h2>

      {/* Subtext / Children */}
      {children && (
        <p className="text-sm text-slate-500 leading-relaxed">{children}</p>
      )}
    </div>
  )
}
