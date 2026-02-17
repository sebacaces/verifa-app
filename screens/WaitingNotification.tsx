import React from 'react';
import { Screen } from '../types';

interface WaitingNotificationProps {
  onReturn: () => void;
  onNavigate: (screen: Screen) => void;
}

const WaitingNotification: React.FC<WaitingNotificationProps> = ({ onReturn, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col bg-[#0a0f18] text-slate-100 font-sans relative overflow-hidden">
      {/* iOS Status Bar Area */}
      <div className="absolute top-0 left-0 right-0 h-14 flex justify-between items-end px-8 pb-2 z-[60] pointer-events-none">
        <span className="text-sm font-bold text-white opacity-90">9:41</span>
        <div className="flex gap-1.5 items-center opacity-90 text-white">
          <span className="material-icons-round text-[16px]">signal_cellular_alt</span>
          <span className="material-icons-round text-[16px]">wifi</span>
          <span className="material-icons-round text-[16px]">battery_full</span>
        </div>
      </div>

      <style>{`
        .premium-glow {
            box-shadow: 0 0 50px 10px rgba(19, 91, 236, 0.2), 0 0 20px 2px rgba(19, 91, 236, 0.1);
        }
        .bottom-nav-blur {
            background: rgba(10, 15, 24, 0.85);
            backdrop-filter: saturate(180%) blur(20px);
        }
      `}</style>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 pb-48 text-center relative z-10 pt-16">
        {/* Background Decorative Blurs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/25 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-50 h-50 bg-primary/35 rounded-full blur-[80px] -z-10"></div>

        {/* Central Visual */}
        <div className="relative mb-14">
          <div className="absolute inset-0 scale-150 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="relative w-36 h-36 bg-gradient-to-tr from-primary/30 to-primary/10 rounded-full flex items-center justify-center border border-primary/30 premium-glow animate-in zoom-in duration-500">
            <span className="material-icons-round text-primary text-7xl opacity-90">schedule</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-11 h-11 bg-primary rounded-full flex items-center justify-center border-[4px] border-[#0a0f18] shadow-2xl">
            <span className="material-icons-round text-white text-xl font-black">check</span>
          </div>
        </div>

        <div className="space-y-4 max-w-sm mb-12">
          <h1 className="text-3xl font-black tracking-tight text-white leading-tight">
            Notificación enviada <br/> con éxito
          </h1>
          <p className="text-slate-400 leading-relaxed text-base px-2 font-medium">
            El prestamista ha sido notificado. El compromiso quedará pendiente de validación para ser marcado como <span className="text-primary font-black cursor-pointer underline decoration-primary/40 underline-offset-4">Resuelto</span>.
          </p>
        </div>

        {/* Status Card */}
        <div className="w-full max-w-xs bg-white/5 border border-white/10 rounded-[32px] p-6 shadow-2xl backdrop-blur-sm transition-all animate-in slide-in-from-bottom duration-700">
          <div className="flex items-center gap-5">
            <div className="size-14 rounded-2xl bg-primary/15 flex items-center justify-center border border-primary/25">
              <span className="material-symbols-outlined text-primary text-4xl font-light">account_balance_wallet</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">Estado del Depósito</span>
              <div className="flex items-center gap-2 mt-1">
                <div className="size-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981] animate-pulse"></div>
                <span className="text-[15px] font-bold text-slate-200 tracking-tight">Custodia Garantizada</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer & Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="px-6 pb-10 pt-8 bg-gradient-to-t from-[#0a0f18] via-[#0a0f18]/95 to-transparent flex flex-col items-center">
          <button 
            onClick={onReturn}
            className="w-full max-w-md bg-[#135bec] hover:brightness-110 text-white font-black py-5 rounded-2xl shadow-2xl shadow-primary/40 transition-all active:scale-[0.97] mb-8 text-lg flex items-center justify-center h-16 uppercase tracking-widest"
          >
            Volver al Inicio
          </button>

          <nav className="bottom-nav-blur rounded-full border border-white/10 px-6 py-3.5 w-full max-w-sm flex justify-between items-center shadow-2xl">
            <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1">
              <span className="material-icons-round text-primary text-2xl">home</span>
              <span className="text-[10px] font-black uppercase text-primary tracking-widest">Inicio</span>
            </button>
            <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 opacity-50 transition-opacity">
              <span className="material-icons-round text-slate-400 text-2xl">account_balance_wallet</span>
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Wallet</span>
            </button>
            <button className="flex flex-col items-center gap-1 opacity-50">
              <span className="material-icons-round text-slate-400 text-2xl">groups</span>
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Comunidad</span>
            </button>
            <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 opacity-50 transition-opacity">
              <span className="material-icons-round text-slate-400 text-2xl">person</span>
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Perfil</span>
            </button>
          </nav>

          {/* iOS Indicator */}
          <div className="mt-8 flex justify-center">
            <div className="w-32 h-1.5 bg-slate-800 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitingNotification;