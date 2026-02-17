
import React, { useState } from 'react';

interface AccountProps {
  onBack: () => void;
}

const languages = [
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', label: '中文 (Chino)', flag: '🇨🇳' },
  { code: 'ja', label: '日本語 (Japonés)', flag: '🇯🇵' },
];

const currencies = [
  { code: 'CLP', label: 'Peso Chileno', symbol: '$' },
  { code: 'USD', label: 'Dólar Estadounidense', symbol: 'US$' },
  { code: 'EUR', label: 'Euro', symbol: '€' },
  { code: 'GBP', label: 'Libra Esterlina', symbol: '£' },
  { code: 'JPY', label: 'Yen Japonés', symbol: '¥' },
  { code: 'MXN', label: 'Peso Mexicano', symbol: '$' },
  { code: 'BRL', label: 'Real Brasileño', symbol: 'R$' },
];

const Account: React.FC<AccountProps> = ({ onBack }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[1]);
  const [activeSheet, setActiveSheet] = useState<'none' | 'language' | 'currency'>('none');

  const openSheet = (type: 'language' | 'currency') => setActiveSheet(type);
  const closeSheet = () => setActiveSheet('none');

  return (
    <div className={`flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300 ${activeSheet !== 'none' ? 'overflow-hidden h-screen' : ''}`}>
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 px-4 pt-12 pb-6">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="size-12 flex items-center justify-center text-primary active:scale-90 transition-transform bg-primary/5 rounded-2xl">
            <span className="material-symbols-outlined font-black">arrow_back_ios_new</span>
          </button>
          <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Cuenta</h1>
          <div className="w-12"></div>
        </div>
      </header>

      {/* Content Area */}
      <main className={`flex-1 px-5 py-8 space-y-10 overflow-y-auto no-scrollbar pb-32 transition-all duration-500 ${activeSheet !== 'none' ? 'blur-md scale-[0.98] opacity-60' : ''}`}>
        
        {/* User Profile Quick View - Larger & More Spaced */}
        <div className="flex items-center space-x-6 mb-4 px-2">
          <div className="relative group">
            <div className="w-20 h-20 rounded-[28px] overflow-hidden border-4 border-primary/20 shadow-2xl transition-transform group-hover:scale-105">
              <img 
                alt="Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2vaZhLmcnjD1-mJ-aXvmumOquYO32c8sIf57Qzu7Uy_X131_YroRrX6xZDpbtv6yEhMgSM_D4Jyjeo0e4K4YoyA4YTeXkUsfw5ZT9R1iTpCvTuWUV4TVB3zTP12aWZIfYri7TesPnJZ922IZs-0etFHk9bTQh6r78m4thS2c3PPpQgceY0IOWET0dMDYSCLv7yCZ4caN7qAHLaqeOz6gL74WGrLC3iIiGhJo0lQqEByIFT1doOf-n3lGlb1Qa1LGxpYurKxE--QY"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success border-4 border-background-light dark:border-background-dark rounded-full shadow-lg"></div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">Carlos Mendoza</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-bold tracking-widest uppercase opacity-60 mt-1">ID: 4829-XJ20</p>
          </div>
        </div>

        {/* Section: Datos de la cuenta - Larger Cards */}
        <section className="space-y-4">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 px-2">Datos de la cuenta</h3>
          <div className="bg-white dark:bg-card-dark rounded-[32px] overflow-hidden border border-slate-200 dark:border-white/5 shadow-xl">
            {/* Row: Fecha de Creación */}
            <div className="flex items-center justify-between p-7 border-b border-slate-100 dark:border-white/5">
              <div className="flex items-center space-x-4">
                <div className="size-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-500 text-2xl">calendar_today</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Fecha de registro</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">12 de Octubre, 2023</span>
                </div>
              </div>
            </div>
            {/* Row: Estado de la Cuenta */}
            <div className="flex items-center justify-between p-7">
              <div className="flex items-center space-x-4">
                <div className="size-12 rounded-2xl bg-success/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-success text-2xl fill-icon">verified_user</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Estado actual</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">Cuenta Verificada</span>
                </div>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-success text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-success/20">
                Activa
              </span>
            </div>
          </div>
        </section>

        {/* Section: Preferencias - Large interactive items */}
        <section className="space-y-4">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 px-2">Personalización</h3>
          <div className="bg-white dark:bg-card-dark rounded-[32px] overflow-hidden border border-slate-200 dark:border-white/5 shadow-xl">
            {/* Selector: Idioma */}
            <button 
              onClick={() => openSheet('language')}
              className="w-full flex items-center justify-between p-7 border-b border-slate-100 dark:border-white/5 active:bg-slate-50 dark:active:bg-white/5 transition-all text-left group"
            >
              <div className="flex items-center space-x-4">
                <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined text-primary text-2xl">language</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Idioma del sistema</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">{selectedLanguage.label}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedLanguage.flag}</span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-active:translate-x-1 transition-transform">chevron_right</span>
              </div>
            </button>

            {/* Selector: Moneda */}
            <button 
              onClick={() => openSheet('currency')}
              className="w-full flex items-center justify-between p-7 border-b border-slate-100 dark:border-white/5 active:bg-slate-50 dark:active:bg-white/5 transition-all text-left group"
            >
              <div className="flex items-center space-x-4">
                <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined text-primary text-2xl">payments</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Divisa preferida</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">{selectedCurrency.code} ({selectedCurrency.symbol})</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-active:translate-x-1 transition-transform">chevron_right</span>
            </button>

            {/* Row: Zona Horaria */}
            <div className="w-full flex items-center justify-between p-7 opacity-70">
              <div className="flex items-center space-x-4">
                <div className="size-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-500 text-2xl">schedule</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Ubicación horaria</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight">GMT-5 (Santiago/NY)</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 opacity-40">lock</span>
            </div>
          </div>
        </section>

        {/* Account Actions - Bigger & More Visual */}
        <section className="pt-4 px-2">
          <button className="w-full bg-red-500/5 text-red-500 border border-red-500/20 rounded-3xl p-7 flex items-center justify-between font-black uppercase text-[12px] tracking-widest active:scale-[0.98] transition-all hover:bg-red-500/10 group shadow-lg shadow-red-500/5">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">delete_forever</span>
              <span>Eliminar mi cuenta</span>
            </div>
            <span className="material-symbols-outlined opacity-40">arrow_forward</span>
          </button>
          <div className="mt-8 p-6 bg-slate-100 dark:bg-white/5 rounded-3xl border border-slate-200 dark:border-white/5">
            <p className="text-center text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-bold uppercase tracking-widest opacity-60">
              Aviso: La eliminación de datos requiere que todos los contratos activos estén liquidados y cerrados permanentemente.
            </p>
          </div>
        </section>
      </main>

      {/* --- SELECTION SHEETS --- */}
      {activeSheet !== 'none' && (
        <>
          <div 
            className="fixed inset-0 bg-black/80 z-[60] backdrop-blur-md animate-in fade-in duration-500"
            onClick={closeSheet}
          ></div>
          
          <div className="fixed bottom-0 left-0 right-0 z-[70] px-4 pb-12 max-w-[430px] mx-auto animate-in slide-in-from-bottom duration-500 cubic-bezier(0.32, 0.72, 0, 1)">
            <div className="bg-white/95 dark:bg-[#1c1c1e]/98 backdrop-blur-3xl rounded-[40px] overflow-hidden shadow-2xl border border-white/10">
              <div className="px-8 py-6 border-b border-slate-200 dark:border-white/5 flex justify-between items-center bg-slate-50/80 dark:bg-white/5">
                <h4 className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-500">
                  {activeSheet === 'language' ? 'Seleccionar Idioma' : 'Seleccionar Moneda'}
                </h4>
                <button 
                  onClick={closeSheet} 
                  className="size-10 flex items-center justify-center bg-primary/10 rounded-full text-primary"
                >
                  <span className="material-symbols-outlined font-black">close</span>
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto no-scrollbar py-4 px-3 space-y-2">
                {activeSheet === 'language' ? (
                  languages.map((lang) => (
                    <button 
                      key={lang.code}
                      onClick={() => { setSelectedLanguage(lang); closeSheet(); }}
                      className={`w-full px-6 py-5 flex items-center justify-between rounded-3xl transition-all duration-300 ${selectedLanguage.code === lang.code ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'hover:bg-slate-100 dark:hover:bg-white/5'}`}
                    >
                      <div className="flex items-center gap-5">
                        <span className="text-3xl">{lang.flag}</span>
                        <span className="text-lg font-black tracking-tight">
                          {lang.label}
                        </span>
                      </div>
                      {selectedLanguage.code === lang.code && (
                        <span className="material-symbols-outlined font-black">check_circle</span>
                      )}
                    </button>
                  ))
                ) : (
                  currencies.map((curr) => (
                    <button 
                      key={curr.code}
                      onClick={() => { setSelectedCurrency(curr); closeSheet(); }}
                      className={`w-full px-6 py-5 flex items-center justify-between rounded-3xl transition-all duration-300 ${selectedCurrency.code === curr.code ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'hover:bg-slate-100 dark:hover:bg-white/5'}`}
                    >
                      <div className="flex items-center gap-5">
                        <div className={`size-12 rounded-2xl flex items-center justify-center font-black text-lg ${selectedCurrency.code === curr.code ? 'bg-white/20' : 'bg-slate-100 dark:bg-white/10 text-slate-500'}`}>
                          {curr.symbol}
                        </div>
                        <div className="flex flex-col items-start">
                          <span className="text-lg font-black tracking-tight">{curr.code}</span>
                          <span className={`text-[10px] font-black uppercase tracking-widest ${selectedCurrency.code === curr.code ? 'text-white/60' : 'text-slate-400'}`}>{curr.label}</span>
                        </div>
                      </div>
                      {selectedCurrency.code === curr.code && (
                        <span className="material-symbols-outlined font-black">check_circle</span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full z-[80]"></div>

      <style>{`
        @keyframes slide-in-from-bottom {
          0% { transform: translateY(100%); }
          100% { transform: translateY(0); }
        }
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-in { animation-fill-mode: both; }
        .slide-in-from-bottom { animation-name: slide-in-from-bottom; }
        .fade-in { animation-name: fade-in; }
        .cubic-bezier(0.32, 0.72, 0, 1) { transition-timing-function: cubic-bezier(0.32, 0.72, 0, 1); }
      `}</style>
    </div>
  );
};

export default Account;
