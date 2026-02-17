
import React from 'react';
import { Screen } from '../types';

interface FeesAndCommissionsProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const FeesAndCommissions: React.FC<FeesAndCommissionsProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] min-h-screen bg-background-light dark:bg-background-dark relative flex flex-col shadow-2xl overflow-hidden border-x border-slate-200 dark:border-slate-800 font-sans text-slate-900 dark:text-slate-100">
      {/* iOS Status Bar & Header */}
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 px-6 pt-12 pb-4 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-start text-primary active:scale-90 transition-transform"
        >
          <span className="material-icons-round">arrow_back_ios</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">Comisiones y tarifas</h1>
        <div className="w-10 h-10 flex items-center justify-end text-primary cursor-help">
          <span className="material-icons-round">info</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-6 pt-6 pb-32 no-scrollbar">
        {/* Intro Text */}
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed font-medium">
          Transparencia total en tus operaciones. Las tarifas de servicio son procesadas automáticamente al momento de la firma y liberación de fondos.
        </p>

        {/* Tarifas de la Plataforma Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-icons-round text-primary text-xl">account_balance</span>
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Tarifas de la plataforma</h2>
          </div>
          <div className="bg-white dark:bg-primary/5 rounded-[22px] p-6 border border-primary/10 shadow-sm group hover:border-primary/30 transition-all">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-black text-lg mb-1 tracking-tight">Creación de contrato</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Tarifa de servicio por procesamiento y escrow. <br/><span className="text-primary font-bold italic text-[10px]">Costo asumido íntegramente por el deudor.</span></p>
              </div>
              <span className="text-3xl font-black text-primary">1%</span>
            </div>
          </div>
        </section>

        {/* Comisiones por Operación Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-icons-round text-primary text-xl">sync_alt</span>
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Modificaciones de acuerdo</h2>
          </div>
          <div className="space-y-3">
            <div className="bg-white dark:bg-primary/5 rounded-[22px] p-5 border border-primary/10 flex justify-between items-center hover:border-primary/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <span className="material-icons-round text-primary text-2xl">edit_note</span>
                </div>
                <div>
                  <h3 className="font-bold text-base tracking-tight leading-none">Renegociación</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">Tarifa fija por adenda legal</p>
                </div>
              </div>
              <span className="font-black text-xl text-primary">0.5%</span>
            </div>
          </div>
        </section>

        {/* Historial de Comisiones */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="material-icons-round text-primary text-xl">history</span>
              <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Historial de comisiones</h2>
            </div>
            <button 
              onClick={() => onNavigate(Screen.FEE_HISTORY)}
              className="text-[10px] font-black uppercase tracking-widest text-primary hover:opacity-70 transition-opacity"
            >
              Ver todo
            </button>
          </div>
          <div className="bg-white dark:bg-primary/5 rounded-[28px] border border-primary/10 divide-y divide-primary/10 overflow-hidden shadow-sm">
            <div className="p-5 flex justify-between items-center hover:bg-primary/5 transition-colors">
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight">Tarifa de Adenda</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 opacity-70">Contrato #3482 • 12 Oct 2023</span>
              </div>
              <span className="font-black text-slate-900 dark:text-white">-$4.25</span>
            </div>
            <div className="p-5 flex justify-between items-center hover:bg-primary/5 transition-colors">
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight">Servicio de Plataforma</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 opacity-70">Contrato #3412 • 05 Oct 2023</span>
              </div>
              <span className="font-black text-slate-900 dark:text-white">-$12.00</span>
            </div>
          </div>
        </section>

        {/* Facturación */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-icons-round text-primary text-xl">receipt_long</span>
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Facturación</h2>
          </div>
          <div className="bg-primary/5 border-2 border-dashed border-primary/20 rounded-[28px] p-8 flex flex-col items-center text-center shadow-inner">
            <p className="text-sm font-bold mb-6 text-slate-600 dark:text-slate-400">Descarga tu última factura legal para fines fiscales.</p>
            <button className="w-full max-w-[240px] bg-primary text-white font-black py-4 px-8 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95">
              <span className="material-icons-round text-xl">file_download</span>
              <span className="text-sm uppercase tracking-widest">Descargar PDF</span>
            </button>
          </div>
        </section>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 flex justify-between items-center px-6 pb-9 pt-4 pointer-events-auto">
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
        </div>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>

      {/* Floating Decorations */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
};

export default FeesAndCommissions;