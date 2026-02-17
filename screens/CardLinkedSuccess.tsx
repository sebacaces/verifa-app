
import React from 'react';
import { Screen } from '../types';

interface CardLinkedSuccessProps {
  onReturn: () => void;
  onNavigate: (screen: Screen) => void;
}

const CardLinkedSuccess: React.FC<CardLinkedSuccessProps> = ({ onReturn, onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="fixed top-0 inset-x-0 h-96 bg-gradient-to-b from-primary/20 via-primary/5 to-transparent pointer-events-none"></div>

      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-6 shrink-0 z-50">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      <main className="flex-grow flex flex-col items-center justify-center px-8 text-center pb-32 relative z-10">
        {/* Animated Success Visual */}
        <div className="relative mb-12">
          {/* Striking Checkmark with Glow Layers */}
          <div className="relative size-36 flex items-center justify-center">
            {/* Outer soft glow */}
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[40px] animate-pulse"></div>
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-4 border-primary/10 border-t-primary animate-[spin_3s_linear_infinite]"></div>
            {/* Inner solid ring */}
            <div className="absolute inset-2 rounded-full border-[1.5px] border-primary/40"></div>
            
            {/* Central Circle with Checkmark */}
            <div className="relative size-24 bg-gradient-to-br from-primary to-blue-700 rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 animate-[scale-in_0.6s_ease-out]">
              <span className="material-symbols-outlined text-white text-6xl font-black fill-icon drop-shadow-lg">check_circle</span>
            </div>

            {/* Floating verification dots */}
            <div className="absolute -top-1 -right-1 size-6 bg-success rounded-full border-2 border-background-light dark:border-background-dark flex items-center justify-center shadow-lg animate-bounce">
                <span className="material-symbols-outlined text-white text-xs font-black">verified</span>
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-black mb-4 tracking-tight text-slate-900 dark:text-white leading-tight">
          ¡Cuenta vinculada <br/> con éxito!
        </h1>
        
        <p className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs font-medium text-base">
          Tu cuenta bancaria ha sido validada y ya puedes utilizarla para cargar fondos o recibir pagos.
        </p>

        {/* Status Info Card */}
        <div className="mt-12 w-full max-w-xs p-5 bg-white dark:bg-slate-800/40 rounded-[28px] border border-primary/10 flex items-center gap-4 shadow-xl backdrop-blur-sm group hover:scale-105 transition-transform">
          <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <span className="material-symbols-outlined text-2xl">account_balance</span>
          </div>
          <div className="text-left">
            <p className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em] mb-0.5">Estado</p>
            <p className="text-[15px] font-black text-primary tracking-tight">Operativa y Validada</p>
          </div>
        </div>
      </main>

      {/* Primary Action Button Fixed Container */}
      <div className="fixed bottom-28 left-0 right-0 px-6 z-40 flex justify-center pointer-events-none">
        <button 
          onClick={onReturn}
          className="w-full max-w-[382px] bg-primary hover:bg-primary/90 text-white font-black py-5 rounded-[22px] shadow-2xl shadow-primary/30 transition-all active:scale-[0.96] pointer-events-auto text-lg flex items-center justify-center gap-3"
        >
          Volver a Ajustes
          <span className="material-symbols-outlined">settings_backup_restore</span>
        </button>
      </div>

      {/* Bottom Navigation Fixed Width Container */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <nav className="w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-primary/10 px-6 pb-9 pt-4 flex justify-between items-center pointer-events-auto">
          <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
          </button>
          <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">groups</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
          </button>
          <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary relative">
            <span className="material-symbols-outlined fill-icon">person</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
            <div className="w-1.5 h-1.5 bg-primary rounded-full absolute -top-1 -right-1 animate-pulse"></div>
          </button>
        </nav>
      </div>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-1.5 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>

      <style>{`
        @keyframes scale-in {
          0% { transform: scale(0.5); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default CardLinkedSuccess;
