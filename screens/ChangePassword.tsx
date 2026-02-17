
import React, { useState } from 'react';

interface ChangePasswordProps {
  onBack: () => void;
  onUpdate: () => void;
  onForgotPassword: () => void;
}

const ChangePassword: React.FC<ChangePasswordProps> = ({ onBack, onUpdate, onForgotPassword }) => {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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
            <span className="text-lg tracking-tight">Seguridad</span>
          </button>
        </div>
        <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white px-1">Cambiar contraseña</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 px-1 text-sm font-medium leading-relaxed">
          Tu nueva contraseña debe ser diferente a las anteriores para garantizar la máxima seguridad.
        </p>
      </header>

      <main className="flex-1 px-5 space-y-8 mt-6 pb-40 overflow-y-auto no-scrollbar">
        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); onUpdate(); }}>
          {/* Contraseña Actual */}
          <div className="space-y-3">
            <label className="px-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Contraseña actual</label>
            <div className="relative group">
              <input 
                className="w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-3xl p-6 pr-14 text-lg font-bold text-slate-900 dark:text-white focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-xl" 
                placeholder="••••••••" 
                type={showCurrent ? "text" : "password"}
              />
              <button 
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-2xl">{showCurrent ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>

          {/* Nueva Contraseña */}
          <div className="space-y-3">
            <label className="px-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Nueva contraseña</label>
            <div className="relative group">
              <input 
                className="w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-3xl p-6 pr-14 text-lg font-bold text-slate-900 dark:text-white focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-xl" 
                placeholder="Mínimo 8 caracteres" 
                type={showNew ? "text" : "password"}
              />
              <button 
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-2xl">{showNew ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
            
            {/* Fortaleza */}
            <div className="px-3 pt-3">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                  Fortaleza: <span className="text-success ml-1">Fuerte</span>
                </span>
              </div>
              <div className="flex gap-2 h-2">
                <div className="flex-1 bg-success rounded-full shadow-sm shadow-success/20"></div>
                <div className="flex-1 bg-success rounded-full shadow-sm shadow-success/20"></div>
                <div className="flex-1 bg-success rounded-full shadow-sm shadow-success/20"></div>
                <div className="flex-1 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Confirmar Contraseña */}
          <div className="space-y-3">
            <label className="px-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Confirmar nueva contraseña</label>
            <div className="relative group">
              <input 
                className="w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-3xl p-6 pr-14 text-lg font-bold text-slate-900 dark:text-white focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-xl" 
                placeholder="Repite la contraseña" 
                type={showConfirm ? "text" : "password"}
              />
              <button 
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-2xl">{showConfirm ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>

          {/* Requisitos */}
          <div className="p-7 bg-primary/5 rounded-[32px] border border-primary/10 shadow-inner">
            <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
              <span className="material-symbols-outlined text-xl">info</span>
              Requisitos de seguridad
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-center gap-3 text-[13px] text-slate-700 dark:text-slate-300 font-bold tracking-tight">
                <span className="material-symbols-outlined text-success text-xl font-black">check_circle</span>
                Mínimo 8 caracteres
              </li>
              <li className="flex items-center gap-3 text-[13px] text-slate-700 dark:text-slate-300 font-bold tracking-tight">
                <span className="material-symbols-outlined text-success text-xl font-black">check_circle</span>
                Una letra mayúscula y un número
              </li>
              <li className="flex items-center gap-3 text-[13px] text-slate-400 dark:text-slate-500 font-bold tracking-tight opacity-60">
                <span className="material-symbols-outlined text-xl">radio_button_unchecked</span>
                Un carácter especial (!@#$%)
              </li>
            </ul>
          </div>
        </form>

        <div className="pt-8 space-y-4">
          <button 
            onClick={onUpdate}
            className="w-full bg-primary py-5 rounded-3xl text-white font-black text-lg shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            Actualizar contraseña
            <span className="material-symbols-outlined">key</span>
          </button>
          <button 
            onClick={onForgotPassword}
            className="w-full py-4 text-slate-500 dark:text-slate-400 font-black uppercase text-[11px] tracking-widest active:opacity-60 transition-opacity"
          >
            Olvidé mi contraseña
          </button>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full z-[80]"></div>
    </div>
  );
};

export default ChangePassword;
