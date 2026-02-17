
import React, { useState } from 'react';

interface SecurityProps {
  onBack: () => void;
  onChangePassword: () => void;
}

const Security: React.FC<SecurityProps> = ({ onBack, onChangePassword }) => {
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);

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
      <header className="px-5 pt-4 pb-6">
        <div className="flex items-center mb-8">
          <button onClick={onBack} className="flex items-center text-primary font-black group">
            <span className="material-symbols-outlined text-2xl group-active:-translate-x-1 transition-transform">chevron_left</span>
            <span className="text-lg tracking-tight">Ajustes</span>
          </button>
        </div>
        <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white px-1">Seguridad</h1>
      </header>

      <main className="flex-1 px-5 space-y-12 pb-32 overflow-y-auto no-scrollbar">
        {/* Group 1: Acceso */}
        <section className="space-y-4">
          <h2 className="px-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Acceso</h2>
          <div className="bg-white dark:bg-card-dark rounded-[32px] overflow-hidden border border-slate-200 dark:border-white/5 shadow-xl">
            <button 
              onClick={onChangePassword}
              className="w-full flex items-center justify-between p-7 hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left group"
            >
              <div className="flex items-center gap-5">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm group-active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-3xl">lock</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Cambiar contraseña</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Último cambio hace 3 meses</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-active:translate-x-1 transition-transform">chevron_right</span>
            </button>
            <div className="h-[1px] bg-slate-100 dark:bg-white/5 mx-7"></div>
            <button className="w-full flex items-center justify-between p-7 hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left group">
              <div className="flex items-center gap-5">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm group-active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-3xl">dialpad</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Configurar PIN</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Seguridad biométrica activa</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-active:translate-x-1 transition-transform">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Group 2: Protección Adicional */}
        <section className="space-y-4">
          <h2 className="px-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Protección adicional</h2>
          <div className="bg-white dark:bg-card-dark rounded-[32px] p-7 border border-slate-200 dark:border-white/5 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className={`size-14 rounded-2xl flex items-center justify-center shadow-sm transition-colors ${is2FAEnabled ? 'bg-primary/20 text-primary' : 'bg-slate-100 dark:bg-white/5 text-slate-400'}`}>
                  <span className={`material-symbols-outlined text-3xl ${is2FAEnabled ? 'fill-icon' : ''}`}>verified_user</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Autenticación (2FA)</span>
                  <span className="text-[11px] text-slate-500 font-medium leading-relaxed">Capa extra de seguridad para tu cuenta</span>
                </div>
              </div>
              {/* iOS Toggle Style */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={is2FAEnabled}
                  onChange={() => setIs2FAEnabled(!is2FAEnabled)}
                />
                <div className="w-14 h-8 bg-slate-200 dark:bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary shadow-inner"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Group 3: Sesiones y actividad */}
        <section className="space-y-4">
          <h2 className="px-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Sesiones y actividad</h2>
          <div className="bg-white dark:bg-card-dark rounded-[32px] overflow-hidden border border-slate-200 dark:border-white/5 shadow-xl">
            <button className="w-full flex items-center justify-between p-7 hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left group">
              <div className="flex items-center gap-5">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm group-active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-3xl">smartphone</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Dispositivos conectados</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">3 dispositivos activos</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[9px] px-3 py-1.5 rounded-lg bg-success/10 text-success font-black uppercase tracking-widest border border-success/20">Este disp.</span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-active:translate-x-1 transition-transform">chevron_right</span>
              </div>
            </button>
            <div className="h-[1px] bg-slate-100 dark:bg-white/5 mx-7"></div>
            <button className="w-full flex items-center justify-between p-7 hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left group">
              <div className="flex items-center gap-5">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm group-active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-3xl">history</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Historial de accesos</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Revisar ingresos recientes</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-active:translate-x-1 transition-transform">chevron_right</span>
            </button>
            <div className="h-[1px] bg-slate-100 dark:bg-white/5 mx-7"></div>
            <button className="w-full flex items-center justify-between p-7 hover:bg-red-500/5 transition-all text-left group">
              <div className="flex items-center gap-5">
                <div className="size-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 shadow-sm group-active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-3xl">logout</span>
                </div>
                <div className="flex flex-col text-red-500">
                  <span className="text-lg font-bold tracking-tight">Cerrar sesiones activas</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest mt-0.5 opacity-60">Seguridad global</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-red-300 dark:text-red-900/50 group-active:translate-x-1 transition-transform">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Group 4: Notificaciones */}
        <section className="space-y-4">
          <h2 className="px-2 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">Notificaciones de seguridad</h2>
          <div className="bg-white dark:bg-card-dark rounded-[32px] overflow-hidden border border-slate-200 dark:border-white/5 shadow-xl">
            <button className="w-full flex items-center justify-between p-7 hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left group">
              <div className="flex items-center gap-5">
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm group-active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-3xl">notifications_active</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Alertas críticas</span>
                  <span className="text-[11px] text-slate-500 font-medium mt-0.5">Notificaciones instantáneas</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-active:translate-x-1 transition-transform">chevron_right</span>
            </button>
          </div>
          <p className="px-6 py-4 bg-slate-100 dark:bg-white/5 rounded-3xl text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-bold uppercase tracking-widest text-center opacity-70">
            Te notificaremos inmediatamente ante cualquier actividad sospechosa detectada en tu cuenta.
          </p>
        </section>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full z-[80]"></div>
    </div>
  );
};

export default Security;
