import React from 'react';
import { Screen } from '../types';

interface BlockHistoryProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const BlockHistory: React.FC<BlockHistoryProps> = ({ onBack, onNavigate }) => {
  const historyEvents = [
    { name: '@crypto_king22', action: 'Bloqueado', date: '12 Oct 2023 • 14:20', icon: 'block', status: 'active' },
    { name: 'Elena Martínez', action: 'Bloqueado', date: '28 Sep 2023 • 09:15', icon: 'block', status: 'active' },
    { name: '@user_9921', action: 'Desbloqueado', date: '15 Ago 2023 • 18:45', icon: 'undo', status: 'cleared' },
    { name: 'BlockHunter_X', action: 'Bloqueado', date: '05 Ago 2023 • 11:30', icon: 'block', status: 'active' },
    { name: 'ScamDetector_01', action: 'Bloqueado', date: '15 Jul 2023 • 10:05', icon: 'block', status: 'active' },
    { name: '@fake_investor', action: 'Desbloqueado', date: '02 Jun 2023 • 22:10', icon: 'undo', status: 'cleared' },
  ];

  return (
    <div className="w-full max-w-[430px] mx-auto bg-background-light dark:bg-background-dark flex flex-col relative overflow-hidden shadow-2xl min-h-screen font-sans text-slate-900 dark:text-slate-100">
      
      {/* Status Bar */}
      <div className="px-8 pt-12 pb-3 flex justify-between items-center text-xs font-semibold shrink-0">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <span className="material-icons-round text-[14px]">signal_cellular_alt</span>
          <span className="material-icons-round text-[14px]">wifi</span>
          <span className="material-icons-round text-[14px]">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-20 shrink-0 border-b border-slate-200 dark:border-white/5">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-start text-primary active:opacity-50 transition-opacity"
        >
          <span className="material-icons-round">arrow_back_ios</span>
        </button>
        <h1 className="text-lg font-bold">Historial de Bloqueos</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {/* Search Bar */}
        <div className="mt-6 mb-8">
          <div className="relative group">
            <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
            <input 
              className="w-full bg-slate-200/50 dark:bg-primary/10 border-none rounded-[18px] py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/50 placeholder:text-slate-500 dark:placeholder:text-slate-400 outline-none transition-all shadow-inner" 
              placeholder="Buscar en el historial..." 
              type="text"
            />
          </div>
        </div>

        {/* Timeline Header */}
        <div className="flex items-center justify-between mb-5 px-1">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Registro cronológico</h2>
          <span className="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full font-black uppercase tracking-widest border border-primary/10">
            {historyEvents.length} Eventos
          </span>
        </div>

        {/* History List */}
        <div className="space-y-4">
          {historyEvents.map((event, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-card-dark rounded-[24px] p-5 border border-slate-200 dark:border-white/5 flex items-center justify-between shadow-sm active:scale-[0.98] transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                  event.status === 'active' ? 'bg-red-500/10 text-red-500' : 'bg-success/10 text-success'
                }`}>
                  <span className="material-icons-round text-2xl">{event.icon}</span>
                </div>
                <div>
                  <h3 className="font-black text-sm tracking-tight text-slate-900 dark:text-white leading-tight">
                    {event.action}: {event.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-1">{event.date}</p>
                </div>
              </div>
              <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg ${
                event.status === 'active' ? 'bg-red-500/5 text-red-400' : 'bg-success/5 text-success'
              }`}>
                {event.status === 'active' ? 'Bloqueado' : 'Limpio'}
              </span>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-12 p-6 bg-slate-100 dark:bg-white/5 rounded-[28px] border-2 border-dashed border-slate-200 dark:border-white/5">
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 px-4 leading-relaxed font-bold italic opacity-80">
            "Este historial registra todas las acciones preventivas tomadas por seguridad de tu cuenta. Los desbloqueos permiten que el usuario vuelva a ver tus ofertas públicas."
          </p>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 px-6 pb-9 pt-4 flex justify-between items-center z-50">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">home</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
        </button>
        <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">account_balance_wallet</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 relative">
          <span className="material-icons-round">groups</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
        </button>
        <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary">
          <div className="relative">
            <span className="material-symbols-outlined fill-icon text-primary">person</span>
            <div className="absolute top-0 right-0 size-1.5 bg-primary rounded-full border border-white dark:border-background-dark animate-pulse"></div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
        </button>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>
    </div>
  );
};

export default BlockHistory;