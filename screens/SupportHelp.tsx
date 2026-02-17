import React from 'react';
import { Screen } from '../types';

interface SupportHelpProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const SupportHelp: React.FC<SupportHelpProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] min-h-screen bg-background-light dark:bg-background-dark flex flex-col relative shadow-2xl overflow-hidden border-x border-slate-200 dark:border-slate-800 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <style>{`
        .ios-blur {
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
      `}</style>

      {/* Status Bar Spacer */}
      <div className="h-12 w-full shrink-0 flex justify-between items-center px-8 z-50">
        <span className="text-sm font-semibold opacity-60">9:41</span>
        <div className="flex gap-1.5 items-center opacity-60">
          <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm">wifi</span>
          <span className="material-symbols-outlined text-sm">battery_full</span>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="px-4 py-3 flex items-center justify-between sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 ios-blur shrink-0 border-b border-slate-200 dark:border-white/5">
        <button 
          onClick={onBack}
          className="flex items-center text-primary transition-opacity active:opacity-50"
        >
          <span className="material-symbols-outlined !text-2xl font-bold">chevron_left</span>
          <span className="text-lg font-bold -ml-1">Ajustes</span>
        </button>
        <h1 className="text-lg font-black absolute left-1/2 -translate-x-1/2 tracking-tight">Soporte y ayuda</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pt-6 pb-40 no-scrollbar">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
            <input 
              className="w-full bg-slate-200/50 dark:bg-slate-800/50 border-none rounded-2xl py-3.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-500 text-slate-900 dark:text-white outline-none shadow-inner" 
              placeholder="¿Cómo podemos ayudarte?" 
              type="text"
            />
          </div>
        </div>

        {/* Section 1: Recursos */}
        <section className="mb-10">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Recursos</h2>
          <div className="bg-white dark:bg-card-dark rounded-[24px] overflow-hidden border border-slate-200/50 dark:border-white/5 shadow-sm divide-y dark:divide-white/5">
            {/* Item */}
            <button className="w-full flex items-center justify-between p-5 active:bg-slate-100 dark:active:bg-primary/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">help_center</span>
                </div>
                <span className="font-bold text-[15px] tracking-tight">Centro de ayuda</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 !text-xl group-hover:text-primary transition-colors">chevron_right</span>
            </button>
            {/* Item */}
            <button className="w-full flex items-center justify-between p-5 active:bg-slate-100 dark:active:bg-primary/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">quiz</span>
                </div>
                <span className="font-bold text-[15px] tracking-tight">Preguntas frecuentes (FAQ)</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 !text-xl group-hover:text-primary transition-colors">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Section 2: Contacto */}
        <section className="mb-10">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Contacto</h2>
          <div className="bg-white dark:bg-card-dark rounded-[24px] overflow-hidden border border-slate-200/50 dark:border-white/5 shadow-sm divide-y dark:divide-white/5">
            {/* Item */}
            <button className="w-full flex items-center justify-between p-5 active:bg-slate-100 dark:active:bg-primary/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">chat_bubble_outline</span>
                </div>
                <span className="font-bold text-[15px] tracking-tight">Contactar soporte</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 !text-xl group-hover:text-primary transition-colors">chevron_right</span>
            </button>
            {/* Item */}
            <button className="w-full flex items-center justify-between p-5 active:bg-slate-100 dark:active:bg-primary/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">bug_report</span>
                </div>
                <span className="font-bold text-[15px] tracking-tight">Reportar un problema</span>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 !text-xl group-hover:text-primary transition-colors">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Section 3: Seguridad de la comunidad */}
        <section className="mb-10">
          <h2 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Seguridad de la comunidad</h2>
          <div className="bg-white dark:bg-card-dark rounded-[24px] overflow-hidden border border-slate-200/50 dark:border-white/5 shadow-sm">
            {/* Item Special */}
            <button className="w-full flex items-center justify-between p-5 active:bg-red-500/10 transition-colors group">
              <div className="flex items-center gap-4 text-left">
                <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">gpp_maybe</span>
                </div>
                <div>
                  <span className="font-black text-red-500 block text-[15px] tracking-tight">Reportar abuso o fraude</span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Protege a la comunidad P2P</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-red-500/40 !text-xl">priority_high</span>
            </button>
          </div>
        </section>

        {/* Additional Help Card */}
        <div className="relative h-40 w-full rounded-[28px] overflow-hidden mb-12 group cursor-pointer shadow-xl active:scale-[0.98] transition-all">
          <img 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            alt="Abstract deep blue and purple gradient pattern" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuZlNUK5MheYK3CgkxhwlufJu-Tqm888wk3F1-Phlqfc6JzutwtWo0NstoaFHPrq6XSns9sOsrvlWZTA5H9XEnAp0MstwT6vkINpt4IaaUYvnwbcL5H8mdE606xD6HGEb0--B2AWfBkjxczG99RKVQEBdjh9JaROwoupMIfCN9UGPF9U4pcyuNA9g4L0c5WPAtDP-zYwxdp2EZmp-xTgq_FVETd5xVfkybbd2ba28KdvdEvM9N5HNLM4gphEytDJzo2a7BpxS5XBI"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent opacity-90"></div>
          <div className="absolute inset-0 p-6 flex flex-col justify-center">
            <span className="text-white/70 text-[10px] font-black uppercase tracking-[0.2em] mb-1.5">Guía de usuario</span>
            <h3 className="text-white font-black text-xl leading-tight max-w-[200px]">Cómo funcionan los préstamos digitales</h3>
            <div className="mt-4 inline-flex items-center text-white font-black text-sm group/btn">
              Leer guía completa 
              <span className="material-symbols-outlined !text-sm ml-2 group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>
        </div>

        <div className="text-center opacity-40 mb-10">
          <p className="text-[10px] font-black uppercase tracking-[0.2em]">Verifa P2P Secured Support</p>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-24 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 px-6 flex items-start justify-between pt-4 z-50">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 transition-colors hover:text-primary group">
          <span className="material-symbols-outlined text-2xl group-active:scale-90 transition-transform">home</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
        </button>
        <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 transition-colors hover:text-primary group">
          <span className="material-symbols-outlined text-2xl group-active:scale-90 transition-transform">account_balance_wallet</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 transition-colors hover:text-primary group">
          <span className="material-symbols-outlined text-2xl group-active:scale-90 transition-transform">groups</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
        </button>
        <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary">
          <div className="relative">
            <span className="material-symbols-outlined text-2xl fill-icon">person</span>
            <div className="absolute top-0 right-0 size-1.5 bg-primary rounded-full border border-white dark:border-background-dark animate-pulse"></div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
        </button>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full z-[100]"></div>
    </div>
  );
};

export default SupportHelp;