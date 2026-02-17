
import React from 'react';
import { Screen } from '../types';

interface ComplianceCertificatesProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const ComplianceCertificates: React.FC<ComplianceCertificatesProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] min-h-screen bg-[#0B0F17] relative flex flex-col shadow-2xl overflow-hidden border-x border-slate-800 font-sans text-slate-100">
      <style>{`
        .medal-gradient {
            background: radial-gradient(circle at 30% 30%, #FFD700 0%, #C5A028 60%, #8B6B0D 100%);
        }
        .card-premium {
            background: linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.8) 100%);
            border: 1px solid rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(10px);
        }
        .glass-dark {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
      `}</style>

      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-8 pt-4 shrink-0 z-50">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex gap-1.5 items-center">
          <span className="material-icons-round text-sm opacity-60">signal_cellular_alt</span>
          <span className="material-icons-round text-sm opacity-60">wifi</span>
          <span className="material-icons-round text-sm opacity-60">battery_full</span>
        </div>
      </div>

      <header className="px-6 pt-4 pb-2 flex items-center gap-4 shrink-0">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors text-primary active:scale-90"
        >
          <span className="material-symbols-outlined font-black">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-bold tracking-tight">Certificaciones</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pb-40 space-y-6 pt-4">
        
        {/* Risk Level Badge */}
        <div className="flex justify-between items-center bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="size-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Perfil de Riesgo: Muy Bajo</span>
          </div>
          <span className="material-symbols-outlined text-emerald-400 text-lg">verified</span>
        </div>

        {/* Módulo Principal de Reputación */}
        <section className="card-premium rounded-[32px] p-6 relative overflow-hidden shadow-2xl border-t border-white/10">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-black tracking-tight text-white">Certificado de Trayectoria</h2>
                <p className="text-[9px] text-slate-500 font-bold uppercase mt-1 opacity-70 tracking-widest">Validación Institucional Verifa</p>
              </div>
              <div className="w-12 h-12 medal-gradient rounded-full flex items-center justify-center shadow-lg ring-4 ring-gold/10">
                <span className="material-symbols-outlined text-black font-black text-2xl">military_tech</span>
              </div>
            </div>

            <div className="flex items-center gap-8 mb-8">
              <div className="flex flex-col items-center gap-2">
                <div className="text-center">
                  <span className="block text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Confianza Global</span>
                  <span className="text-4xl font-black text-white tracking-tighter">1,000</span>
                  <span className="text-[10px] font-bold text-primary ml-1 uppercase">pts</span>
                </div>
                {/* Mini Graph Evolution */}
                <div className="w-20 h-8 mt-2">
                   <svg viewBox="0 0 100 40" className="w-full h-full">
                     <path 
                       d="M0 35 L20 30 L40 32 L60 20 L80 15 L100 5" 
                       fill="none" 
                       stroke="#135bec" 
                       strokeWidth="3" 
                       strokeLinecap="round"
                     />
                     <circle cx="100" cy="5" r="4" fill="#135bec" />
                   </svg>
                   <span className="text-[7px] font-black text-slate-500 uppercase tracking-tighter block text-center mt-1">Evolución +12%</span>
                </div>
              </div>
              
              <div className="flex-1 space-y-4 border-l border-white/5 pl-6">
                <div>
                  <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Estatus Interno</p>
                  <p className="text-sm font-bold text-emerald-400">Cumplimiento Total</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">ID Registro</p>
                  <p className="text-sm font-bold font-mono text-slate-300">VF-4829-XJ</p>
                </div>
              </div>
            </div>

            {/* Internal Integrity Seal */}
            <div className="bg-slate-800/40 rounded-2xl p-5 border border-white/5 mb-6 flex items-center gap-4">
              <div className="size-10 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-xl">gavel</span>
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black text-white uppercase tracking-wider">Sello de Integridad Digital</p>
                <p className="text-[9px] text-slate-500 leading-tight mt-0.5">Este perfil ha sido auditado y validado mediante el algoritmo de comportamiento histórico de nuestra red.</p>
              </div>
            </div>

            <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
              <span className="text-xs uppercase tracking-widest">Descargar PDF</span>
            </button>
          </div>
          {/* Background Accent */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        </section>

        {/* Métricas Financieras Técnicas */}
        <section className="space-y-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">Indicadores de Desempeño</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-dark p-4 rounded-[24px]">
              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1.5 leading-none">Volumen Total</p>
              <p className="text-lg font-black text-white">$12,450.00</p>
            </div>
            <div className="glass-dark p-4 rounded-[24px]">
              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1.5 leading-none">Promedio / Acuerdo</p>
              <p className="text-lg font-black text-white">$889.20</p>
            </div>
            <div className="glass-dark p-4 rounded-[24px]">
              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1.5 leading-none">Disputas Abiertas</p>
              <p className="text-lg font-black text-emerald-400">0</p>
            </div>
            <div className="glass-dark p-4 rounded-[24px]">
              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1.5 leading-none">Incumplimientos</p>
              <p className="text-lg font-black text-emerald-400">0</p>
            </div>
          </div>
        </section>

        {/* Historial de Comportamiento */}
        <section className="space-y-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">Reputación P2P</h2>
          <div className="card-premium rounded-[32px] overflow-hidden shadow-xl border border-white/5">
            <div className="p-6 bg-slate-900/50 flex gap-6 items-center border-b border-white/5">
               {/* Internal QR for Verification */}
               <div className="size-20 bg-white p-2 rounded-xl flex-shrink-0 group relative cursor-pointer">
                  <div className="size-full bg-slate-100 flex flex-col items-center justify-center gap-0.5 border border-slate-200">
                    <div className="w-12 h-1 bg-slate-900"></div>
                    <div className="w-12 h-1 bg-slate-900"></div>
                    <div className="flex gap-0.5">
                       <div className="size-3 bg-slate-900"></div>
                       <div className="size-3 bg-slate-300"></div>
                       <div className="size-3 bg-slate-900"></div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                    <span className="material-symbols-outlined text-primary text-xl font-black">qr_code_scanner</span>
                  </div>
               </div>
               <div className="flex-1">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Puntuación Verifa</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-gold">4.9</span>
                    <span className="text-xs text-slate-500 font-bold">/ 5.0</span>
                  </div>
                  <div className="mt-2 flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <span key={i} className={`material-symbols-outlined text-[10px] ${i < 5 ? 'text-gold fill-icon' : 'text-slate-700'}`}>star</span>
                    ))}
                  </div>
               </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">Tasa de cumplimiento</span>
                  <span className="text-white font-black">98.2%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[98.2%] shadow-[0_0_8px_#10b981]"></div>
                </div>
                
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">Acuerdos finalizados</span>
                  <span className="text-white font-black">42</span>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black mb-1">Última validación</p>
                <p className="text-xs font-bold text-slate-300">Realizada por el sistema: Hoy, 12 Oct 2023</p>
              </div>
            </div>
          </div>
        </section>

        {/* Nota Legal Discreta */}
        <footer className="px-2 pt-4 opacity-30">
           <p className="text-[8px] text-slate-400 leading-relaxed text-center uppercase tracking-widest font-medium">
             Este documento es una certificación interna emitida por VERIFA P2P basada exclusivamente en el historial de transacciones dentro de la aplicación. La plataforma actúa como emisor y validador de estos datos. El desempeño pasado no garantiza resultados futuros.
           </p>
        </footer>
      </main>

      {/* Navigation Fixed Width Container */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-background-dark/90 backdrop-blur-xl border-t border-slate-800 flex justify-around items-center px-4 pb-6 z-50">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-500">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Inicio</span>
        </button>
        <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-500">
          <span className="material-symbols-outlined">account_balance_wallet</span>
          <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <span className="material-symbols-outlined">groups</span>
          <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Comunidad</span>
        </button>
        <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary">
          <div className="relative">
            <span className="material-symbols-outlined fill-icon">person</span>
            <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-primary rounded-full border border-background-dark animate-pulse"></div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
        </button>
      </div>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full"></div>
    </div>
  );
};

export default ComplianceCertificates;
