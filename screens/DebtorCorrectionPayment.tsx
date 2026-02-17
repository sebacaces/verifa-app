import React, { useState } from 'react';

interface DebtorCorrectionPaymentProps {
  onBack: () => void;
  onConfirm: () => void;
}

const DebtorCorrectionPayment: React.FC<DebtorCorrectionPaymentProps> = ({ onBack, onConfirm }) => {
  const [isPaymentSheetOpen, setIsPaymentSheetOpen] = useState(false);
  const PREVIOUS_PAYMENT = 450.00;
  const MISSING_BALANCE = 800.00;
  const TOTAL_CONTRACT = 1250.00;

  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col relative overflow-hidden bg-[#0a0f18] text-slate-100 font-sans shadow-2xl">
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
      `}</style>

      {/* iOS Status Bar Area */}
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
          className="size-11 flex items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 active:scale-90 transition-transform border border-indigo-500/20 shadow-inner"
        >
          <span className="material-icons-round font-black text-2xl">chevron_left</span>
        </button>
        <h1 className="text-lg font-black tracking-tight text-white uppercase tracking-[0.05em]">Saldar Pendiente</h1>
        <div className="w-11"></div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto no-scrollbar px-6 pt-10 pb-44 relative z-10 transition-all duration-500 ${isPaymentSheetOpen ? 'scale-[0.96] blur-md opacity-40' : ''}`}>
        {/* Background Glows */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 size-80 bg-indigo-500/10 rounded-full blur-[120px] -z-10"></div>

        {/* Warning Banner */}
        <div className="bg-red-500/10 border border-red-500/20 rounded-[32px] p-6 mb-10 flex gap-4 items-start shadow-inner">
          <div className="size-10 rounded-2xl bg-red-500/20 flex items-center justify-center shrink-0">
             <span className="material-icons-round text-red-500 text-xl font-black">priority_high</span>
          </div>
          <div>
            <p className="text-xs text-red-200 font-bold uppercase tracking-widest mb-1">Corrección de Saldo</p>
            <p className="text-sm text-slate-300 font-medium leading-relaxed">
              @Alex_Finance reportó que aún faltan <span className="text-white font-black underline decoration-red-500/40">$800.00</span> para liquidar este contrato.
            </p>
          </div>
        </div>

        {/* Amount Card */}
        <div className="bg-white/5 rounded-[40px] p-8 border border-white/10 mb-10 shadow-2xl backdrop-blur-md relative overflow-hidden group">
          <div className="absolute -top-16 -right-16 size-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
          
          <div className="text-center mb-8 relative z-10">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.35em] mb-4">Saldo Restante a Pagar</p>
            <div className="text-6xl font-black text-indigo-400 flex items-center justify-center tracking-tighter">
              <span className="text-2xl mr-2 font-bold opacity-50">$</span>
              800,00
            </div>
          </div>
          
          <div className="pt-6 border-t border-white/10 flex flex-col gap-4 relative z-10">
            <div className="flex justify-between items-center text-[12px]">
              <span className="text-slate-500 font-bold uppercase tracking-widest">Ya entregado hoy</span>
              <span className="font-black text-emerald-400">$450.00</span>
            </div>
            <div className="flex justify-between items-center text-[12px]">
              <span className="text-slate-500 font-bold uppercase tracking-widest">Total del Contrato</span>
              <span className="font-black text-slate-400">$1,250.00</span>
            </div>
          </div>
        </div>

        {/* Payment Logic Info */}
        <div className="bg-white/5 border border-white/5 rounded-[32px] p-7 mb-12 shadow-inner">
           <div className="flex items-center gap-4 mb-4">
              <div className="size-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                 <span className="material-icons-round">payments</span>
              </div>
              <p className="text-sm font-black text-white uppercase tracking-wider">Protocolo de Cierre</p>
           </div>
           <p className="text-xs text-slate-400 font-medium leading-relaxed">
             Al realizar este pago final, el contrato se cerrará automáticamente y tu reputación subirá un <span className="text-white font-bold">+15%</span> por resolución proactiva de diferencias.
           </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto space-y-4">
          <button 
            onClick={() => setIsPaymentSheetOpen(true)}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-5.5 rounded-[28px] shadow-2xl shadow-indigo-500/40 flex items-center justify-center gap-4 transition-all active:scale-[0.97] text-xl uppercase tracking-widest"
          >
            <span className="material-icons-round text-2xl">rocket_launch</span>
            Saldar y Cerrar Trato
          </button>
          <button 
            onClick={onBack}
            className="w-full bg-transparent border-2 border-white/10 text-slate-500 font-black py-5 rounded-[28px] flex items-center justify-center gap-4 transition-all active:bg-white/5 text-sm uppercase tracking-[0.25em]"
          >
            Reportar un Error
          </button>
        </div>
      </main>

      {/* --- PAYMENT CONFIRMATION BOTTOM SHEET --- */}
      {isPaymentSheetOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsPaymentSheetOpen(false)}
          ></div>
          
          {/* Sheet Container */}
          <div className="relative w-full max-w-[430px] bg-[#111827] rounded-t-[3.5rem] p-8 pb-12 border-t border-white/10 shadow-[0_-20px_60px_rgba(0,0,0,0.8)] animate-slide-up">
            {/* Grabber */}
            <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-8"></div>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                <span className="material-symbols-outlined text-3xl font-black">account_balance_wallet</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-tight leading-tight">Confirmar Pago Final</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5 opacity-60">Liquidación del contrato</p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Settle Info Box */}
              <div className="bg-white/5 rounded-3xl p-8 border border-white/5 shadow-inner text-center">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] mb-4">Monto a Descontar de tu Wallet</p>
                <div className="text-5xl font-black text-white tracking-tighter mb-2">
                  <span className="text-xl mr-1 opacity-50">$</span>
                  800,00
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                  <div className="size-1.5 bg-primary rounded-full animate-pulse"></div>
                  <span className="text-[9px] font-black text-primary uppercase tracking-widest">Saldo disponible verificado</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-indigo-500/5 border border-indigo-500/10 rounded-[24px]">
                <span className="material-icons-round text-indigo-400 text-xl mt-0.5">verified</span>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">
                  Al confirmar, se transferirán los <span className="text-white font-bold">$800.00</span> faltantes a @Alex_Finance y el contrato se marcará como <span className="text-emerald-500 font-bold uppercase">Finalizado con éxito</span>.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={onConfirm}
                  className="w-full bg-[#135bec] hover:brightness-110 text-white font-black py-5.5 rounded-[24px] shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-xl uppercase tracking-widest"
                >
                  <span>Pagar Ahora</span>
                  <span className="material-icons-round text-xl">payments</span>
                </button>
                <button 
                  onClick={() => setIsPaymentSheetOpen(false)}
                  className="w-full py-3 text-slate-500 font-black uppercase text-xs tracking-[0.25em] active:opacity-60"
                >
                  Regresar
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

export default DebtorCorrectionPayment;