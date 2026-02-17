
import React from 'react';
import { Screen } from '../types';

interface NotificationSettingsProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="max-w-[430px] mx-auto min-h-screen flex flex-col relative overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl font-sans text-slate-900 dark:text-slate-100">
      <style>{`
        /* Custom Toggle Switch for iOS Look */
        .toggle-checkbox:checked + .toggle-label {
            background-color: #135bec;
        }
        .toggle-checkbox:checked + .toggle-label:after {
            transform: translateX(1.25rem);
        }
        .toggle-label:after {
            content: '';
            position: absolute;
            top: 2px;
            left: 2px;
            width: 1.5rem;
            height: 1.5rem;
            background: white;
            border-radius: 9999px;
            transition: transform 0.2s ease-in-out;
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-12 pb-4 flex items-center justify-between border-b border-slate-200 dark:border-primary/10">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-start text-primary active:scale-90 transition-transform"
        >
          <span className="material-icons-round">arrow_back_ios</span>
        </button>
        <h1 className="text-lg font-bold">Notificaciones</h1>
        <div className="w-10"></div> {/* Placeholder for symmetry */}
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto pb-32 no-scrollbar">
        {/* Channel Master Toggles */}
        <div className="px-4 mt-6">
          <div className="bg-white dark:bg-card-dark rounded-xl overflow-hidden border border-slate-200 dark:border-primary/5 shadow-sm">
            {/* Row 1: Push */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-primary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-icons-round">notifications_active</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Notificaciones Push</p>
                  <p className="text-xs text-slate-500">Alertas instantáneas en el móvil</p>
                </div>
              </div>
              <div className="relative inline-block w-12 h-7 align-middle select-none transition duration-200 ease-in">
                <input defaultChecked className="toggle-checkbox absolute block w-0 h-0 opacity-0" id="push-toggle" name="toggle" type="checkbox"/>
                <label className="toggle-label block overflow-hidden h-7 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer relative" htmlFor="push-toggle"></label>
              </div>
            </div>
            {/* Row 2: Email */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-icons-round">alternate_email</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Correo electrónico</p>
                  <p className="text-xs text-slate-500">Resúmenes y avisos oficiales</p>
                </div>
              </div>
              <div className="relative inline-block w-12 h-7 align-middle select-none transition duration-200 ease-in">
                <input defaultChecked className="toggle-checkbox absolute block w-0 h-0 opacity-0" id="email-toggle" name="toggle" type="checkbox"/>
                <label className="toggle-label block overflow-hidden h-7 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer relative" htmlFor="email-toggle"></label>
              </div>
            </div>
          </div>
        </div>

        {/* Category: Actividad de pagos */}
        <div className="px-4 mt-8">
          <h2 className="px-1 mb-2 text-xs font-bold uppercase tracking-wider text-primary/80">Actividad de pagos</h2>
          <div className="bg-white dark:bg-card-dark rounded-xl overflow-hidden border border-slate-200 dark:border-primary/5 shadow-sm">
            {/* Row: Recordatorios */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-primary/10">
              <div>
                <p className="font-medium text-sm">Recordatorios</p>
                <p className="text-xs text-slate-500">Avisos preventivos de pago</p>
              </div>
              <div className="relative inline-block w-12 h-7 align-middle select-none transition duration-200 ease-in">
                <input defaultChecked className="toggle-checkbox absolute block w-0 h-0 opacity-0" id="reminders-toggle" name="toggle" type="checkbox"/>
                <label className="toggle-label block overflow-hidden h-7 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer relative" htmlFor="reminders-toggle"></label>
              </div>
            </div>
            {/* Row: Avisos de vencimiento */}
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium text-sm">Avisos de vencimiento</p>
                <p className="text-xs text-slate-500">Notificar cuando un plazo ha expirado</p>
              </div>
              <div className="relative inline-block w-12 h-7 align-middle select-none transition duration-200 ease-in">
                <input defaultChecked className="toggle-checkbox absolute block w-0 h-0 opacity-0" id="due-toggle" name="toggle" type="checkbox"/>
                <label className="toggle-label block overflow-hidden h-7 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer relative" htmlFor="due-toggle"></label>
              </div>
            </div>
          </div>
        </div>

        {/* Category: Gestión de préstamos */}
        <div className="px-4 mt-8">
          <h2 className="px-1 mb-2 text-xs font-bold uppercase tracking-wider text-primary/80">Gestión de préstamos</h2>
          <div className="bg-white dark:bg-card-dark rounded-xl overflow-hidden border border-slate-200 dark:border-primary/5 shadow-sm">
            {/* Row: Cambios de estado */}
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium text-sm">Cambios de estado</p>
                <p className="text-xs text-slate-500">Préstamos aprobados, fondeados o finalizados</p>
              </div>
              <div className="relative inline-block w-12 h-7 align-middle select-none transition duration-200 ease-in">
                <input defaultChecked className="toggle-checkbox absolute block w-0 h-0 opacity-0" id="status-toggle" name="toggle" type="checkbox"/>
                <label className="toggle-label block overflow-hidden h-7 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer relative" htmlFor="status-toggle"></label>
              </div>
            </div>
          </div>
        </div>

        {/* Category: Legal */}
        <div className="px-4 mt-8">
          <h2 className="px-1 mb-2 text-xs font-bold uppercase tracking-wider text-primary/80">Legal</h2>
          <div className="bg-white dark:bg-card-dark rounded-xl overflow-hidden border border-slate-200 dark:border-primary/5 shadow-sm">
            {/* Row: Alertas legales */}
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium text-sm">Alertas legales o contractuales</p>
                <p className="text-xs text-slate-500">Firma de contratos y servicios de Escrow</p>
              </div>
              <div className="relative inline-block w-12 h-7 align-middle select-none transition duration-200 ease-in">
                <input defaultChecked className="toggle-checkbox absolute block w-0 h-0 opacity-0" id="legal-toggle" name="toggle" type="checkbox"/>
                <label className="toggle-label block overflow-hidden h-7 rounded-full bg-slate-300 dark:bg-slate-700 cursor-pointer relative" htmlFor="legal-toggle"></label>
              </div>
            </div>
          </div>
        </div>

        <div className="p-10 text-center">
          <p className="text-xs text-slate-400 leading-relaxed px-4 italic font-medium">
            Tus preferencias se sincronizarán automáticamente con todos tus dispositivos vinculados a esta cuenta.
          </p>
        </div>
      </main>

      {/* Navigation - Same as App BottomNav structure */}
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
                <span className="material-icons-round">settings</span>
                <div className="absolute top-0 right-0 size-1.5 bg-primary rounded-full border border-white dark:border-background-dark animate-pulse"></div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Ajustes</span>
          </button>
        </div>
      </nav>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>

      {/* Floating Decorations */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute top-1/2 -left-32 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
    </div>
  );
};

export default NotificationSettings;
