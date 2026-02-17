
import React, { useState } from 'react';

interface ResetPasswordProps {
  onBack: () => void;
  onReset: () => void;
}

const ResetPassword: React.FC<ResetPasswordProps> = ({ onBack, onReset }) => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="w-full h-12 flex justify-between items-center px-8 pt-4 shrink-0">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex gap-1.5 items-center text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col px-6">
        {/* Header / Back Navigation */}
        <header className="py-4 flex items-center relative">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 text-slate-600 dark:text-slate-400 hover:bg-primary/10 rounded-full transition-colors flex items-center justify-center z-10"
          >
            <span className="material-symbols-outlined font-bold">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold flex-1 text-center absolute inset-x-0 text-slate-900 dark:text-white">Seguridad</h1>
        </header>

        {/* Content Area */}
        <main className="mt-8 flex-1">
          <div className="mb-8 text-center">
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-primary/5">
              <span className="material-symbols-outlined text-primary text-4xl">lock_reset</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Nueva Contraseña</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-[280px] mx-auto font-medium">
              Cree una contraseña segura para proteger sus contratos y fondos.
            </p>
          </div>

          <div className="space-y-6">
            {/* Field: Nueva contraseña */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Nueva contraseña</label>
              <div className="relative">
                <input 
                  className="w-full bg-slate-100 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-xl px-4 py-4 outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-400 font-medium" 
                  placeholder="••••••••" 
                  type={showPass ? "text" : "password"}
                />
                <button 
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">{showPass ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            {/* Password Strength Indicator */}
            <div className="space-y-3">
              <div className="flex justify-between items-center px-1">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Seguridad de la contraseña</span>
                <span className="text-xs font-bold text-emerald-500">Media</span>
              </div>
              <div className="flex gap-1.5 h-1.5 px-1">
                <div className="flex-1 bg-emerald-500 rounded-full shadow-sm"></div>
                <div className="flex-1 bg-emerald-500 rounded-full shadow-sm"></div>
                <div className="flex-1 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
                <div className="flex-1 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              </div>
            </div>

            {/* Field: Confirmar nueva contraseña */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Confirmar nueva contraseña</label>
              <div className="relative">
                <input 
                  className="w-full bg-slate-100 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary rounded-xl px-4 py-4 outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-400 font-medium" 
                  placeholder="••••••••" 
                  type={showConfirm ? "text" : "password"}
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">{showConfirm ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            {/* Security Requirements Card */}
            <div className="bg-slate-100 dark:bg-slate-800/30 p-5 rounded-2xl space-y-3.5 border border-slate-200 dark:border-white/5">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">REQUISITOS DE SEGURIDAD</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-emerald-500 font-bold">
                  <span className="material-symbols-outlined text-lg font-black">check_circle</span>
                  <span>Mínimo 8 caracteres</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-emerald-500 font-bold">
                  <span className="material-symbols-outlined text-lg font-black">check_circle</span>
                  <span>Al menos un número</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 font-medium">
                  <span className="material-symbols-outlined text-lg text-slate-300 dark:text-slate-700">radio_button_unchecked</span>
                  <span>Al menos un símbolo (ej. @, #, $)</span>
                </li>
              </ul>
            </div>
          </div>
        </main>

        {/* Bottom Action Button */}
        <div className="pb-10 pt-4">
          <button 
            onClick={onReset}
            className="w-full bg-primary text-white font-black py-5 rounded-[22px] shadow-xl shadow-primary/30 active:scale-[0.98] transition-all hover:brightness-110 flex items-center justify-center gap-3 text-lg"
          >
            Restablecer contraseña
            <span className="material-symbols-outlined font-black">key</span>
          </button>
        </div>
      </div>

      {/* iOS Home Indicator */}
      <div className="w-full flex justify-center pb-2 shrink-0">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>
    </div>
  );
};

export default ResetPassword;
