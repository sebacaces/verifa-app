import React from 'react';
import { Screen } from '../types';

interface CorrectionSentSuccessProps {
  missingAmount: string;
  onReturn: () => void;
  onNavigate: (screen: Screen) => void;
}

const CorrectionSentSuccess: React.FC<CorrectionSentSuccessProps> = ({ missingAmount, onReturn, onNavigate }) => {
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 pb-48 text-center relative z-10 pt-16">
        {/* Background Decorative Blurs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-red-500/10 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-50 h-50 bg-primary/20 rounded-full blur-[80px] -z-10"></div>

        {/* Central Visual */}
        <div className="relative mb-14">
          <div className="absolute inset-0 scale-150 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="relative w-36 h-36 bg-gradient-to-tr from-primary/20 to-primary/5 rounded-full flex items-center justify-center border border-primary/20 shadow-[0_0_50px_rgba(19,91,236,0.15)] animate-in zoom-in duration-500">
            <span className="material-symbols-outlined text-primary text-7xl font-light">forward_to_inbox</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-11 h-11 bg-success rounded-full flex items-center justify-center border-[4px] border-[#0a0f18] shadow-2xl">
            <span className="material-icons-round text-white text-xl font-black">done</span>
          </div>
        </div>

        <div className="space-y-4 max-w-sm mb-12">
          <h1 className="text-3xl font-black tracking-tight text-white leading-tight">
            Notificación enviada <br/> correctamente
          </h1>
          <p className="text-slate-400 leading-relaxed text-base px-2 font-medium">
            Has aceptado el monto recibido hoy. Se ha notificado al deudor que el contrato sigue abierto <span className="text-white font-bold">a la espera del saldo faltante</span>.
          </p>
        </div>

        {/* Status Card */}
        <div className="w-full max-w-xs bg-white/5 border border-white/10 rounded-[32px] p-6 shadow-2xl backdrop-blur-sm transition-all animate-in slide-in-from-bottom duration-700">
          <div className="flex items-center gap-5">
            <div className="size-14 rounded-2xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
              <span className="material-symbols-outlined text-amber-500 text-4xl font-light">pending_actions</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">Saldo Pendiente</span>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-xl font-black text-amber-500 tracking-tighter">${parseFloat(missingAmount).toFixed(2)}</span>
                <span className="text-[10px] font-black text-slate-500 uppercase ml-1">USD</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer & Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="px-6 pb-12 pt-8 bg-gradient-to-t from-[#0a0f18] via-[#0a0f18]/95 to-transparent flex flex-col items-center">
          <button 
            onClick={onReturn}
            className="w-full max-w-md bg-[#135bec] hover:brightness-110 text-white font-black py-5.5 rounded-2xl shadow-2xl shadow-primary/40 transition-all active:scale-[0.97] mb-8 text-lg flex items-center justify-center uppercase tracking-widest"
          >
            Volver al Inicio
          </button>

          {/* iOS Indicator */}
          <div className="w-32 h-1.5 bg-slate-800 rounded-full opacity-60"></div>
        </div>
      </div>
    </div>
  );
};

export default CorrectionSentSuccess;