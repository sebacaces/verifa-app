
import React from 'react';
import { Screen } from '../types';

interface FeeHistoryProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const FeeHistory: React.FC<FeeHistoryProps> = ({ onBack, onNavigate }) => {
  const feeTransactions = [
    {
      group: "Octubre",
      items: [
        { title: "Tarifa de Adenda - ID #3482", date: "12 Oct, 2023 • 14:20", amount: "- $4.25", icon: "edit_note", color: "primary" },
        { title: "Servicio de Plataforma - ID #3412", date: "05 Oct, 2023 • 09:15", amount: "- $12.00", icon: "account_balance", color: "indigo" },
        { title: "Tarifa de Adenda - ID #3398", date: "01 Oct, 2023 • 18:45", amount: "- $3.50", icon: "edit_note", color: "primary" }
      ]
    },
    {
      group: "Septiembre",
      items: [
        { title: "Servicio de Plataforma - ID #2982", date: "28 Sep, 2023 • 11:30", amount: "- $22.40", icon: "account_balance", color: "indigo" },
        { title: "Servicio de Plataforma - ID #2910", date: "15 Sep, 2023 • 10:05", amount: "- $8.15", icon: "account_balance", color: "indigo" }
      ]
    },
    {
      group: "Agosto",
      items: [
        { title: "Servicio de Plataforma - ID #2451", date: "22 Ago, 2023 • 22:10", amount: "- $15.00", icon: "account_balance", color: "indigo" }
      ]
    }
  ];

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
        <h1 className="text-3xl font-black tracking-tight mb-6 text-slate-900 dark:text-white leading-tight">Historial de Comisiones</h1>
      </header>

      {/* Summary Banner */}
      <div className="px-6 mb-8">
        <div className="bg-primary/5 border border-primary/10 rounded-[28px] p-6 flex justify-between items-center">
            <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">Total Pagado (Mes)</p>
                <p className="text-2xl font-black text-primary">$19.75</p>
            </div>
            <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl font-black">receipt_long</span>
            </div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {feeTransactions.map((group, idx) => (
          <section key={idx} className="mb-10">
            <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 mb-5 px-1">{group.group}</h2>
            <div className="space-y-4">
              {group.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white dark:bg-slate-800/40 p-4.5 rounded-[24px] border border-slate-200 dark:border-white/5 shadow-sm active:scale-[0.98] transition-all group">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                    item.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-indigo-500/10 text-indigo-500'
                  }`}>
                    <span className="material-symbols-outlined text-2xl font-bold">{item.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[15px] font-black text-slate-900 dark:text-white tracking-tight leading-tight">{item.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">{item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-black tracking-tight text-danger">
                      {item.amount}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="pt-8 pb-10 text-center opacity-40">
           <span className="material-symbols-outlined text-4xl mb-2 text-slate-400">inventory_2</span>
           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">No hay registros más antiguos</p>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>
    </div>
  );
};

export default FeeHistory;