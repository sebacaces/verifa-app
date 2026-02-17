import React from 'react';
import { Screen } from '../types';

interface VerifyExternalPaymentProps {
  onBack: () => void;
  onConfirm: () => void;
}

const VerifyExternalPayment: React.FC<VerifyExternalPaymentProps> = ({ onBack, onConfirm }) => {
  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col relative overflow-hidden bg-[#0a0f18] shadow-2xl font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <style>{`
        .ios-blur {
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
        }
      `}</style>

      {/* iOS Status Bar Simulator */}
      <div className="h-14 w-full flex justify-between items-end px-8 pb-2 shrink-0 sticky top-0 z-[60] bg-[#0a0f18]/80 ios-blur">
        <span className="text-sm font-bold text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-white">
          <span className="material-icons-round text-[16px] opacity-80">signal_cellular_alt</span>
          <span className="material-icons-round text-[16px] opacity-80">wifi</span>
          <span className="material-icons-round text-[16px] opacity-80">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-4 py-4 flex items-center justify-between sticky top-14 bg-[#0a0f18]/80 ios-blur z-50 shrink-0 border-b border-white/5">
        <button 
          onClick={onBack}
          className="size-11 flex items-center justify-center rounded-2xl bg-primary/10 text-primary active:scale-90 transition-transform border border-primary/20 shadow-inner"
        >
          <span className="material-icons-round font-black text-2xl">chevron_left</span>
        </button>
        <h1 className="text-lg font-black tracking-tight text-white uppercase tracking-[0.1em]">Verificar Pago</h1>
        <div className="w-11"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 pt-10 pb-32 flex flex-col overflow-y-auto no-scrollbar relative z-10">
        {/* Background Glows */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 size-80 bg-primary/10 rounded-full blur-[120px] -z-10"></div>

        {/* Action Badge */}
        <div className="flex justify-center mb-10">
          <div className="bg-primary/15 text-primary px-6 py-2.5 rounded-full flex items-center gap-3 border border-primary/25 shadow-2xl animate-pulse">
            <span className="material-icons-round text-base font-black">priority_high</span>
            <span className="text-[11px] font-black uppercase tracking-[0.25em]">Acción Requerida</span>
          </div>
        </div>

        {/* Debtor Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-5 group">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-all"></div>
            <img 
              className="w-32 h-32 rounded-[48px] border-4 border-primary/20 shadow-2xl object-cover relative z-10 rotate-3 group-hover:rotate-0 transition-transform duration-500" 
              src="https://picsum.photos/seed/carlos/400"
              alt="Debtor"
            />
            <div className="absolute -bottom-1 -right-1 size-10 bg-success rounded-2xl border-4 border-[#0a0f18] flex items-center justify-center z-20 shadow-2xl">
              <span className="material-icons-round text-white text-xl font-black">verified</span>
            </div>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">@carlos_dev</h2>
          <p className="text-slate-400 text-sm mt-2 font-medium italic opacity-70">ha marcado el préstamo como pagado</p>
        </div>

        {/* Amount Card */}
        <div className="bg-white/5 dark:bg-white/5 rounded-[40px] p-10 border border-white/10 mb-10 text-center shadow-2xl backdrop-blur-md relative overflow-hidden group">
          <div className="absolute -top-16 -right-16 size-40 bg-primary/10 rounded-full blur-3xl"></div>
          
          <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.35em] mb-4 relative z-10">Monto Reportado</p>
          <div className="text-6xl font-black text-primary flex items-center justify-center tracking-tighter relative z-10 mb-8">
            <span className="text-2xl mr-2 font-bold opacity-50">$</span>
            1.250,00
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col gap-4 relative z-10">
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-slate-500 font-bold uppercase tracking-widest">Préstamo ID</span>
              <span className="font-mono font-black text-white bg-white/5 px-3 py-1.5 rounded-xl border border-white/5 shadow-inner">#LX-90312</span>
            </div>
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-slate-500 font-bold uppercase tracking-widest">Fecha Aviso</span>
              <span className="font-black text-slate-200">Hoy, 14:20 PM</span>
            </div>
          </div>
        </div>

        {/* Context Alert */}
        <div className="bg-amber-500/10 border border-amber-500/25 rounded-[32px] p-7 mb-12 flex gap-5 items-start shadow-inner">
          <div className="size-12 rounded-2xl bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/30">
            <span className="material-icons-round text-amber-500 text-2xl font-black">info</span>
          </div>
          <p className="text-[14px] text-amber-100/90 font-bold leading-relaxed">
            El deudor indica pago <span className="text-white underline decoration-amber-500/60 underline-offset-4">directo</span>. Verifique su cuenta externa o efectivo antes de confirmar.
          </p>
        </div>

        {/* Legal Warning */}
        <div className="mt-auto space-y-8">
          <div className="bg-white/5 rounded-[28px] p-6 border border-dashed border-white/10 group-hover:border-primary/40 transition-colors shadow-inner">
            <p className="text-[11px] text-slate-400 leading-relaxed text-center font-bold px-2">
              <span className="font-black text-white uppercase tracking-tighter block mb-2 text-xs">Aviso de Liquidación Final</span> 
              Al confirmar, el contrato se marcará como <span className="text-success underline decoration-success/30">saldado</span> y se liberará la custodia. <span className="text-red-500 font-black italic">Esta acción no tiene reversa.</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button 
              onClick={onConfirm}
              className="w-full bg-[#135bec] hover:brightness-110 text-white font-black py-5.5 rounded-[28px] shadow-2xl shadow-primary/50 flex items-center justify-center gap-4 transition-all active:scale-[0.97] text-xl uppercase tracking-widest"
            >
              <span className="material-icons-round text-2xl">check_circle</span>
              Confirmar Pago
            </button>
            <button 
              onClick={onBack}
              className="w-full bg-transparent border-2 border-white/10 text-slate-500 font-black py-5 rounded-[28px] flex items-center justify-center gap-4 transition-all active:bg-white/5 text-sm uppercase tracking-[0.25em]"
            >
              No he recibido nada
            </button>
          </div>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-800 rounded-full z-[60] opacity-60"></div>
    </div>
  );
};

export default VerifyExternalPayment;