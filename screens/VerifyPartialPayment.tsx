import React, { useState } from 'react';
import { Screen } from '../types';

interface VerifyPartialPaymentProps {
  onBack: () => void;
  onConfirm: () => void;
  onCorrectionSent: (amount: string) => void;
}

const VerifyPartialPayment: React.FC<VerifyPartialPaymentProps> = ({ onBack, onConfirm, onCorrectionSent }) => {
  const [isCorrectionSheetOpen, setIsCorrectionSheetOpen] = useState(false);
  const TOTAL_DEBT = 1250.00;
  const REPORTED_PAYMENT = 450.00;
  // Inicializamos el monto faltante sugerido, pero permitimos edición manual
  const [missingAmount, setMissingAmount] = useState('800.00');

  const handleSendCorrection = () => {
    if (!missingAmount || parseFloat(missingAmount) <= 0) {
      alert("Por favor, ingresa un monto faltante válido.");
      return;
    }
    // Navegamos a la pantalla de éxito específica
    onCorrectionSent(missingAmount);
  };

  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col relative overflow-hidden bg-[#0a0f18] shadow-2xl font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <style>{`
        .ios-blur {
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
        }
        .animate-slide-up {
            animation: slideUp 0.4s cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }
        @keyframes slideUp {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
        }
        /* Eliminar flechas de input number */
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
            -webkit-appearance: none;
            margin: 0;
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
        <h1 className="text-lg font-black tracking-tight text-white uppercase tracking-[0.05em]">Validar Liquidación</h1>
        <div className="w-11"></div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 px-6 pt-10 pb-32 flex flex-col overflow-y-auto no-scrollbar relative z-10 transition-all duration-500 ${isCorrectionSheetOpen ? 'scale-[0.96] blur-md opacity-40' : ''}`}>
        {/* Background Glows */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 size-80 bg-primary/10 rounded-full blur-[120px] -z-10"></div>

        {/* Action Badge */}
        <div className="flex justify-center mb-10">
          <div className="bg-[#135bec]/20 text-primary px-6 py-2.5 rounded-full flex items-center gap-3 border border-primary/30 shadow-2xl animate-pulse">
            <span className="material-icons-round text-base font-black">check_circle</span>
            <span className="text-[11px] font-black uppercase tracking-[0.25em]">Cierre de Contrato</span>
          </div>
        </div>

        {/* Debtor Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-5 group">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-all"></div>
            <img 
              className="w-32 h-32 rounded-[48px] border-4 border-primary/20 shadow-2xl object-cover relative z-10" 
              src="https://picsum.photos/seed/alex/400"
              alt="Debtor"
            />
            <div className="absolute -bottom-1 -right-1 size-10 bg-success rounded-2xl border-4 border-[#0a0f18] flex items-center justify-center z-20 shadow-2xl">
              <span className="material-icons-round text-white text-xl font-black">verified</span>
            </div>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">@Alex_Finance</h2>
          <p className="text-slate-400 text-sm mt-2 font-medium italic opacity-70">indica que este es su último pago</p>
        </div>

        {/* Amount Card */}
        <div className="bg-white/5 rounded-[40px] p-8 border border-white/10 mb-10 shadow-2xl backdrop-blur-md relative overflow-hidden group">
          <div className="absolute -top-16 -right-16 size-40 bg-primary/10 rounded-full blur-3xl"></div>
          
          <div className="text-center mb-8 relative z-10">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.35em] mb-4">Monto Reportado Hoy</p>
            <div className="text-6xl font-black text-white flex items-center justify-center tracking-tighter">
              <span className="text-2xl mr-2 font-bold opacity-50">$</span>
              {REPORTED_PAYMENT.toFixed(2)}
            </div>
          </div>
          
          <div className="pt-6 border-t border-white/10 flex flex-col gap-4 relative z-10">
            <div className="flex justify-between items-center text-[12px]">
              <span className="text-slate-500 font-bold uppercase tracking-widest">Saldo Total Contractual</span>
              <span className="font-black text-slate-400">$1,250.00</span>
            </div>
            <div className="flex justify-between items-center text-[12px]">
              <div className="flex items-center gap-2">
                 <span className="text-slate-500 font-bold uppercase tracking-widest">Abonos Externos Previos</span>
                 <span className="material-icons-round text-[14px] text-primary">info</span>
              </div>
              <span className="font-black text-primary">-$800.00</span>
            </div>
            <div className="pt-4 border-t border-dashed border-white/10 flex justify-between items-center">
              <span className="text-[10px] font-black text-success uppercase tracking-[0.25em]">Saldo tras validar</span>
              <span className="text-xl font-black text-success tracking-tight">$0.00</span>
            </div>
          </div>
        </div>

        {/* Context Alert */}
        <div className="bg-amber-500/10 border border-amber-500/25 rounded-[32px] p-7 mb-12 flex gap-5 items-start shadow-inner">
          <div className="size-12 rounded-2xl bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/30">
            <span className="material-icons-round text-amber-500 text-2xl font-black">priority_high</span>
          </div>
          <p className="text-[14px] text-amber-100/90 font-bold leading-relaxed">
            El deudor asegura que este pago de <span className="text-white underline decoration-amber-500/60 underline-offset-4">$450.00</span> salda el contrato. Confirma si el monto es correcto para cerrar el acuerdo.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto space-y-4">
          <button 
            onClick={onConfirm}
            className="w-full bg-[#135bec] hover:brightness-110 text-white font-black py-5.5 rounded-[28px] shadow-2xl shadow-primary/50 flex items-center justify-center gap-4 transition-all active:scale-[0.97] text-xl uppercase tracking-widest"
          >
            <span className="material-icons-round text-2xl">verified</span>
            Confirmar Liquidación
          </button>
          <button 
            onClick={() => setIsCorrectionSheetOpen(true)}
            className="w-full bg-transparent border-2 border-white/10 text-slate-500 font-black py-5 rounded-[28px] flex items-center justify-center gap-4 transition-all active:bg-white/5 text-sm uppercase tracking-[0.25em]"
          >
            Monto Incorrecto
          </button>
        </div>
      </main>

      {/* --- CORRECTION BOTTOM SHEET --- */}
      {isCorrectionSheetOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsCorrectionSheetOpen(false)}
          ></div>
          
          {/* Sheet Container */}
          <div className="relative w-full max-w-[430px] bg-[#111827] rounded-t-[3.5rem] p-8 pb-12 border-t border-white/10 shadow-[0_-20px_60px_rgba(0,0,0,0.8)] animate-slide-up">
            {/* Grabber */}
            <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-8"></div>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="size-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20 shadow-inner">
                <span className="material-symbols-outlined text-3xl font-black">edit_square</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-tight leading-tight">Monto Incorrecto</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5 opacity-60">Reportar saldo restante</p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Input Section */}
              <div className="bg-white/5 rounded-3xl p-8 border border-white/5 shadow-inner">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] leading-none">Indicar Saldo Faltante</span>
                  <span className="text-[9px] font-bold text-red-400 uppercase bg-red-500/10 px-2 py-1 rounded">Requerido</span>
                </div>
                
                <div className="relative group">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 text-4xl font-black text-slate-600 group-focus-within:text-primary transition-colors">$</span>
                  <input 
                    type="number"
                    value={missingAmount}
                    onChange={(e) => setMissingAmount(e.target.value)}
                    placeholder="0.00"
                    autoFocus
                    className="w-full bg-transparent border-none p-0 pl-8 text-6xl font-black text-white outline-none focus:ring-0 tracking-tighter"
                  />
                </div>
                
                <p className="text-[11px] text-slate-500 mt-6 font-medium leading-relaxed">
                  Ingresa el monto exacto que falta para que consideres que el contrato está <span className="text-white font-bold">totalmente liquidado</span>.
                </p>
              </div>

              {/* Status Info Box */}
              <div className="flex items-start gap-4 p-6 bg-primary/5 border border-primary/10 rounded-[24px]">
                <span className="material-icons-round text-primary text-xl mt-0.5">info</span>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Al enviar, el deudor recibirá una notificación indicando que has recibido los <span className="text-white font-bold">$450.00</span> pero que aún existe un saldo pendiente de <span className="text-primary font-black underline decoration-primary/30 underline-offset-4">${parseFloat(missingAmount || '0').toFixed(2)}</span>.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={handleSendCorrection}
                  className="w-full bg-[#135bec] hover:brightness-110 text-white font-black py-5.5 rounded-[24px] shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-xl uppercase tracking-widest"
                >
                  <span>Enviar y Notificar</span>
                  <span className="material-icons-round text-xl">send</span>
                </button>
                <button 
                  onClick={() => setIsCorrectionSheetOpen(false)}
                  className="w-full py-3 text-slate-500 font-black uppercase text-xs tracking-[0.25em] active:opacity-60"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-800 rounded-full z-[60] opacity-60"></div>
    </div>
  );
};

export default VerifyPartialPayment;