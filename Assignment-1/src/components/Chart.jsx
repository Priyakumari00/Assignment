import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function Chart({ data }) {
  return (
    <div className="p-4 bg-white rounded-xl border shadow-sm">
      <h3 className="mb-2 font-semibold">Posts per User</h3>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="posts" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
