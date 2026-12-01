import { NextResponse } from 'next/server'

const transactions = [
  { id: 1, date: '2026-11-01', category: 'Продукты', amount: -2500, type: 'expense' },
  { id: 2, date: '2026-11-02', category: 'Зарплата', amount: 80000, type: 'income' },
  { id: 3, date: '2026-11-03', category: 'Кафе', amount: -1200, type: 'expense' },
  { id: 4, date: '2026-11-04', category: 'Транспорт', amount: -600, type: 'expense' },
  { id: 5, date: '2026-11-05', category: 'Фриланс', amount: 15000, type: 'income' },
]

export async function GET() {
  // Имитируем задержку сети (чтобы увидеть скелетоны загрузки)
  await new Promise((resolve) => setTimeout(resolve, 800))
  return NextResponse.json(transactions)
}