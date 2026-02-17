import React from 'react';
import { Screen } from '../types';

interface DebtManagementProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const DebtManagement: React.FC<DebtManagementProps> = ({ onBack, onNavigate }) => {
  const handleNotifyPayment = () => {
    onNavigate(Screen.CONFIRM_PAYMENT_NOTIFICATION);
  };

  const handlePayDirect = () => {
    onNavigate(Screen.LOAN_REPAYMENT);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-colors duration-300 relative">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-6 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-50 shrink-0">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center space-x-1.5">
          <span className="material-icons-round text-[16px]">signal_cellular_alt</span>
          <span className="material-icons-round text-[16px]">wifi</span>
          <span className="material-icons-round text-[16px]">battery_full</span>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28">
        <header className="mt-4 mb-8">
          <div className="flex items-center mb-6">
            <button 
              onClick={onBack}
              className="size-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white active:scale-90 transition-transform"
            >
              <span className="material-icons-round">chevron_left</span>
            </button>
            <h1 className="text-2xl font-bold ml-4 text-slate-900 dark:text-white">Gestión de Deudas</h1>
          </div>

          <div className="bg-primary p-6 rounded-2xl shadow-lg shadow-primary/20 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/70 text-sm font-medium">Total por Pagar</p>
              <h2 className="text-3xl font-black mt-1">$4.850,00 <span className="text-sm font-normal text-white/80">MXN</span></h2>
              <div className="mt-4 flex items-center text-[10px] font-black uppercase tracking-widest bg-white/10 w-fit px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/10">
                <span className="material-icons-round text-sm mr-1.5">schedule</span>
                3 Compromisos de pago
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute right-10 top-0 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
          </div>
        </header>

        <section className="space-y-4">
          <div className="flex justify-between items-center mb-2 px-1">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Mis Obligaciones</h3>
            <span className="text-[9px] font-black bg-slate-200 dark:bg-slate-800 px-2.5 py-1 rounded-full text-slate-600 dark:text-slate-300 uppercase tracking-widest">PROACTIVO</span>
          </div>

          {/* Vencido Item */}
          <div className="bg-white dark:bg-card-dark border border-danger/30 rounded-3xl p-5 shadow-sm relative overflow-hidden ring-1 ring-danger/10">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className="relative">
                  <img alt="Lender" className="w-12 h-12 rounded-full border-2 border-slate-200 dark:border-slate-800 object-cover" src="https://picsum.photos/seed/juan/150" />
                  <div className="absolute -right-1 -bottom-1 bg-primary rounded-full p-0.5 border-2 border-white dark:border-slate-900 flex items-center justify-center">
                    <span className="material-icons-round text-[10px] text-white">verified</span>
                  </div>
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-slate-900 dark:text-white">Juan Pérez</h4>
                  <p className="text-xs text-slate-500 font-medium">Préstamo Directo</p>
                </div>
              </div>
              <span className="bg-danger/10 text-danger text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border border-danger/20">Vencido</span>
            </div>
            
            <div className="flex justify-between items-end mb-5">
              <div>
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Deuda Total</p>
                <p className="text-2xl font-black text-danger">$1.250,00</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Venció el</p>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">12 Oct 2023</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 border-t border-slate-100 dark:border-white/5 pt-5">
              <button className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-black py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all text-[11px] uppercase tracking-widest active:scale-95">
                <span className="material-symbols-outlined text-lg">handshake</span>
                <span>Renegociar</span>
              </button>
              <button 
                onClick={handlePayDirect}
                className="bg-primary hover:bg-primary/90 text-white font-black py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all text-[11px] uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95"
              >
                <span className="material-icons-round text-lg">payments</span>
                <span>Pagar</span>
              </button>
            </div>
            
            <button 
              onClick={handleNotifyPayment}
              className="w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition-all text-[10px] uppercase tracking-widest active:scale-[0.98]"
            >
              <span className="material-icons-round text-base">outbox</span>
              <span>Notificar pago externo/directo</span>
            </button>
          </div>

          {/* Grace Period Item */}
          <div className="bg-white dark:bg-card-dark border border-warning/30 rounded-3xl p-5 shadow-sm ring-1 ring-warning/10">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className="size-12 rounded-full border-2 border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                   <img alt="Elena" className="w-full h-full object-cover" src="https://picsum.photos/seed/elena/150" />
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-slate-900 dark:text-white">Elena Martínez</h4>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-tighter">ID: #CON-9931</p>
                </div>
              </div>
              <span className="bg-warning/10 text-warning text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border border-warning/20">Plazo de Gracia</span>
            </div>

            <div className="flex justify-between items-end mb-5">
              <div>
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Monto Pendiente</p>
                <p className="text-2xl font-black text-slate-900 dark:text-white">$2.400,00</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Cierre de plazo</p>
                <p className="text-sm font-bold text-warning">Hoy, 23:59h</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 border-t border-slate-100 dark:border-white/5 pt-5">
              <button className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all text-[11px] uppercase tracking-widest active:scale-95">
                <span className="material-symbols-outlined text-lg">handshake</span>
                <span>Renegociar</span>
              </button>
              <button 
                onClick={handlePayDirect}
                className="bg-primary text-white font-black py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all text-[11px] uppercase tracking-widest active:scale-95 shadow-lg shadow-primary/20"
              >
                <span className="material-icons-round text-lg">payments</span>
                <span>Pagar</span>
              </button>
            </div>

            <button 
              onClick={handleNotifyPayment}
              className="w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition-all text-[10px] uppercase tracking-widest active:scale-[0.98]"
            >
              <span className="material-icons-round text-base">outbox</span>
              <span>Notificar pago externo/directo</span>
            </button>
          </div>

          {/* Active Item */}
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-3xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-lg border-2 border-slate-100 dark:border-slate-800">
                  CM
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-slate-900 dark:text-white">Carlos Méndez</h4>
                  <p className="text-xs text-slate-500 font-medium">Cuota 4/12</p>
                </div>
              </div>
              <span className="bg-success/10 text-success text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border border-success/20">Activo</span>
            </div>

            <div className="flex justify-between items-end mb-5">
              <div>
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Próximo Pago</p>
                <p className="text-2xl font-black text-slate-900 dark:text-white">$1.200,00</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Próx. Vencimiento</p>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">28 Oct 2023</p>
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-100 dark:border-white/5 pt-5">
              <button 
                onClick={handlePayDirect}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all active:scale-[0.98] text-xs uppercase tracking-[0.2em] shadow-xl"
              >
                <span className="material-symbols-outlined text-xl">rocket_launch</span>
                <span>Pagar Anticipadamente</span>
              </button>
              <button 
                onClick={handleNotifyPayment}
                className="w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition-all text-[10px] uppercase tracking-widest active:scale-[0.98]"
              >
                <span className="material-icons-round text-base">outbox</span>
                <span>Notificar pago externo/directo</span>
              </button>
            </div>
          </div>
        </section>

        {/* Reputation Improvement Card */}
        <div className="mt-10 p-5 bg-primary/5 dark:bg-primary/10 border border-primary/10 rounded-3xl flex items-start gap-5 shadow-inner">
          <div className="size-12 shrink-0 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="material-icons-round">trending_up</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-black text-slate-900 dark:text-primary tracking-tight">Mejora tu Reputación</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium leading-relaxed italic">
              Los pagos anticipados aumentan tu score crediticio en la comunidad en un 15%.
            </p>
          </div>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full z-[110] opacity-50"></div>
    </div>
  );
};

export default DebtManagement;