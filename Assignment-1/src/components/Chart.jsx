import React from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'

export default function Chart({ data }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Title */}
      <h3 className="mb-4 text-lg font-semibold text-slate-700">
        📊 Posts per User
      </h3>

      {/* Chart Container */}
      <div className="h-64 w-full">
        <ResponsiveContainer>
          <BarChart data={data} barSize={40}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: '#f3f4f6' }}
              contentStyle={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                border: '1px solid #e5e7eb',
                fontSize: '0.875rem',
              }}
            />
            <Bar
              dataKey="posts"
              fill="#6366f1" // Indigo
              radius={[8, 8, 0, 0]} // Rounded top corners
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
