import React from 'react'

export default function CardWidget({ title, value, children }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border">
      <div className="text-sm text-slate-400">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-slate-500 mt-2">{children}</div>
    </div>
  )
}
