
import React, { useState } from 'react';
import { Screen } from '../types';

interface NegotiationPreferencesProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const NegotiationPreferences: React.FC<NegotiationPreferencesProps> = ({ onBack, onNavigate }) => {
  const [maxAmount, setMaxAmount] = useState(2500);
  const [interestLevel, setInterestLevel] = useState('Baja');
  const [availableToLend, setAvailableToLend] = useState(true);
  const [notifRequests, setNotifRequests] = useState(true);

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
        <h1 className="text-lg font-bold">Preferencias de Negociación</h1>
        <button 
          onClick={onBack}
          className="text-primary font-black text-sm uppercase tracking-widest active:opacity-60 transition-opacity"
        >
          Guardar
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {/* Availability Toggle */}
        <section className="mt-6">
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm">
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <span className="material-symbols-outlined text-2xl">payments</span>
                </div>
                <div>
                  <span className="font-bold text-sm block">Disponibilidad para prestar</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Permitir que otros vean tu perfil</span>
                </div>
              </div>
              <div className="relative inline-block w-11 h-6 align-middle select-none transition duration-200 ease-in">
                <input 
                  type="checkbox"
                  checked={availableToLend}
                  onChange={(e) => setAvailableToLend(e.target.checked)}
                  className="ios-toggle sr-only outline-none focus:ring-0" 
                  id="avail-toggle"
                />
                <label className="ios-toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer transition-colors duration-200 ease-in after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:w-5 after:h-5 after:rounded-full after:shadow-md after:transition-transform after:duration-200 after:ease-in" htmlFor="avail-toggle"></label>
              </div>
            </div>
          </div>
        </section>

        {/* Limits and Amounts */}
        <section className="mt-10">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-4 px-1">Límites y Montos</h2>
          <div className="bg-white dark:bg-card-dark rounded-2xl p-6 border border-slate-200 dark:border-white/5 space-y-8 shadow-sm">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-bold tracking-tight">Monto máximo por operación</span>
                <span className="text-primary font-black text-base">${maxAmount.toLocaleString('en-US')} USD</span>
              </div>
              <input 
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer" 
                max="10000" 
                min="100" 
                step="100" 
                type="range" 
                value={maxAmount}
                onChange={(e) => setMaxAmount(parseInt(e.target.value))}
              />
              <div className="flex justify-between mt-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <span>$100</span>
                <span>$10,000</span>
              </div>
            </div>
            
            <div className="pt-6 border-t border-slate-100 dark:border-white/5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-4">Tasa de interés preferida</label>
              <div className="grid grid-cols-3 gap-3">
                {['Baja (5-8%)', 'Media (9-12%)', 'Alta (13%+)'].map((lvl) => (
                  <button 
                    key={lvl}
                    onClick={() => setInterestLevel(lvl)}
                    className={`py-3 px-2 rounded-2xl border transition-all text-[11px] font-black uppercase tracking-tight ${
                      interestLevel === lvl 
                        ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-white/5 text-slate-400'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Time Conditions */}
        <section className="mt-10">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-4 px-1">Condiciones de Tiempo</h2>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm">
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">calendar_month</span>
                </div>
                <span className="font-bold text-sm">Plazo máximo de devolución</span>
              </div>
              <select className="bg-transparent border-none text-primary font-black text-sm focus:ring-0 py-0 pr-8 text-right outline-none cursor-pointer appearance-none">
                <option value="3">3 meses</option>
                <option value="6">6 meses</option>
                <option value="12">12 meses</option>
                <option value="24">24 meses</option>
              </select>
            </div>
          </div>
        </section>

        {/* Alerts */}
        <section className="mt-10">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-4 px-1">Alertas</h2>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm">
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">notifications_active</span>
                </div>
                <div>
                  <span className="font-bold text-sm block">Notificar nuevas solicitudes</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Push y correo electrónico</span>
                </div>
              </div>
              <div className="relative inline-block w-11 h-6 align-middle select-none transition duration-200 ease-in">
                <input 
                  type="checkbox"
                  checked={notifRequests}
                  onChange={(e) => setNotifRequests(e.target.checked)}
                  className="ios-toggle sr-only outline-none focus:ring-0" 
                  id="notif-toggle"
                />
                <label className="ios-toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer transition-colors duration-200 ease-in after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:w-5 after:h-5 after:rounded-full after:shadow-md after:transition-transform after:duration-200 after:ease-in" htmlFor="notif-toggle"></label>
              </div>
            </div>
          </div>
        </section>

        {/* Algorithmic Info Card */}
        <div className="mt-12 p-6 bg-slate-100 dark:bg-white/5 rounded-[28px] border-2 border-dashed border-slate-200 dark:border-white/5">
          <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center leading-relaxed font-bold italic">
            "Tus preferencias ayudan al algoritmo a emparejarte con prestatarios que cumplen con tu perfil de riesgo y retorno de forma automatizada."
          </p>
        </div>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 px-6 pb-9 pt-4 flex justify-between items-center z-50">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">home</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
        </button>
        <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-symbols-outlined text-2xl">groups</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
        </button>
        <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined text-2xl fill-icon">person</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
        </button>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>
    </div>
  );
};

export default NegotiationPreferences;
