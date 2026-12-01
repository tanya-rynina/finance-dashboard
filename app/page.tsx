'use client'

import { useQuery } from '@tanstack/react-query'

export default function Home() {
  // Запрашиваем данные из нашего API
  const { data: transactions, isLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: async () => {
      const res = await fetch('/api/transactions')
      if (!res.ok) throw new Error('Network response was not ok')
      return res.json()
    },
  })

  // Считаем суммы
  const income = transactions?.filter((t: any) => t.type === 'income').reduce((acc: number, t: any) => acc + t.amount, 0) || 0
  const expense = Math.abs(transactions?.filter((t: any) => t.type === 'expense').reduce((acc: number, t: any) => acc + t.amount, 0) || 0)
  const balance = income - expense

  // Форматирование чисел
  const formatMoney = (amount: number) => new Intl.NumberFormat('ru-RU').format(amount) + ' ₽'

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* 1. САЙДБАР (Глубокий изумрудный/черный) */}
      <aside className="w-64 bg-emerald-950 text-white flex-col hidden md:flex shadow-xl z-10">
        <div className="p-6 text-2xl font-bold border-b border-emerald-900 tracking-wide flex items-center gap-2">
          <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
          FinDash
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block p-3 bg-emerald-800 rounded-lg text-white font-medium shadow-sm transition-all">Обзор</a>
          <a href="#" className="block p-3 text-emerald-100 hover:bg-emerald-900 hover:text-white rounded-lg transition-colors">Транзакции</a>
          <a href="#" className="block p-3 text-emerald-100 hover:bg-emerald-900 hover:text-white rounded-lg transition-colors">Настройки</a>
        </nav>
      </aside>

      {/* 2. ОСНОВНАЯ ЧАСТЬ */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Шапка (Header) - Белая с черным текстом */}
        <header className="bg-white border-b border-gray-200 p-6 flex justify-between items-center shadow-sm z-0">
          <h1 className="text-2xl font-bold text-black">Обзор финансов</h1>
          <button className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm font-medium">
            + Добавить
          </button>
        </header>

        {/* Рабочая область */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Сетка KPI-карточек (Белые карточки, изумрудные акценты) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-t-4 border-t-emerald-500">
              <p className="text-sm text-gray-500 font-medium mb-1 uppercase tracking-wider">Общий доход</p>
              {isLoading ? (
                <div className="h-9 w-32 bg-gray-200 animate-pulse rounded mt-2"></div>
              ) : (
                <p className="text-3xl font-bold text-emerald-600">{formatMoney(income)}</p>
              )}
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-t-4 border-t-black">
              <p className="text-sm text-gray-500 font-medium mb-1 uppercase tracking-wider">Общий расход</p>
              {isLoading ? (
                <div className="h-9 w-32 bg-gray-200 animate-pulse rounded mt-2"></div>
              ) : (
                <p className="text-3xl font-bold text-black">{formatMoney(expense)}</p>
              )}
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-t-4 border-t-emerald-800">
              <p className="text-sm text-gray-500 font-medium mb-1 uppercase tracking-wider">Текущий баланс</p>
              {isLoading ? (
                <div className="h-9 w-32 bg-gray-200 animate-pulse rounded mt-2"></div>
              ) : (
                <p className="text-3xl font-bold text-emerald-900">{formatMoney(balance)}</p>
              )}
            </div>
          </div>

          {/* Графики */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-80 flex items-center justify-center text-gray-400">
              [Здесь будет круговая диаграмма]
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-80 flex items-center justify-center text-gray-400">
              [Здесь будет линейный график]
            </div>
          </div>

          {/* Таблица */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-64 flex items-center justify-center text-gray-400">
            [Здесь будет таблица последних транзакций]
          </div>
          
        </div>
      </main>
    </div>
  );
}