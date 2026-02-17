import React from 'react';
import { Screen } from '../types';

interface BlockManagementProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const BlockManagement: React.FC<BlockManagementProps> = ({ onBack, onNavigate }) => {
  const blockedUsers = [
    { name: '@crypto_king22', date: 'Bloqueado el 12 Oct 2023', icon: 'person' },
    { name: 'Elena Martínez', date: 'Bloqueado el 28 Sep 2023', icon: 'account_circle' },
    { name: 'BlockHunter_X', date: 'Bloqueado el 05 Ago 2023', icon: 'face' },
    { name: 'ScamDetector_01', date: 'Bloqueado el 15 Jul 2023', icon: 'sentiment_very_dissatisfied' },
  ];

  return (
    <div className="w-full max-w-[430px] mx-auto bg-background-light dark:bg-background-dark flex flex-col relative overflow-hidden shadow-2xl min-h-screen font-sans text-slate-900 dark:text-slate-100">
      <style>{`
        .ios-search-blur {
            backdrop-filter: blur(10px);
        }
      `}</style>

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
        <h1 className="text-lg font-bold">Gestión de Bloqueos</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {/* Search Bar */}
        <div className="mt-6 mb-8">
          <div className="relative group">
            <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
            <input 
              className="w-full bg-slate-200/50 dark:bg-primary/10 border-none rounded-[18px] py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/50 placeholder:text-slate-500 dark:placeholder:text-slate-400 outline-none transition-all shadow-inner" 
              placeholder="Buscar usuario bloqueado..." 
              type="text"
            />
          </div>
        </div>

        {/* List Header */}
        <div className="flex items-center justify-between mb-5 px-1">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Usuarios Restringidos</h2>
          <span className="text-[10px] bg-red-500/10 text-red-500 px-3 py-1 rounded-full font-black uppercase tracking-widest border border-red-500/10">
            {blockedUsers.length} Usuarios
          </span>
        </div>

        {/* User Cards */}
        <div className="space-y-4">
          {blockedUsers.map((user, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-card-dark rounded-[24px] p-5 border border-slate-200 dark:border-white/5 flex items-center justify-between shadow-sm active:scale-[0.98] transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-primary/20 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                  <span className="material-icons-round text-2xl">{user.icon}</span>
                </div>
                <div>
                  <h3 className="font-black text-sm tracking-tight text-slate-900 dark:text-white leading-tight">{user.name}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-1">{user.date}</p>
                </div>
              </div>
              <button 
                className="px-5 py-2.5 text-xs font-black uppercase tracking-widest text-primary bg-primary/10 dark:bg-primary/20 rounded-full active:scale-95 transition-all hover:bg-primary hover:text-white shadow-sm"
              >
                Desbloquear
              </button>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-12 p-6 bg-slate-100 dark:bg-white/5 rounded-[28px] border-2 border-dashed border-slate-200 dark:border-white/5">
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 px-4 leading-relaxed font-bold italic opacity-80">
            "Los usuarios bloqueados no podrán enviarte solicitudes de préstamo ni interactuar con tus ofertas activas."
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

export default BlockManagement;