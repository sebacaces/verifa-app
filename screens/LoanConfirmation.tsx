
import React from 'react';
import { LoanData } from '../types';

interface LoanConfirmationProps {
  data: LoanData;
  onDone: () => void;
}

const LoanConfirmation: React.FC<LoanConfirmationProps> = ({ data, onDone }) => {
  const netPrincipal = data.amount;
  const platformFee = netPrincipal * 0.01;
  const lenderDisbursement = netPrincipal + platformFee;
  const interestAmount = data.interestRate > 0 ? (netPrincipal * (data.interestRate / 100)) : 0;
  const totalRepayment = lenderDisbursement + interestAmount;

  const fmt = (val: number) => new Intl.NumberFormat('es-CL', { 
    style: 'currency', 
    currency: data.currency,
    minimumFractionDigits: data.currency === 'USD' ? 2 : 0
  }).format(val);

  const handleDownload = () => {
    alert('Generando copia digital del contrato firmado... La descarga comenzará en breve.');
  };

  // Suponemos que si llegamos aquí, al menos el prestamista firmó.
  // Si estamos en flujo de deudor, ambos han firmado.
  const isFinalStep = true; 

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[#101622] text-slate-100 font-sans">
      {/* Elementos Decorativos de Fondo */}
      <div className="absolute top-0 inset-x-0 h-80 bg-gradient-to-b from-primary/20 via-primary/5 to-transparent pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 size-64 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="flex-1 flex flex-col items-center px-6 pt-16 pb-44 overflow-y-auto no-scrollbar relative z-10">
        {/* Icono de Éxito Animado */}
        <div className="relative mb-8">
          <div className="size-24 rounded-full bg-success/20 border-2 border-success/40 flex items-center justify-center relative z-10 shadow-[0_0_40px_rgba(11,218,94,0.2)]">
            <span className="material-symbols-outlined text-5xl text-success fill-icon animate-[scale-in_0.5s_ease-out]">check_circle</span>
          </div>
          <div className="absolute inset-0 bg-success/10 rounded-full blur-2xl animate-pulse"></div>
        </div>

        <h1 className="text-3xl font-black tracking-tight mb-2 text-center">¡Acuerdo Formalizado!</h1>
        <p className="text-slate-400 text-sm leading-relaxed text-center mb-8 max-w-[280px]">
          El contrato digital ha sido firmado por ambas partes y los fondos han sido liberados.
        </p>

        {/* Tarjeta de Resumen Financiero */}
        <div className="w-full bg-card-dark/60 backdrop-blur-md rounded-[32px] border border-white/10 p-6 mb-8 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Monto Líquido</span>
              <p className="text-2xl font-black text-white">{fmt(netPrincipal)}</p>
            </div>
            <div className="bg-success/20 p-3 rounded-2xl border border-success/30">
              <span className="material-symbols-outlined text-success text-2xl">account_balance_wallet</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
            <div>
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total a Reembolsar</p>
              <p className="text-base font-black text-primary">{fmt(totalRepayment)}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Fecha Vencimiento</p>
              <p className="text-base font-bold text-white">{new Date(data.endDate).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}</p>
            </div>
          </div>
        </div>

        {/* Línea de Tiempo de Estado */}
        <div className="w-full space-y-3 mb-8">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2 mb-4">Estado del Proceso</h3>
          
          {/* Paso 1: Firma Prestamista */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-success/5 border border-success/20">
            <div className="size-8 rounded-full bg-success/20 flex items-center justify-center text-success">
              <span className="material-symbols-outlined text-lg fill-icon">check</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white">Firma del Prestamista Verificada</p>
              <p className="text-[10px] text-success/70 font-medium">Sarah Konnor (@skonnor)</p>
            </div>
          </div>

          {/* Paso 2: Escrow */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-success/5 border border-success/20">
            <div className="size-8 rounded-full bg-success/20 flex items-center justify-center text-success">
              <span className="material-symbols-outlined text-lg fill-icon">account_balance</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white">Fondos Liberados de Escrow</p>
              <p className="text-[10px] text-success/70 font-medium">Transferencia exitosa al deudor</p>
            </div>
          </div>

          {/* Paso 3: Firma Deudor */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-success/5 border border-success/20">
            <div className="size-8 rounded-full bg-success/20 flex items-center justify-center text-success">
              <span className="material-symbols-outlined text-lg fill-icon">check</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white">Tu Firma Digital Verificada</p>
              <p className="text-[10px] text-success/70 font-medium">{data.recipient.handle}</p>
            </div>
          </div>
        </div>

        {/* Sección de Descarga */}
        <button 
          onClick={handleDownload}
          className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition-colors w-full group"
        >
          <div className="size-10 rounded-xl bg-slate-700/50 flex items-center justify-center text-slate-300 group-hover:text-primary transition-colors">
            <span className="material-symbols-outlined">picture_as_pdf</span>
          </div>
          <div className="text-left flex-1">
            <p className="text-sm font-bold text-white">Descargar Contrato PDF</p>
            <p className="text-[10px] text-slate-500">Copia legal vinculante del acuerdo</p>
          </div>
          <span className="material-symbols-outlined text-slate-600">download</span>
        </button>
      </main>

      {/* Footer Fijo con Acciones Principales */}
      <footer className="flex-shrink-0 p-6 pb-12 bg-background-dark/95 backdrop-blur-xl border-t border-slate-800 z-50">
        <div className="max-w-[430px] mx-auto flex flex-col gap-3">
          <button 
            onClick={onDone}
            className="w-full bg-primary hover:bg-primary/90 text-white font-black py-5 rounded-2xl shadow-xl shadow-primary/30 active:scale-95 transition-all text-lg flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined font-bold">home</span>
            Volver al Inicio
          </button>
          <p className="text-[9px] text-slate-500 text-center uppercase tracking-[0.3em] font-bold">
            Verifa P2P Secured Transaction
          </p>
        </div>
      </footer>
      
      <style>{`
        @keyframes scale-in {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default LoanConfirmation;
