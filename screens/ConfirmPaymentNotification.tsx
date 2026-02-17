import React from 'react';
import { Screen } from '../types';

interface ConfirmPaymentNotificationProps {
  isPartial?: boolean;
  amount?: string;
  onBack: () => void;
  onConfirm: () => void;
}

const ConfirmPaymentNotification: React.FC<ConfirmPaymentNotificationProps> = ({ isPartial, amount, onBack, onConfirm }) => {
  return (
    <div className="relative w-full max-w-[430px] mx-auto h-screen bg-[#0a0f18] overflow-hidden font-sans">
      {/* iOS Status Bar Area */}
      <div className="absolute top-0 left-0 right-0 h-14 flex justify-between items-end px-8 pb-2 z-[60] pointer-events-none">
        <span className="text-sm font-bold text-white opacity-90">9:41</span>
        <div className="flex gap-1.5 items-center opacity-90 text-white">
          <span className="material-icons-round text-[16px]">signal_cellular_alt</span>
          <span className="material-icons-round text-[16px]">wifi</span>
          <span className="material-icons-round text-[16px]">battery_full</span>
        </div>
      </div>

      {/* Dimmed Overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[6px] z-10 animate-in fade-in duration-300" onClick={onBack}></div>

      {/* Bottom Sheet Modal */}
      <div className="absolute bottom-0 left-0 right-0 z-20 animate-in slide-in-from-bottom duration-500 cubic-bezier(0.32, 0.72, 0, 1)">
        <div className="bg-[#111827] rounded-t-[3.5rem] p-8 pb-12 shadow-[0_-25px_80px_rgba(0,0,0,0.9)] border-t border-white/10 flex flex-col relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-32 -left-32 size-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none"></div>

          {/* iOS Grabber Handle */}
          <div className="w-12 h-1.5 bg-slate-700/60 rounded-full mx-auto mb-10"></div>

          {/* Header Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-primary/15 rounded-[42px] flex items-center justify-center border border-primary/25 shadow-inner relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-[42px] blur-2xl group-hover:bg-primary/20 transition-all"></div>
              <span className="material-icons-round text-primary text-6xl relative z-10">
                {isPartial ? 'splitscreen' : 'verified_user'}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-4 mb-10 relative z-10 px-2">
            <h1 className="text-2xl font-black leading-tight text-white tracking-tight">
              {isPartial ? `¿Confirmas que enviaste $${amount}?` : '¿Confirmas que ya realizaste el pago directo?'}
            </h1>
            <p className="text-slate-400 text-base leading-relaxed font-medium opacity-80">
              {isPartial 
                ? 'Se enviará una solicitud de validación al inversionista para que confirme el monto parcial recibido.'
                : 'Se enviará una notificación al prestamista para que valide la recepción de los fondos.'}
            </p>
          </div>

          {/* Reputation Warning Box */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-[32px] p-6 mb-12 flex gap-5 items-start relative z-10 shadow-inner">
            <div className="size-11 rounded-2xl bg-amber-500/15 flex items-center justify-center shrink-0 border border-amber-500/25">
              <span className="material-icons-round text-amber-500 text-2xl font-black">report_problem</span>
            </div>
            <p className="text-[12px] text-amber-50/90 leading-relaxed font-bold">
              <strong className="text-amber-500 block mb-1 uppercase tracking-widest text-[10px] font-black">Atención Crítica:</strong>
              Reportar montos incorrectos afectará tu <strong className="text-white underline decoration-amber-500/50 underline-offset-4">reputación</strong>. El inversionista verificará este pago.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 relative z-10">
            <button 
              onClick={onConfirm}
              className="w-full bg-[#135bec] hover:brightness-110 text-white font-black py-5.5 rounded-[26px] transition-all active:scale-[0.97] shadow-2xl shadow-primary/50 text-lg uppercase tracking-widest"
            >
              Sí, notificar pago
            </button>
            <button 
              onClick={onBack}
              className="w-full bg-transparent hover:bg-white/5 text-slate-500 dark:text-slate-500 font-black py-4 rounded-[26px] transition-all text-sm uppercase tracking-[0.25em]"
            >
              Cancelar
            </button>
          </div>

          {/* iOS Home Indicator Spacer */}
          <div className="mt-8 flex justify-center">
            <div className="w-32 h-1.5 bg-slate-800 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPaymentNotification;