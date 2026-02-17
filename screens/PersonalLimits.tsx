
import React, { useState } from 'react';
import { Screen } from '../types';

interface PersonalLimitsProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const PersonalLimits: React.FC<PersonalLimitsProps> = ({ onBack, onNavigate }) => {
  const [dailyLimit, setDailyLimit] = useState(5000);
  const [monthlyLimit, setMonthlyLimit] = useState(15000);
  const [extraPin, setExtraPin] = useState(true);
  const [limitAlert, setLimitAlert] = useState(true);

  return (
    <div className="w-full max-w-[430px] mx-auto bg-background-light dark:bg-background-dark flex flex-col relative overflow-hidden shadow-2xl min-h-screen font-sans text-slate-900 dark:text-slate-100">
      <style>{`
        .ios-toggle:checked + .ios-toggle-label {
            background-color: #135bec;
        }
        .ios-toggle:checked + .ios-toggle-label::after {
            transform: translateX(20px);
        }
        input[type="range"] {
            -webkit-appearance: none;
            background: transparent;
        }
        input[type="range"]::-webkit-slider-runnable-track {
            width: 100%;
            height: 4px;
            background: #2d3748;
            border-radius: 2px;
        }
        input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 22px;
            width: 22px;
            border-radius: 50%;
            background: #135bec;
            margin-top: -9px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            border: 2px solid white;
        }
      `}</style>

      {/* Status Bar */}
      <div className="px-8 pt-12 pb-3 flex justify-between items-center text-xs font-semibold shrink-0">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <span className="material-icons-round text-[14px]">signal_cellular_alt</span>
          <span className="material-icons-round text-[14px]">wifi</span>
          <span className="material-icons-round text-[14px]">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10 shrink-0">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-start text-primary active:scale-90 transition-transform"
        >
          <span className="material-icons-round">arrow_back_ios</span>
        </button>
        <h1 className="text-lg font-bold">Límites personales</h1>
        <button 
          onClick={onBack}
          className="text-primary font-black text-sm uppercase tracking-widest active:opacity-60 transition-opacity"
        >
          Guardar
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {/* Intro Message */}
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 px-1 leading-relaxed font-medium">
          Configura tus límites máximos de operación para proteger tu cuenta ante movimientos inusuales o no autorizados.
        </p>

        {/* Daily and Monthly Limits */}
        <section className="mt-8 space-y-10">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] px-1">Límites de flujo</h2>
          
          <div className="bg-white dark:bg-card-dark rounded-2xl p-6 border border-slate-200 dark:border-white/5 space-y-8 shadow-sm">
            {/* Daily Limit */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <span className="material-icons-round text-primary text-sm">today</span>
                  <span className="text-sm font-bold tracking-tight">Límite Diario Total</span>
                </div>
                <span className="text-primary font-black text-base">${dailyLimit.toLocaleString('en-US')} USD</span>
              </div>
              <input 
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer" 
                max="10000" 
                min="500" 
                step="500" 
                type="range" 
                value={dailyLimit}
                onChange={(e) => setDailyLimit(parseInt(e.target.value))}
              />
              <div className="flex justify-between mt-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>$500</span>
                <span>$10,000</span>
              </div>
            </div>

            {/* Monthly Limit */}
            <div className="pt-6 border-t border-slate-100 dark:border-white/5">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <span className="material-icons-round text-primary text-sm">calendar_view_month</span>
                  <span className="text-sm font-bold tracking-tight">Límite Mensual Acumulado</span>
                </div>
                <span className="text-primary font-black text-base">${monthlyLimit.toLocaleString('en-US')} USD</span>
              </div>
              <input 
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer" 
                max="50000" 
                min="5000" 
                step="1000" 
                type="range" 
                value={monthlyLimit}
                onChange={(e) => setMonthlyLimit(parseInt(e.target.value))}
              />
              <div className="flex justify-between mt-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>$5k</span>
                <span>$50k</span>
              </div>
            </div>
          </div>
        </section>

        {/* Security and Alerts */}
        <section className="mt-12 space-y-4">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] px-1">Seguridad y Alertas</h2>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm divide-y dark:divide-white/5">
            {/* Row 1: Extra PIN */}
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined text-xl">password</span>
                </div>
                <div>
                  <span className="font-bold text-sm block leading-none">PIN Extra de Seguridad</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium block">Para montos mayores a $1,000</span>
                </div>
              </div>
              <div className="relative inline-block w-11 h-6 align-middle select-none transition duration-200 ease-in">
                <input 
                  type="checkbox"
                  checked={extraPin}
                  onChange={(e) => setExtraPin(e.target.checked)}
                  className="ios-toggle sr-only outline-none focus:ring-0" 
                  id="pin-toggle"
                />
                <label className="ios-toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer transition-colors duration-200 ease-in after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:w-5 after:h-5 after:rounded-full after:shadow-md after:transition-transform after:duration-200 after:ease-in" htmlFor="pin-toggle"></label>
              </div>
            </div>

            {/* Row 2: Limit Alerts */}
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined text-xl">notifications_active</span>
                </div>
                <div>
                  <span className="font-bold text-sm block leading-none">Notificación de Límite</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium block">Avisar al llegar al 80% del límite</span>
                </div>
              </div>
              <div className="relative inline-block w-11 h-6 align-middle select-none transition duration-200 ease-in">
                <input 
                  type="checkbox"
                  checked={limitAlert}
                  onChange={(e) => setLimitAlert(e.target.checked)}
                  className="ios-toggle sr-only outline-none focus:ring-0" 
                  id="alert-toggle"
                />
                <label className="ios-toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer transition-colors duration-200 ease-in after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:w-5 after:h-5 after:rounded-full after:shadow-md after:transition-transform after:duration-200 after:ease-in" htmlFor="alert-toggle"></label>
              </div>
            </div>
          </div>
        </section>

        {/* Security Shield Info */}
        <div className="mt-12 p-6 bg-slate-100 dark:bg-white/5 rounded-[28px] border border-slate-200 dark:border-white/5 flex items-center gap-5">
          <div className="size-12 rounded-full bg-success/20 flex items-center justify-center text-success shrink-0">
             <span className="material-icons-round">security</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-bold italic">
            "Los límites personales son una capa de seguridad física. Si necesitas superarlos puntualmente, deberás realizar una validación biométrica adicional."
          </p>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 px-6 pb-9 pt-4 flex justify-between items-center z-50">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">home</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
        </button>
        <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 relative">
          <span className="material-symbols-outlined text-2xl">groups</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
        </button>
        <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary">
          <div className="relative">
            <span className="material-symbols-outlined fill-icon text-primary">person</span>
            <div className="absolute top-0 right-0 size-1.5 bg-primary rounded-full border border-white dark:border-background-dark animate-pulse"></div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
        </button>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>
    </div>
  );
};

export default PersonalLimits;
