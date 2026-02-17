
import React from 'react';

interface PasswordSuccessProps {
  onReturn: () => void;
}

const PasswordSuccess: React.FC<PasswordSuccessProps> = ({ onReturn }) => {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      {/* Background Decoration for Fintech Vibe */}
      <div className="fixed top-0 left-0 -z-10 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] -left-[10%] w-[50%] h-[30%] bg-primary/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Status Bar Spacer (iOS) */}
      <div className="h-12 w-full flex justify-between items-center px-8 shrink-0">
        <span className="text-sm font-semibold text-slate-900 dark:text-white opacity-0">9:41</span>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 w-full max-w-md mx-auto">
        {/* Success Animation/Icon Container */}
        <div className="relative mb-10 group">
          {/* Decorative Glow */}
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse"></div>
          <div className="relative flex items-center justify-center w-32 h-32 bg-primary/10 rounded-full border border-primary/20 shadow-inner transition-transform group-hover:scale-105 duration-500">
            <div className="flex items-center justify-center w-24 h-24 bg-primary rounded-full shadow-2xl shadow-primary/40 animate-in zoom-in duration-500">
              <span className="material-symbols-outlined text-white text-6xl font-black fill-icon">check</span>
            </div>
          </div>
        </div>

        {/* Text Feedback */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Contraseña actualizada correctamente
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed max-w-xs mx-auto font-medium">
            Por tu seguridad, es posible que se hayan cerrado el resto de tus sesiones activas en otros dispositivos.
          </p>
        </div>

        {/* Action Button */}
        <div className="w-full mt-12 px-2">
          <button 
            onClick={onReturn}
            className="w-full py-5 px-6 bg-primary hover:bg-primary/90 text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Volver a Ajustes
          </button>
        </div>
      </main>

      {/* Bottom Navigation Bar (Refined based on HTML) */}
      <nav className="w-full max-w-md mx-auto bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-8 pt-3 px-8 shrink-0">
        <div className="flex justify-between items-center opacity-40 grayscale pointer-events-none">
          {/* Home */}
          <div className="flex flex-col items-center gap-1">
            <span className="material-symbols-outlined text-slate-400">home</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Home</span>
          </div>
          {/* Wallet */}
          <div className="flex flex-col items-center gap-1">
            <span className="material-symbols-outlined text-slate-400">account_balance_wallet</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Wallet</span>
          </div>
          {/* Comunidad */}
          <div className="flex flex-col items-center gap-1">
            <span className="material-symbols-outlined text-slate-400">groups</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Comunidad</span>
          </div>
          {/* Ajustes (Active) */}
          <div className="flex flex-col items-center gap-1 text-primary opacity-100 grayscale-0">
            <div className="relative">
              <span className="material-symbols-outlined fill-icon">settings</span>
              <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-primary rounded-full"></div>
            </div>
            <span className="text-[10px] font-bold text-primary uppercase">Ajustes</span>
          </div>
        </div>
        {/* iOS Home Indicator Spacer */}
        <div className="mt-5 flex justify-center">
          <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
        </div>
      </nav>

      <style>{`
        @keyframes zoom-in {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-in { animation-fill-mode: both; }
        .zoom-in { animation-name: zoom-in; }
      `}</style>
    </div>
  );
};

export default PasswordSuccess;
