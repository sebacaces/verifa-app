
import React, { useState } from 'react';
import { Screen } from '../types';

interface TransactionHistoryProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

type FilterType = 'Todos' | 'Préstamos' | 'Retiros' | 'Escrow';

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ onBack, onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('Todos');

  const allTransactions = [
    {
      group: "Hoy",
      items: [
        { title: "Desde: @lucas_perez", date: "24 Oct, 2023 • 14:20", amount: "+ $50,000", type: "income", icon: "handshake", color: "primary", category: "Préstamos" },
        { title: "Para: Banco Estado", date: "24 Oct, 2023 • 09:15", amount: "- $12,500", type: "expense", icon: "account_balance", color: "orange", category: "Retiros" }
      ]
    },
    {
      group: "Ayer",
      items: [
        { title: "Escrow: Contrato #88", date: "23 Oct, 2023 • 18:45", amount: "+ $25,000", type: "income", icon: "lock", color: "indigo", category: "Escrow" },
        { title: "Cuota: @maria_p2p", date: "23 Oct, 2023 • 11:30", amount: "- $5,200", type: "expense", icon: "payments", color: "primary", category: "Préstamos" }
      ]
    },
    {
      group: "Esta semana",
      items: [
        { title: "Escrow: Compra Dominio", date: "20 Oct, 2023 • 15:40", amount: "+ $8,200", type: "income", icon: "security", color: "indigo", category: "Escrow" },
        { title: "Desde: @sarah_k", date: "19 Oct, 2023 • 10:05", amount: "+ $850", type: "income", icon: "request_quote", color: "primary", category: "Préstamos" }
      ]
    },
    {
      group: "15 de Octubre",
      items: [
        { title: "Para: Banco Falabella", date: "15 Oct, 2023 • 22:10", amount: "- $30,000", type: "expense", icon: "account_balance", color: "orange", category: "Retiros" },
        { title: "Inversión: @mrossi", date: "15 Oct, 2023 • 14:20", amount: "- $4,500", type: "expense", icon: "outbound", color: "primary", category: "Préstamos" }
      ]
    },
    {
      group: "Septiembre",
      items: [
        { title: "Cierre: Contrato #442", date: "28 Sep, 2023 • 11:15", amount: "+ $1,200", type: "income", icon: "verified", color: "indigo", category: "Escrow" },
        { title: "Para: @elena_r", date: "28 Sep, 2023 • 09:30", amount: "- $1,200", type: "expense", icon: "payments", color: "primary", category: "Préstamos" }
      ]
    }
  ];

  const filteredTransactions = allTransactions.map(group => ({
    ...group,
    items: group.items.filter(item => activeFilter === 'Todos' || item.category === activeFilter)
  })).filter(group => group.items.length > 0);

  const filters: FilterType[] = ['Todos', 'Préstamos', 'Retiros', 'Escrow'];

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300 relative">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-6 shrink-0 z-50">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      <header className="px-6 pt-4 pb-2 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined font-bold">chevron_left</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 active:scale-90 transition-transform">
            <span className="material-symbols-outlined font-bold">search</span>
          </button>
        </div>
        <h1 className="text-3xl font-black tracking-tight mb-6 text-slate-900 dark:text-white leading-tight">Actividad completa</h1>
      </header>

      {/* Filters */}
      <div className="px-6 mb-6 overflow-hidden shrink-0">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all active:scale-95 shadow-lg ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-primary/20'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 shadow-none'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((group, idx) => (
            <section key={idx} className="mb-10">
              <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 mb-5 px-1">{group.group}</h2>
              <div className="space-y-4">
                {group.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white dark:bg-slate-800/40 p-4.5 rounded-[24px] border border-slate-200 dark:border-white/5 shadow-sm active:scale-[0.98] transition-all group">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                      item.color === 'primary' ? 'bg-primary/10 text-primary' : 
                      item.color === 'orange' ? 'bg-orange-500/10 text-orange-500' :
                      item.color === 'indigo' ? 'bg-indigo-500/10 text-indigo-500' : 'bg-slate-100 text-slate-500'
                    }`}>
                      <span className="material-symbols-outlined text-2xl font-bold">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[15px] font-black text-slate-900 dark:text-white tracking-tight leading-tight">{item.title}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">{item.date}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-[15px] font-black tracking-tight ${item.type === 'income' ? 'text-success' : 'text-danger'}`}>
                        {item.amount}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <span className="material-symbols-outlined text-6xl mb-4 text-slate-400">content_paste_off</span>
            <p className="text-sm font-bold uppercase tracking-widest text-slate-500">No hay movimientos en esta categoría</p>
          </div>
        )}

        <div className="pt-8 pb-10 text-center opacity-40">
           <span className="material-symbols-outlined text-4xl mb-2 text-slate-400">hourglass_empty</span>
           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Fin del historial</p>
        </div>
      </main>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-1.5 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>
    </div>
  );
};

export default TransactionHistory;
