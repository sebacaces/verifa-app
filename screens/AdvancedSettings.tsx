
import React from 'react';
import { Screen } from '../types';

interface AdvancedSettingsProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const AdvancedSettings: React.FC<AdvancedSettingsProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] mx-auto bg-background-light dark:bg-background-dark flex flex-col relative overflow-hidden shadow-2xl min-h-screen font-sans text-slate-900 dark:text-slate-100">
      <style>{`
        .ios-toggle:checked + .ios-toggle-label {
            background-color: #135bec;
        }
        .ios-toggle:checked + .ios-toggle-label::after {
            transform: translateX(20px);
        }
      `}</style>

      {/* Status Bar Mockup (iOS style) */}
      <div className="px-8 pt-12 pb-3 flex justify-between items-center text-xs font-semibold shrink-0">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <span className="material-icons-round text-[14px]">signal_cellular_alt</span>
          <span className="material-icons-round text-[14px]">wifi</span>
          <span className="material-icons-round text-[14px]">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10 shrink-0 border-b border-slate-200 dark:border-white/5">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-start text-primary active:scale-90 transition-transform"
        >
          <span className="material-icons-round">arrow_back_ios</span>
        </button>
        <h1 className="text-lg font-bold">Configuración avanzada</h1>
        <div className="w-10"></div> {/* Spacer for centering */}
      </header>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {/* Section 1: Negociación */}
        <section className="mt-6">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Negociación</h2>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm">
            {/* Row 1 */}
            <button 
              onClick={() => onNavigate(Screen.NEGOTIATION_PREFERENCES)}
              className="w-full flex items-center justify-between p-4 border-b border-slate-100 dark:border-white/5 active:bg-slate-50 dark:active:bg-primary/5 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-95 transition-transform">
                  <span className="material-icons-round text-xl">gavel</span>
                </div>
                <span className="font-bold text-sm">Preferencias de negociación</span>
              </div>
              <span className="material-icons-round text-slate-300 dark:text-slate-600 text-xl">chevron_right</span>
            </button>
            {/* Row 2 */}
            <button 
              onClick={() => onNavigate(Screen.PERSONAL_LIMITS)}
              className="w-full flex items-center justify-between p-4 active:bg-slate-50 dark:active:bg-primary/5 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-95 transition-transform">
                  <span className="material-icons-round text-xl">tune</span>
                </div>
                <div className="text-left">
                  <span className="font-bold text-sm block">Límites personales</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">$5,000 USD máx.</span>
                </div>
              </div>
              <span className="material-icons-round text-slate-300 dark:text-slate-600 text-xl">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Section 2: Automatización */}
        <section className="mt-8">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Automatización</h2>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-icons-round text-xl">smart_button</span>
                </div>
                <div>
                  <span className="font-bold text-sm block">Aceptar renegociaciones</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Procesar automáticamente según reglas</span>
                </div>
              </div>
              <div className="relative inline-block w-11 h-6 align-middle select-none transition duration-200 ease-in">
                <input defaultChecked className="ios-toggle sr-only outline-none focus:ring-0" id="renego-toggle" name="toggle" type="checkbox"/>
                <label className="ios-toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer transition-colors duration-200 ease-in after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:w-5 after:h-5 after:rounded-full after:shadow-md after:transition-transform after:duration-200 after:ease-in" htmlFor="renego-toggle"></label>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Gestión de contactos */}
        <section className="mt-8">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">Gestión de contactos</h2>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm">
            {/* Row 1 */}
            <button 
              onClick={() => onNavigate(Screen.BLOCK_MANAGEMENT)}
              className="w-full flex items-center justify-between p-4 active:bg-slate-50 dark:active:bg-primary/5 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 group-active:scale-95 transition-transform">
                  <span className="material-icons-round text-xl">block</span>
                </div>
                <span className="font-bold text-sm">Bloquear usuarios</span>
              </div>
              <span className="material-icons-round text-slate-300 dark:text-slate-600 text-xl">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Info Card */}
        <div className="mt-10 p-6 bg-gradient-to-br from-primary to-blue-700 rounded-[28px] text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
          <div className="flex items-start gap-4 relative z-10">
            <div className="size-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 backdrop-blur-md border border-white/10">
                <span className="material-icons-round text-xl">info</span>
            </div>
            <div>
              <h3 className="font-black text-sm mb-1 uppercase tracking-wider">Privacidad y Seguridad</h3>
              <p className="text-xs opacity-90 leading-relaxed font-medium">
                Estas configuraciones afectan cómo otros usuarios interactúan con tu perfil de reputación y tus contratos activos en custodia (escrow).
              </p>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 size-24 bg-white/10 rounded-full blur-2xl"></div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 px-6 pb-9 pt-4 flex justify-between items-center z-50">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">home</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
        </button>
        <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">account_balance_wallet</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 relative">
          <span className="material-icons-round">groups</span>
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

export default AdvancedSettings;