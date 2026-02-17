import React, { useState } from 'react';

interface PrivacyDataProps {
  onBack: () => void;
}

const PrivacyData: React.FC<PrivacyDataProps> = ({ onBack }) => {
  const [historyVisible, setHistoryVisible] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-b border-primary/10 px-4 py-4 flex items-center shrink-0">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-primary/10 rounded-full transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-primary font-bold">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold pr-10 text-slate-900 dark:text-white">Privacidad y datos</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* Ocultar Perfil Section */}
        <section className="px-4 mt-6">
          <div className="bg-white dark:bg-slate-900/50 border border-primary/10 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-slate-900 dark:text-white">Ocultar perfil</span>
                  <div className="relative group/tooltip">
                    <span className="material-symbols-outlined text-slate-400 text-sm cursor-help">info</span>
                    <div className="opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible absolute left-0 bottom-full mb-2 w-48 p-3 bg-slate-800 text-white text-[10px] rounded-xl shadow-2xl transition-all z-20 leading-tight border border-white/5">
                      El modo privado está restringido temporalmente debido a compromisos financieros pendientes o políticas de seguridad.
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Impide nuevas interacciones financieras</span>
              </div>
              
              {/* iOS Disabled Toggle Style */}
              <div className="relative inline-flex items-center opacity-50 cursor-not-allowed">
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-800 rounded-full transition-colors"></div>
                <div className="absolute left-[2px] top-[2px] bg-white dark:bg-slate-400 w-5 h-5 rounded-full shadow-sm"></div>
                <span className="material-symbols-outlined text-[14px] absolute right-1.5 text-slate-400">lock</span>
              </div>
            </div>

            <div className="bg-primary/5 border-t border-primary/10 p-4">
              <p className="text-[11px] font-black text-primary uppercase tracking-widest mb-3">Requisitos de privacidad</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-bold">
                  <span className="material-symbols-outlined text-red-500 text-lg">cancel</span>
                  <span>No se puede ocultar si hay deuda activa</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-bold">
                  <span className="material-symbols-outlined text-red-500 text-lg">cancel</span>
                  <span>Reputación bajo el umbral mínimo</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-bold">
                  <span className="material-symbols-outlined text-success text-lg">check_circle</span>
                  <span>Cambio realizado hace menos de 6 meses</span>
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-4 px-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed italic font-medium">
            * Al ocultar tu perfil, dejas de ser visible en el marketplace de préstamos y no podrás recibir nuevas solicitudes de crédito.
          </p>
        </section>

        {/* Privacidad del Historial Section */}
        <section className="mt-10">
          <h3 className="px-6 mb-3 text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Privacidad del historial</h3>
          <div className="bg-white dark:bg-slate-900/50 border-y border-primary/10 shadow-sm">
            {/* Numero de prestamos */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-primary/5 text-slate-500 dark:text-slate-400">
              <div className="flex flex-col">
                <span className="text-base font-bold text-slate-900/60 dark:text-white/60">Número de préstamos realizados</span>
                <span className="text-[11px] text-slate-400 font-medium">Dato requerido para reputación</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <span className="text-[10px] font-black uppercase tracking-widest">Visible</span>
                <span className="material-symbols-outlined text-lg">lock</span>
              </div>
            </div>

            {/* Detalle de transacciones */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-primary/5">
              <div className="flex flex-col">
                <span className="text-base font-bold text-slate-900 dark:text-white">Detalle de transacciones</span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Muestra montos y fechas específicas</span>
              </div>
              {/* iOS Toggle Style */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={historyVisible}
                  onChange={(e) => setHistoryVisible(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 rounded-full peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full shadow-inner"></div>
              </label>
            </div>

            {/* Estado de cumplimiento */}
            <div className="flex items-center justify-between px-6 py-5 text-slate-500 dark:text-slate-400">
              <div className="flex flex-col">
                <span className="text-base font-bold text-slate-900/60 dark:text-white/60">Estado de cumplimiento</span>
                <span className="text-[11px] text-slate-400 font-medium italic">Cumplido / En Proceso / Incumplido</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-400">
                <span className="text-[10px] font-black uppercase tracking-widest">Visible</span>
                <span className="material-symbols-outlined text-lg">lock</span>
              </div>
            </div>
          </div>
        </section>

        {/* Gestión de Datos Section */}
        <section className="mt-10 px-4">
          <h3 className="px-2 mb-4 text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Gestión de datos</h3>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-5 bg-white dark:bg-slate-900/50 border border-primary/10 rounded-2xl hover:bg-primary/5 transition-all shadow-sm group">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary transition-transform group-active:scale-95">
                  <span className="material-symbols-outlined">download</span>
                </div>
                <span className="font-bold text-sm text-slate-900 dark:text-white">Descarga de datos personales</span>
              </div>
              <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-5 bg-white dark:bg-slate-900/50 border border-primary/10 rounded-2xl hover:bg-primary/5 transition-all shadow-sm group">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary transition-transform group-active:scale-95">
                  <span className="material-symbols-outlined">policy</span>
                </div>
                <span className="font-bold text-sm text-slate-900 dark:text-white">Política de retención de datos</span>
              </div>
              <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Encryption Footer */}
        <div className="mt-16 mb-12 flex flex-col items-center justify-center opacity-60 px-10">
          <img 
            alt="Security shield icon" 
            className="w-14 h-14 mb-4 opacity-80 grayscale brightness-150" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgZIUYgYaeZYO5WvFFWlfXK6oHUANbuvapq15Au1Wvpg5w0ITBkbyripBH8AiPu-lcHGuEffnvUeDiU-U3DJCvZLW_6K6_ODO9_MjqagHxGKoNnipaIOrV5I_2GCWMRIBpV_XUbasaow2aAPxn0GKLg56hhB-49xwNhUMbaj0BJCTsV27zBqJIZmRzyIRlbIx-Rjeap--QxRHg7wz6jZHM58g0mXW5bBSLLgmiOlK6jyJqItje54bqPsKrU_Z2uhhMWS4_CPpLPkQ"
          />
          <p className="text-[10px] text-center leading-relaxed uppercase tracking-[0.2em] font-black text-slate-500 dark:text-slate-400">
            Tus datos están protegidos bajo cifrado de grado bancario (AES-256)
          </p>
        </div>
      </main>

      {/* Navigation Fixed Width Container */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <nav className="w-full max-w-[430px] bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-primary/10 flex justify-around items-center px-4 py-3 pb-8 pointer-events-auto">
          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest">Wallet</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">groups</span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest">Comunidad</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined fill-icon">person</span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest">Perfil</span>
            <div className="w-1 h-1 bg-primary rounded-full mt-0.5 animate-pulse"></div>
          </button>
        </nav>
      </div>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-2 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full"></div>
      </div>
    </div>
  );
};

export default PrivacyData;