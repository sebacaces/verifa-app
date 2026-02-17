import React from 'react';
import { Screen } from '../types';

interface ReceptionConfirmedProps {
  onReturn: () => void;
  onNavigate: (screen: Screen) => void;
}

const ReceptionConfirmed: React.FC<ReceptionConfirmedProps> = ({ onReturn, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] mx-auto h-screen flex flex-col relative overflow-hidden bg-[#0a0f18] font-sans text-slate-900 dark:text-slate-100 shadow-2xl">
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
        .ios-blur {
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
        }
        .celebration-bg {
            background: radial-gradient(circle at center, rgba(19, 91, 236, 0.15) 0%, transparent 80%);
        }
      `}</style>

      <main className="flex-1 px-6 flex flex-col items-center justify-center text-center celebration-bg relative z-10 overflow-y-auto no-scrollbar pb-32 pt-20">
        {/* Animated Icon */}
        <div className="relative mb-12 group">
          <div className="absolute inset-0 bg-primary/25 blur-[60px] rounded-full scale-150 animate-pulse"></div>
          <div className="relative w-32 h-32 bg-[#135bec] rounded-[48px] flex items-center justify-center shadow-2xl shadow-primary/50 animate-in zoom-in duration-500 border-2 border-white/10">
            <span className="material-symbols-outlined text-white text-7xl font-black fill-icon">check_circle</span>
          </div>
          <div className="absolute -top-4 -right-4 size-8 bg-blue-400 rounded-full opacity-60 blur-[1px] animate-bounce"></div>
          <div className="absolute bottom-2 -left-6 size-5 bg-blue-300 rounded-full opacity-40 blur-[1px]"></div>
        </div>

        {/* Text Area */}
        <div className="space-y-4 mb-14">
          <h1 className="text-4xl font-black tracking-tight text-white leading-tight">
            Recepción <br/> Confirmada
          </h1>
          <p className="text-slate-400 font-bold text-lg leading-relaxed px-4 opacity-80">
            Felicidades, un nuevo <br/>trato completado con éxito.
          </p>
        </div>

        {/* Settled Card */}
        <div className="w-full bg-white/5 border border-white/10 rounded-[44px] p-8 mb-12 shadow-2xl backdrop-blur-md relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 size-32 bg-primary/10 rounded-full blur-2xl"></div>
          
          <div className="flex justify-between items-center mb-8 px-1">
            <span className="text-[11px] text-slate-500 font-black uppercase tracking-[0.25em]">Préstamo #LX-90312</span>
            <span className="bg-success/15 text-success text-[10px] font-black px-4 py-1.5 rounded-full border border-success/30 uppercase tracking-widest shadow-lg shadow-success/10">
              SALDADO
            </span>
          </div>
          
          <div className="flex items-center gap-5 py-2 border-t border-white/5 pt-8">
            <div className="size-16 rounded-[24px] border-2 border-primary/30 p-0.5 shadow-inner">
              <img 
                alt="Deudor" 
                className="w-full h-full rounded-[20px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                src="https://picsum.photos/seed/carlos/200"
              />
            </div>
            <div className="text-left flex-1">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">Deudor</p>
              <p className="text-lg font-black text-white tracking-tight">@carlos_dev</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">Monto</p>
              <p className="text-2xl font-black text-primary tracking-tighter">$1.250,00</p>
            </div>
          </div>
        </div>

        {/* Legal/Reputation Info */}
        <div className="bg-primary/5 rounded-[32px] p-8 mb-14 border border-dashed border-primary/20 shadow-inner group hover:bg-primary/10 transition-colors">
          <p className="text-sm text-slate-300 leading-relaxed font-bold tracking-tight">
            El acuerdo ha sido cerrado legalmente. <br/>
            <span className="text-primary font-black uppercase tracking-widest text-[11px] mt-2 block">Reputación actualizada: +25 pts</span>
          </p>
        </div>

        <button 
          onClick={onReturn}
          className="w-full bg-[#135bec] hover:brightness-110 text-white font-black py-6 rounded-[28px] shadow-2xl shadow-primary/50 transition-all active:scale-[0.97] h-18 flex items-center justify-center text-xl uppercase tracking-[0.15em]"
        >
          Volver al Inicio
        </button>
      </main>

      {/* Navigation Dummy */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0a0f18]/80 backdrop-blur-3xl border-t border-white/5 px-8 pt-5 pb-10 z-40 grayscale opacity-40 pointer-events-none">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div className="flex flex-col items-center gap-1 text-primary">
            <span className="material-icons-round text-2xl">home</span>
            <span className="text-[10px] font-bold">Inicio</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="material-icons-round text-2xl">account_balance_wallet</span>
            <span className="text-[10px] font-bold">Wallet</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="material-icons-round text-2xl">groups</span>
            <span className="text-[10px] font-bold">Comunidad</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="material-icons-round text-2xl">person</span>
            <span className="text-[10px] font-bold">Perfil</span>
          </div>
        </div>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-800 rounded-full z-[100] opacity-60"></div>
    </div>
  );
};

export default ReceptionConfirmed;