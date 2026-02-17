import React from 'react';
import { Screen } from '../types';

interface PoliciesLegalProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
  onTermsClick: () => void;
  onPrivacyPolicyClick: () => void;
  onBaseContractClick: () => void;
}

const PoliciesLegal: React.FC<PoliciesLegalProps> = ({ 
  onBack, 
  onNavigate, 
  onTermsClick, 
  onPrivacyPolicyClick,
  onBaseContractClick
}) => {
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
          <span className="material-icons-round">chevron_left</span>
          <span className="text-lg font-bold">Ajustes</span>
        </button>
        <h1 className="text-lg font-black absolute left-1/2 -translate-x-1/2 tracking-tight">Políticas y legales</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-8 space-y-10 pb-40">
        {/* Intro Section */}
        <section className="text-center space-y-3">
          <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20 shadow-inner">
            <span className="material-icons-round text-primary text-3xl">gavel</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">Tu seguridad es prioridad</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm px-6 font-medium leading-relaxed">
            Consulta tus contratos, términos aceptados y el historial de actividad legal vinculada a tu cuenta.
          </p>
        </section>

        {/* Documentos Vigentes */}
        <section className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 px-2">Documentos vigentes</h3>
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-[24px] overflow-hidden shadow-sm divide-y dark:divide-white/5">
            {/* Row 1 */}
            <button 
              onClick={onTermsClick}
              className="w-full flex items-center gap-4 p-5 active:bg-primary/5 transition-colors group"
            >
              <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                <span className="material-icons-round text-2xl">description</span>
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-[15px] tracking-tight">Términos y Condiciones</p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">v2.4 • Actualizado Oct 2023</p>
              </div>
              <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
            </button>
            {/* Row 2 */}
            <button 
              onClick={onPrivacyPolicyClick}
              className="w-full flex items-center gap-4 p-5 active:bg-primary/5 transition-colors group"
            >
              <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                <span className="material-icons-round text-2xl">security</span>
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-[15px] tracking-tight">Política de Privacidad</p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">v1.8 • Cumplimiento GDPR</p>
              </div>
              <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
            </button>
            {/* Row 3 */}
            <button 
              onClick={onBaseContractClick}
              className="w-full flex items-center gap-4 p-5 active:bg-primary/5 transition-colors group"
            >
              <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                <span className="material-icons-round text-2xl">assignment</span>
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-[15px] tracking-tight">Contrato base de préstamo</p>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Documento legal estandarizado</p>
              </div>
              <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
            </button>
          </div>
        </section>

        {/* Registro de actividad legal */}
        <section className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 px-2">Registro de actividad legal</h3>
          <div className="space-y-4">
            {/* Consentimientos */}
            <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-[24px] p-5 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-success/10 flex items-center justify-center text-success">
                   <span className="material-icons-round text-xl">verified_user</span>
                </div>
                <div>
                  <p className="text-[15px] font-bold tracking-tight">Consentimientos otorgados</p>
                  <p className="text-[11px] text-slate-500 font-medium">4 de 4 activos</p>
                </div>
              </div>
            </div>

            {/* Historial Log */}
            <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-[28px] overflow-hidden shadow-sm">
              <div className="p-5 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5">
                <p className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Log de Aceptación</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">Historial de firmas digitales</p>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-white/5">
                {/* Log Item 1 */}
                <div className="p-5 flex flex-col gap-2 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="text-[14px] font-bold tracking-tight">Contrato de préstamo #4492</span>
                    <span className="bg-success/10 text-success text-[9px] font-black px-2 py-0.5 rounded-full border border-success/20 uppercase tracking-tighter">FIRMADO</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <div className="flex items-center gap-1">
                      <span className="material-icons-round text-[14px]">event</span>
                      <span className="text-[11px] font-medium">24 Oct 2023</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="material-icons-round text-[14px]">schedule</span>
                      <span className="text-[11px] font-medium">14:30:12</span>
                    </div>
                  </div>
                  <p className="text-[9px] text-slate-400 mt-1 font-mono bg-slate-100 dark:bg-white/5 px-2 py-1 rounded inline-block w-fit">HASH: 8f2b...9d11</p>
                </div>
                {/* Log Item 2 */}
                <div className="p-5 flex flex-col gap-2 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="text-[14px] font-bold tracking-tight">Términos y Condiciones v2.4</span>
                    <span className="bg-success/10 text-success text-[9px] font-black px-2 py-0.5 rounded-full border border-success/20 uppercase tracking-tighter">ACEPTADO</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <div className="flex items-center gap-1">
                      <span className="material-icons-round text-[14px]">event</span>
                      <span className="text-[11px] font-medium">12 Oct 2023</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="material-icons-round text-[14px]">schedule</span>
                      <span className="text-[11px] font-medium">09:15:45</span>
                    </div>
                  </div>
                </div>
                {/* Log Item 3 */}
                <div className="p-5 flex flex-col gap-2 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                  <div className="flex justify-between items-start">
                    <span className="text-[14px] font-bold tracking-tight">Política de Privacidad v1.8</span>
                    <span className="bg-success/10 text-success text-[9px] font-black px-2 py-0.5 rounded-full border border-success/20 uppercase tracking-tighter">ACEPTADO</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <div className="flex items-center gap-1">
                      <span className="material-icons-round text-[14px]">event</span>
                      <span className="text-[11px] font-medium">12 Oct 2023</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="material-icons-round text-[14px]">schedule</span>
                      <span className="text-[11px] font-medium">09:14:20</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-primary/5 border border-dashed border-primary/20 rounded-[28px] text-center shadow-inner">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold leading-relaxed italic">
                "Todos los documentos están protegidos bajo protocolos de encriptación bancaria y custodia legal permanente."
              </p>
            </div>
          </div>
        </section>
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

export default PoliciesLegal;