
import React, { useState } from 'react';

interface ForgotPasswordProps {
  onBack: () => void;
  onSendCode: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBack, onSendCode }) => {
  const [method, setMethod] = useState<'email' | 'sms'>('email');

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-6 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl z-50">
        <div className="text-sm font-semibold text-slate-900 dark:text-white">9:41</div>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-5 pt-4 pb-4">
        <div className="flex items-center mb-6">
          <button onClick={onBack} className="flex items-center text-primary font-black group">
            <span className="material-symbols-outlined text-2xl group-active:-translate-x-1 transition-transform">chevron_left</span>
            <span className="text-lg tracking-tight">Volver</span>
          </button>
        </div>
        <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white px-1">Olvidé mi contraseña</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 px-1 text-sm font-medium leading-relaxed">
          Selecciona un método para recibir el código de verificación y recuperar el acceso a tu cuenta de préstamos P2P.
        </p>
      </header>

      <main className="flex-1 px-5 space-y-8 mt-6 pb-40 overflow-y-auto no-scrollbar">
        {/* Recovery Methods */}
        <div className="space-y-4">
          {/* Email Option */}
          <button 
            onClick={() => setMethod('email')}
            className={`w-full flex items-center justify-between p-7 rounded-[32px] border transition-all text-left group ${method === 'email' ? 'bg-primary/5 border-primary shadow-xl shadow-primary/5' : 'bg-white dark:bg-card-dark border-slate-200 dark:border-white/5'}`}
          >
            <div className="flex items-center gap-5">
              <div className={`size-14 rounded-2xl flex items-center justify-center shadow-sm transition-colors ${method === 'email' ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                <span className="material-symbols-outlined text-3xl">mail</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">Enviar código por correo</span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">a****@mail.com</span>
              </div>
            </div>
            <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all ${method === 'email' ? 'border-primary' : 'border-slate-300 dark:border-slate-700'}`}>
              {method === 'email' && <div className="size-3 bg-primary rounded-full animate-in zoom-in duration-200"></div>}
            </div>
          </button>

          {/* SMS Option */}
          <button 
            onClick={() => setMethod('sms')}
            className={`w-full flex items-center justify-between p-7 rounded-[32px] border transition-all text-left group ${method === 'sms' ? 'bg-success/5 border-success shadow-xl shadow-success/5' : 'bg-white dark:bg-card-dark border-slate-200 dark:border-white/5'}`}
          >
            <div className="flex items-center gap-5">
              <div className={`size-14 rounded-2xl flex items-center justify-center shadow-sm transition-colors ${method === 'sms' ? 'bg-success text-white' : 'bg-success/10 text-success'}`}>
                <span className="material-symbols-outlined text-3xl">sms</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">Enviar código por SMS</span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">+56 9 **** 1234</span>
              </div>
            </div>
            <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all ${method === 'sms' ? 'border-success' : 'border-slate-300 dark:border-slate-700'}`}>
              {method === 'sms' && <div className="size-3 bg-success rounded-full animate-in zoom-in duration-200"></div>}
            </div>
          </button>
        </div>

        {/* Security Notice */}
        <div className="p-7 bg-primary/5 rounded-[32px] border border-primary/10 shadow-inner">
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-primary text-2xl font-black shrink-0">verified_user</span>
            <p className="text-[12px] text-slate-600 dark:text-slate-400 leading-relaxed font-bold tracking-tight">
              Por tu seguridad, nunca compartas el código de verificación con nadie. Nuestro equipo de soporte nunca te lo pedirá de forma proactiva.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-8 space-y-4">
          <button 
            onClick={onSendCode}
            className="w-full bg-primary py-5 rounded-3xl text-white font-black text-lg shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            Enviar código
            <span className="material-symbols-outlined">send</span>
          </button>
          <button className="w-full py-4 text-slate-500 dark:text-slate-400 font-black uppercase text-[11px] tracking-widest active:opacity-60 transition-opacity">
            No tengo acceso a estos medios
          </button>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full z-[80]"></div>
    </div>
  );
};

export default ForgotPassword;
