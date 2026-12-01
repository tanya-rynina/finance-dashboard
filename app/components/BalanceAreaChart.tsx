'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function BalanceAreaChart({ transactions }: { transactions: any[] }) {
  // Сортируем по дате (от старых к новым)
  const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  // Считаем накопительный баланс
  let currentBalance = 0
  const data = sorted.map((t) => {
    currentBalance += t.amount
    return {
      date: new Date(t.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
      balance: currentBalance,
    }
  })

  if (data.length === 0) return <div className="flex items-center justify-center h-full text-gray-400">Нет данных для графика</div>

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#059669" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} tickFormatter={(value) => `${value / 1000}k`} />
        <Tooltip 
          formatter={(value: number) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value)}
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
        />
        <Area name="Баланс" type="monotone" dataKey="balance" stroke="#059669" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" /> </AreaChart>
    </ResponsiveContainer>
  )
}