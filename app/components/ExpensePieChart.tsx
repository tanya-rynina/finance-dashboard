'use client'

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Сделали цвета контрастными (изумрудный, синий, оранжевый, черный, серый)
const COLORS = ['#059669', '#3b82f6', '#f59e0b', '#111827', '#6b7280', '#ec4899']

export default function ExpensePieChart({ transactions }: { transactions: any[] }) {
  const expenses = transactions.filter((t) => t.type === 'expense')
  
  const data = expenses.reduce((acc: any[], current) => {
    const existing = acc.find((item) => item.name === current.category)
    if (existing) {
      existing.value += Math.abs(current.amount)
    } else {
      acc.push({ name: current.category, value: Math.abs(current.amount) })
    }
    return acc
  }, [])

  if (data.length === 0) return <div className="flex items-center justify-center h-full text-gray-400">Нет данных о расходах</div>

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
        <Pie
          data={data}
          cx="40%" // Сдвинули чуть влево, чтобы освободить место для легенды
          cy="50%"
          innerRadius={50} // Уменьшили радиусы, чтобы точно влезло
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value: number) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value)}
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
        />
        {/* Легенду перенесли вправо по вертикали */}
        <Legend 
          layout="vertical" 
          verticalAlign="middle" 
          align="right"
          iconType="circle" 
          wrapperStyle={{ fontSize: '14px', color: '#374151' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}