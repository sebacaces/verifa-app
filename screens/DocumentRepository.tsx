
import React from 'react';
import { Screen } from '../types';

interface DocumentRepositoryProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const DocumentRepository: React.FC<DocumentRepositoryProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] min-h-screen bg-background-light dark:bg-background-dark relative flex flex-col shadow-2xl overflow-hidden border-x border-slate-200 dark:border-slate-800 font-sans">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-8 pt-4 shrink-0 z-50">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex gap-1.5 items-center text-slate-900 dark:text-white">
          <span className="material-icons-round text-sm">signal_cellular_alt</span>
          <span className="material-icons-round text-sm">wifi</span>
          <span className="material-icons-round text-sm">battery_full</span>
        </div>
      </div>

      <header className="px-6 pt-4 pb-2 flex items-center gap-4 shrink-0">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-primary/10 transition-colors text-primary active:scale-90"
        >
          <span className="material-icons-round">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Repositorio de documentos</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pb-32 pt-4 space-y-6">
        <div className="relative">
          <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-500" 
            placeholder="Buscar documentos..." 
            type="text"
          />
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Documentos firmados</h2>
            <span className="text-[11px] font-bold text-slate-400">14 resultados</span>
          </div>

          <div className="space-y-3">
            {/* Document Item 1 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-500">description</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate text-slate-900 dark:text-white">Contrato de Préstamo - ID #8492</h3>
                <div className="flex flex-col gap-0.5 mt-0.5">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <span className="material-icons-round text-[14px]">person</span>
                    Carlos Mendoza
                  </p>
                  <p className="text-[10px] text-slate-400">Firmado: 12 Oct 2023</p>
                </div>
              </div>
              <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary/10 group transition-colors">
                <span className="material-icons-round text-slate-500 group-hover:text-primary">download</span>
              </button>
            </div>

            {/* Document Item 2 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-amber-500">handshake</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate text-slate-900 dark:text-white">Renegociación - ID #7231</h3>
                <div className="flex flex-col gap-0.5 mt-0.5">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <span className="material-icons-round text-[14px]">person</span>
                    Elena Rodriguez
                  </p>
                  <p className="text-[10px] text-slate-400">Firmado: 28 Sep 2023</p>
                </div>
              </div>
              <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary/10 group transition-colors">
                <span className="material-icons-round text-slate-500 group-hover:text-primary">download</span>
              </button>
            </div>

            {/* Document Item 3 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-green-500">verified_user</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate text-slate-900 dark:text-white">Liberación de Garantía - ID #9012</h3>
                <div className="flex flex-col gap-0.5 mt-0.5">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <span className="material-icons-round text-[14px]">person</span>
                    Javier Ortiz
                  </p>
                  <p className="text-[10px] text-slate-400">Firmado: 15 Sep 2023</p>
                </div>
              </div>
              <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary/10 group transition-colors">
                <span className="material-icons-round text-slate-500 group-hover:text-primary">download</span>
              </button>
            </div>

            {/* Document Item 4 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-500">description</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate text-slate-900 dark:text-white">Acuerdo de Inversión - ID #6543</h3>
                <div className="flex flex-col gap-0.5 mt-0.5">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <span className="material-icons-round text-[14px]">person</span>
                    Marina Silva
                  </p>
                  <p className="text-[10px] text-slate-400">Firmado: 02 Sep 2023</p>
                </div>
              </div>
              <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary/10 group transition-colors">
                <span className="material-icons-round text-slate-500 group-hover:text-primary">download</span>
              </button>
            </div>

            {/* Document Item 5 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-500">description</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate text-slate-900 dark:text-white">Contrato de Préstamo - ID #5521</h3>
                <div className="flex flex-col gap-0.5 mt-0.5">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                    <span className="material-icons-round text-[14px]">person</span>
                    Ricardo Gómez
                  </p>
                  <p className="text-[10px] text-slate-400">Firmado: 28 Ago 2023</p>
                </div>
              </div>
              <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-primary/10 group transition-colors">
                <span className="material-icons-round text-slate-500 group-hover:text-primary">download</span>
              </button>
            </div>
          </div>
        </section>

        <button className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 active:scale-[0.98] transition-all">
          <span className="material-icons-round">cloud_download</span>
          Descargar lote (.zip)
        </button>
      </main>

      {/* Navigation Fixed Width Container */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-white/80 dark:bg-slate-900/80 ios-blur border-t border-slate-200 dark:border-slate-800 flex justify-around items-center px-4 pb-6 z-50">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">home</span>
          <span className="text-[10px] font-bold">Inicio</span>
        </button>
        <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">account_balance_wallet</span>
          <span className="text-[10px] font-bold">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">groups</span>
          <span className="text-[10px] font-bold">Comunidad</span>
        </button>
        <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors">
          <span className="material-icons-round">person</span>
          <span className="text-[10px] font-bold">Perfil</span>
        </button>
      </div>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-1.5 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>
    </div>
  );
};

export default DocumentRepository;