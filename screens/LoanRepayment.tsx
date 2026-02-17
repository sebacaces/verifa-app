import React, { useState } from 'react';
import { Screen } from '../types';

interface LoanRepaymentProps {
  onBack: () => void;
  onConfirm: (isPartial: boolean, amount: string) => void;
  onNavigate: (screen: Screen) => void;
}

const LoanRepayment: React.FC<LoanRepaymentProps> = ({ onBack, onConfirm, onNavigate }) => {
  const TOTAL_AMOUNT = 1250.00;
  const [amountToPay, setAmountToPay] = useState('1250.00');
  const [isPartialPayment, setIsPartialPayment] = useState(false);

  // Validación: Si no es pago parcial, el monto debe ser igual o mayor al total.
  const currentAmount = parseFloat(amountToPay) || 0;
  const isAmountValid = currentAmount > 0;
  const canPay = isPartialPayment 
    ? isAmountValid 
    : currentAmount >= TOTAL_AMOUNT;

  const handlePayMax = () => {
    setAmountToPay(TOTAL_AMOUNT.toFixed(2));
  };

  const handleProceed = () => {
    if (canPay) {
      onConfirm(isPartialPayment, amountToPay);
    }
  };

  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col relative overflow-hidden bg-[#0a0f18] text-slate-100 font-sans shadow-2xl">
      <style>{`
        .ios-blur {
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
        }
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
            -webkit-appearance: none;
            margin: 0;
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
          className="size-11 flex items-center justify-center rounded-2xl bg-primary/10 text-primary active:scale-90 transition-transform border border-primary/20 shadow-inner"
        >
          <span className="material-icons-round font-black text-2xl">chevron_left</span>
        </button>
        <h1 className="text-lg font-black tracking-tight text-white uppercase tracking-[0.05em]">Devolución de Préstamo</h1>
        <button className="size-11 flex items-center justify-center text-slate-400">
          <span className="material-icons-round">more_horiz</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pt-8 pb-44 relative z-10">
        {/* Background Glows */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 size-80 bg-primary/10 rounded-full blur-[120px] -z-10"></div>

        {/* Loan Summary Card */}
        <div className="bg-white/5 dark:bg-white/5 rounded-[32px] p-7 border border-white/10 mb-8 shadow-2xl backdrop-blur-md relative overflow-hidden group">
          <div className="flex items-center space-x-5 mb-8">
            <div className="relative">
              <div className="size-14 rounded-[20px] border-2 border-primary/30 p-0.5 shadow-inner">
                <img 
                  alt="Lender Profile" 
                  className="w-full h-full rounded-[16px] object-cover" 
                  src="https://picsum.photos/seed/carlos/200" 
                />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-success size-5 rounded-full border-2 border-[#0a0f18] flex items-center justify-center shadow-lg">
                <div className="size-1.5 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-white text-base tracking-tight leading-tight">Carlos Mendoza</h3>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">ID: #LOAN-992384</p>
            </div>
            <div className="bg-success/15 text-success text-[9px] font-black px-3 py-1 rounded-lg border border-success/30 uppercase tracking-widest">
              Activo
            </div>
          </div>

          <div className="space-y-4 border-t border-white/5 pt-6">
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-slate-500 font-bold uppercase tracking-widest">Monto préstamo</span>
              <span className="font-black text-slate-200 tracking-tight">$1,200.00</span>
            </div>
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-slate-500 font-bold uppercase tracking-widest">Reembolso comisión</span>
              <span className="font-black text-slate-200 tracking-tight">$50.00</span>
            </div>
            <div className="pt-6 border-t border-dashed border-white/10">
              <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em] mb-1.5 px-0.5 opacity-60">Total a devolver</p>
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl font-black text-white tracking-tighter">${TOTAL_AMOUNT.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                <span className="text-sm font-black text-primary uppercase tracking-widest">usd</span>
              </div>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <section className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-end px-1">
              <label className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Monto a pagar</label>
              <button 
                onClick={handlePayMax}
                className="text-[10px] font-black text-primary uppercase tracking-[0.2em] active:opacity-60 transition-opacity"
              >
                Pagar máximo
              </button>
            </div>
            <div className="relative group">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl font-black text-slate-500 group-focus-within:text-primary transition-colors">$</span>
              <input 
                className={`w-full bg-white/5 border-2 rounded-[28px] py-6 pl-14 pr-8 text-4xl font-black text-white outline-none transition-all shadow-inner tracking-tighter ${!canPay && currentAmount > 0 ? 'border-red-500/50' : 'border-white/10 focus:border-primary'}`} 
                placeholder="0.00" 
                type="number" 
                value={amountToPay}
                onChange={(e) => setAmountToPay(e.target.value)}
              />
            </div>
            {!canPay && currentAmount > 0 && (
              <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest px-2 animate-pulse">
                Activa "Pago Parcial" para transferir menos de ${TOTAL_AMOUNT}
              </p>
            )}
          </div>

          {/* Toggle Info */}
          <div className="bg-white/5 border border-white/10 rounded-[28px] p-6 flex items-center justify-between shadow-sm backdrop-blur-sm group">
            <div className="flex items-center space-x-4">
              <div className="size-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/15 transition-transform group-active:scale-95">
                <span className="material-symbols-outlined text-2xl">splitscreen</span>
              </div>
              <span className="text-[15px] font-black text-slate-200 tracking-tight">Informar pago parcial</span>
            </div>
            {/* iOS Toggle */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={isPartialPayment}
                onChange={() => setIsPartialPayment(!isPartialPayment)}
              />
              <div className="w-12 h-7 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary shadow-inner"></div>
            </label>
          </div>

          {/* Info Banner */}
          <div className="flex items-start space-x-4 p-6 rounded-[28px] bg-primary/5 border border-primary/15 shadow-inner">
            <div className="size-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <span className="material-icons-round text-primary text-xl">info</span>
            </div>
            <p className="text-[13px] text-slate-400 font-bold leading-relaxed">
              {isPartialPayment 
                ? 'Al informar un pago parcial, se enviará una notificación especial al inversionista para que valide el monto exacto reportado antes de actualizar tu saldo.'
                : 'El monto máximo incluye el préstamo original más las comisiones de servicio que el prestamista pagó inicialmente.'}
            </p>
          </div>
        </section>
      </main>

      {/* Footer & Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="px-6 pb-10 bg-gradient-to-t from-[#0a0f18] via-[#0a0f18]/95 to-transparent pt-10">
          <button 
            onClick={handleProceed}
            disabled={!canPay}
            className={`w-full font-black py-5 rounded-[26px] shadow-2xl flex items-center justify-center space-x-3 active:scale-[0.97] transition-all text-xl uppercase tracking-widest ${canPay ? 'bg-primary text-white shadow-primary/40 hover:brightness-110' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
          >
            <span>Pagar y Notificar</span>
            <span className="material-icons-round text-xl">send</span>
          </button>
        </div>

        <nav className="bg-[#0a0f18]/90 backdrop-blur-3xl border-t border-white/5 px-8 pt-4 pb-10">
          <div className="max-w-md mx-auto flex justify-between items-center opacity-50 grayscale pointer-events-none">
            <button className="flex flex-col items-center gap-1">
              <span className="material-icons-round text-2xl">home</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-primary grayscale-0 opacity-100">
              <span className="material-icons-round text-2xl fill-icon">account_balance_wallet</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="material-icons-round text-2xl">groups</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <span className="material-icons-round text-2xl">person</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
            </button>
          </div>
        </nav>

        {/* iOS Home Indicator */}
        <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-800 rounded-full z-[100] opacity-60"></div>
      </div>
    </div>
  );
};

export default LoanRepayment;