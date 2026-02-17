import React from 'react';
import { Screen } from '../types';

interface AppInfoProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const AppInfo: React.FC<AppInfoProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans relative overflow-hidden shadow-2xl transition-colors duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex items-center justify-between px-6 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-50 shrink-0">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex items-center gap-1.5">
          <span className="material-icons-round text-lg opacity-60">signal_cellular_alt</span>
          <span className="material-icons-round text-lg opacity-60">wifi</span>
          <span className="material-icons-round text-lg opacity-60">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-4 py-2 flex items-center justify-between sticky top-12 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-40 border-b border-primary/10 shrink-0">
        <button 
          onClick={onBack}
          className="flex items-center text-primary transition-opacity active:opacity-50"
        >
          <span className="material-icons-round text-2xl">chevron_left</span>
          <span className="text-lg font-bold">Ajustes</span>
        </button>
        <h1 className="text-lg font-black absolute left-1/2 -translate-x-1/2 tracking-tight">Información</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* App Identity Branding */}
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/20 mb-6">
            <span className="material-icons-round text-white text-5xl">handshake</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">Financiamiento P2P</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-medium">Transparencia y Seguridad</p>
        </div>

        {/* Section: Software */}
        <div className="px-6 mb-10">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-3 ml-2">Software</h3>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden divide-y dark:divide-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
            {/* App Version */}
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center space-x-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-icons-round text-xl">info</span>
                </div>
                <span className="font-bold text-sm">Versión de la aplicación</span>
              </div>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">v2.4.0 (2023)</span>
            </div>
            {/* System Status */}
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center space-x-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-icons-round text-xl">sensors</span>
                </div>
                <span className="font-bold text-sm">Estado del sistema</span>
              </div>
              <div className="flex items-center bg-success/10 px-3 py-1.5 rounded-full border border-success/20">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse mr-2"></div>
                <span className="text-success text-[10px] font-black uppercase tracking-widest">Operativo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Legal y Créditos */}
        <div className="px-6 mb-12">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-3 ml-2">Legal y Créditos</h3>
          <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden divide-y dark:divide-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
            {/* Operator Info */}
            <button className="w-full flex items-center justify-between p-5 active:bg-primary/5 transition-colors group">
              <div className="flex items-center space-x-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-icons-round text-xl">account_balance</span>
                </div>
                <span className="font-bold text-sm">Información legal del operador</span>
              </div>
              <span className="material-icons-round text-slate-300">chevron_right</span>
            </button>
            {/* Licenses */}
            <button className="w-full flex items-center justify-between p-5 active:bg-primary/5 transition-colors group">
              <div className="flex items-center space-x-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-icons-round text-xl">gavel</span>
                </div>
                <span className="font-bold text-sm">Licencias</span>
              </div>
              <span className="material-icons-round text-slate-300">chevron_right</span>
            </button>
            {/* Credits */}
            <button className="w-full flex items-center justify-between p-5 active:bg-primary/5 transition-colors group">
              <div className="flex items-center space-x-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-icons-round text-xl">groups</span>
                </div>
                <span className="font-bold text-sm">Créditos del equipo</span>
              </div>
              <span className="material-icons-round text-slate-300">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Footer Logo/Tagline */}
        <div className="text-center px-6 py-8 opacity-40">
          <div className="flex items-center justify-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em]">
            <span>Desarrollado con</span>
            <span className="material-icons-round text-xs text-red-500">favorite</span>
            <span>por Fintech Labs</span>
          </div>
        </div>
      </main>

      {/* Tab Bar Container */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 pb-9 pt-4 px-8 z-50">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 group">
            <span className="material-icons-round text-[26px]">home</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
          </button>
          <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 group">
            <span className="material-icons-round text-[26px]">account_balance_wallet</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 group">
            <span className="material-icons-round text-[26px]">groups</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
          </button>
          <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary group">
            <div className="relative">
              <span className="material-icons-round text-[26px]">person</span>
              <div className="absolute top-0 right-0 size-1.5 bg-primary rounded-full border border-white dark:border-background-dark"></div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
          </button>
        </div>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>
    </div>
  );
};

export default AppInfo;