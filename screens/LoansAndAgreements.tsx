
import React, { useState } from 'react';
import { Screen } from '../types';

interface LoanAgreement {
  id: string;
  type: 'otorgado' | 'recibido';
  name: string;
  handle: string;
  date: string;
  amount: number;
  status: 'al_dia' | 'en_mora' | 'renegociado';
  avatar: string;
}

interface LoansAndAgreementsProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
  onSeeAllHistory: () => void;
  onOpenDocs: () => void;
  onOpenCertificates: () => void;
}

const LoansAndAgreements: React.FC<LoansAndAgreementsProps> = ({ 
  onBack, 
  onNavigate, 
  onSeeAllHistory, 
  onOpenDocs,
  onOpenCertificates
}) => {
  // Mock data for the demonstration
  const agreements: LoanAgreement[] = [
    { id: '1', type: 'otorgado', name: 'Carlos Mendoza', handle: '@carlos_m', date: '12 Oct 2023', amount: 2500, status: 'al_dia', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNCiSnQqPNHA4ObfdsRw_vNd3rvdiu4_zPin9j0HpdxLAEDuGP6gAlv0FQv4CCYRz9rpbIIW7X3TLgZwFgx8uI6jh1ukCdKDktT1vfgtSzmGQwpMvk-xJDRXjK07qtJF_qGhK1ocO6QqZXrBXcPfy1xBc7V6XA6fO6NrvDXRGMCgojoamFgaVjcIwXkBmZm3FR8VGdjGP9b118hn6TNLNYdk_aaUW_Z7LVpwMw_gSESRBPED14Qy8es5nbDuPOncixUdFf7oHerAY' },
    { id: '2', type: 'recibido', name: 'Elena Rodriguez', handle: '@elena_r', date: '28 Sep 2023', amount: 1200, status: 'en_mora', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMT03eUGnMXuCdIFMaE-x9LcvbCuwVFS_Szmokezyyu0_3Rfjezzfl1MkQDImkNcIvB0kfck7E1hkboeF21ByQh733Y-TxlFB2G7IVKe3RxJFGE6qNjkuTMtJBEvotGWkS79Jiw6GfxnQTkTUcr9DbsWfJ9L5xF2OVTXFq-aZ-X6mi67AMA3cr6QlZc2jdcTHdGjmbBqreAFNQw5NNMzNVqMYB0Ul3wkOjCvtQIKyWAEJ7Mk5B9ReiyJNmmKQZKY7pneW390w1HJg' },
    { id: '3', type: 'otorgado', name: 'Marco Rossi', handle: '@mrossi', date: '15 Oct 2023', amount: 4500, status: 'renegociado', avatar: 'https://picsum.photos/seed/marco/100' },
    { id: '4', type: 'recibido', name: 'Sarah Konnor', handle: '@skonnor', date: '20 Oct 2023', amount: 850, status: 'al_dia', avatar: 'https://picsum.photos/seed/sarah/100' },
    { id: '5', type: 'otorgado', name: 'Lucas Silva', handle: '@lsilva', date: '05 Oct 2023', amount: 3100, status: 'al_dia', avatar: 'https://picsum.photos/seed/lucas/100' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'al_dia': return <span className="text-[9px] font-black text-success uppercase tracking-widest bg-success/10 px-2 py-0.5 rounded-md border border-success/20">Al día</span>;
      case 'en_mora': return <span className="text-[9px] font-black text-danger uppercase tracking-widest bg-danger/10 px-2 py-0.5 rounded-md border border-danger/20">En mora</span>;
      case 'renegociado': return <span className="text-[9px] font-black text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">Renegociado</span>;
      default: return null;
    }
  };

  const AgreementItem = ({ item }: { item: LoanAgreement }) => (
    <div className="flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl transition-all group active:scale-[0.98] border-b border-slate-100 dark:border-white/5 last:border-0">
      <div className="relative">
        <div className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden border border-slate-200 dark:border-white/5">
          <img className="w-full h-full object-cover" alt={item.name} src={item.avatar}/>
        </div>
        <div className={`absolute -bottom-1 -right-1 size-6 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center shadow-md ${item.type === 'otorgado' ? 'bg-success text-white' : 'bg-primary text-white'}`}>
          <span className="material-symbols-outlined text-[14px] font-bold">
            {item.type === 'otorgado' ? 'upload' : 'download'}
          </span>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">
          {item.type === 'otorgado' ? 'Préstamo Otorgado' : 'Préstamo Recibido'}
        </p>
        <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight leading-tight truncate">
          {item.type === 'otorgado' ? 'A: ' : 'De: '} {item.name}
        </p>
        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">
          {item.date}
        </p>
      </div>
      <div className="text-right shrink-0">
        <p className={`text-[15px] font-black tracking-tight ${item.type === 'otorgado' ? 'text-slate-900 dark:text-white' : 'text-slate-900 dark:text-white'}`}>
          ${new Intl.NumberFormat('es-CL').format(item.amount)}
        </p>
        <div className="mt-1.5">{getStatusBadge(item.status)}</div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300 relative overflow-hidden">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-8 pt-4 shrink-0 z-50">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-6 pt-4 pb-2 flex items-center gap-4 shrink-0">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-primary/10 transition-colors text-primary active:scale-90"
        >
          <span className="material-symbols-outlined font-black">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Préstamos y acuerdos</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pb-44 space-y-8 pt-4">
        
        {/* Resumen Superior */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[28px] p-6 shadow-xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-[100px]">account_balance_wallet</span>
          </div>
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest mb-1">Patrimonio en circulación</p>
              <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">$12,450.00</p>
            </div>
            <div className="bg-primary/10 p-3 rounded-2xl text-primary border border-primary/20">
              <span className="material-symbols-outlined font-black">wallet</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-800 pt-6 relative z-10">
            <div className="text-center">
              <p className="text-[9px] text-slate-500 dark:text-slate-400 font-black uppercase mb-1">Activos</p>
              <p className="text-xl font-black text-success">8</p>
            </div>
            <div className="text-center border-x border-slate-100 dark:border-slate-800">
              <p className="text-[9px] text-slate-500 dark:text-slate-400 font-black uppercase mb-1">Mora</p>
              <p className="text-xl font-black text-danger">1</p>
            </div>
            <div className="text-center">
              <p className="text-[9px] text-slate-500 dark:text-slate-400 font-black uppercase mb-1">Cerrados</p>
              <p className="text-xl font-black text-primary">12</p>
            </div>
          </div>
        </section>

        {/* RECUADRO GENERAL: Actividad Reciente */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Actividad Reciente</h2>
            <button 
              onClick={onSeeAllHistory}
              className="text-[10px] font-black text-primary uppercase tracking-widest hover:opacity-70 flex items-center gap-1"
            >
              Ver Todos
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[28px] overflow-hidden shadow-sm divide-y dark:divide-white/5">
            {agreements.slice(0, 3).map(item => <AgreementItem key={item.id} item={item} />)}
          </div>
        </section>

        {/* PRÉSTAMOS OTORGADOS */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Préstamos Otorgados</h2>
            <span className="bg-success text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Inversión</span>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[28px] overflow-hidden shadow-sm divide-y dark:divide-white/5">
            <div className="p-4 bg-success/5 flex items-center gap-3">
              <div className="size-8 rounded-lg bg-success/20 text-success flex items-center justify-center">
                 <span className="material-symbols-outlined text-xl">outbound</span>
              </div>
              <p className="text-[11px] font-bold text-success/80">Acuerdos donde eres Prestamista</p>
            </div>
            {agreements.filter(a => a.type === 'otorgado').map(item => <AgreementItem key={item.id} item={item} />)}
          </div>
        </section>

        {/* PRÉSTAMOS RECIBIDOS */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Préstamos Recibidos</h2>
            <span className="bg-primary text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">Obligaciones</span>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[28px] overflow-hidden shadow-sm divide-y dark:divide-white/5">
            <div className="p-4 bg-primary/5 flex items-center gap-3">
              <div className="size-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                 <span className="material-symbols-outlined text-xl">request_quote</span>
              </div>
              <p className="text-[11px] font-bold text-primary/80">Acuerdos donde eres Deudor</p>
            </div>
            {agreements.filter(a => a.type === 'recibido').map(item => <AgreementItem key={item.id} item={item} />)}
          </div>
        </section>

        {/* Centro de Documentación */}
        <section className="space-y-4">
          <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 px-1">Centro de Documentación</h2>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[32px] divide-y divide-slate-100 dark:divide-slate-800 shadow-xl overflow-hidden">
            <button 
              onClick={onOpenDocs}
              className="w-full flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="size-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined text-2xl">description</span>
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight leading-tight">Documentos firmados</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">14 archivos PDF generados</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
            </button>
            <button 
              onClick={onOpenCertificates}
              className="w-full flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="size-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined text-2xl fill-icon">verified_user</span>
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight leading-tight">Certificados de cumplimiento</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70">Reputación financiera P2P</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
            </button>
          </div>
          
          <button className="w-full py-5 bg-primary hover:bg-primary/90 text-white font-black rounded-[22px] shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-lg mt-4">
            <span className="material-symbols-outlined font-black">cloud_download</span>
            Descargar contratos
          </button>
        </section>
      </main>

      {/* Navigation Fixed Width Container */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <nav className="w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 flex justify-between items-center px-6 pb-9 pt-4 pointer-events-auto">
          <button onClick={() => onNavigate(Screen.DASHBOARD)} className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Inicio</span>
          </button>
          <button onClick={() => onNavigate(Screen.WALLET)} className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 relative">
            <span className="material-symbols-outlined">groups</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
          </button>
          <button onClick={() => onNavigate(Screen.PROFILE)} className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined fill-icon">person</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
            <div className="absolute top-0 right-0 size-1.5 bg-primary rounded-full border border-white dark:border-background-dark animate-pulse"></div>
          </button>
        </nav>
      </div>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-1.5 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>
    </div>
  );
};

export default LoansAndAgreements;