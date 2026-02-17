
import React, { useState, useMemo } from 'react';
import { LoanData } from '../types';

interface BorrowerReviewProps {
  onBack: () => void;
  onConfirm: (data: LoanData) => void;
}

const BorrowerReview: React.FC<BorrowerReviewProps> = ({ onBack, onConfirm }) => {
  const [isSigned, setIsSigned] = useState(false);
  const [securityConfirmed, setSecurityConfirmed] = useState(false);

  // Datos mock alineados con la estructura de LoanData
  const loanDetails: LoanData = {
    recipient: { name: 'Alex Rivera', handle: '@Alex_Finance' },
    amount: 850.00,
    currency: 'USD',
    interestRate: 5,
    startDate: '2025-09-20',
    endDate: '2025-10-20',
    exposureLevel: 1,
    method: 'escrow'
  };

  // Datos adicionales para el desglose visual
  const platformFee = loanDetails.amount * 0.01;
  const totalDisbursed = loanDetails.amount + platformFee;
  const interestAmount = loanDetails.interestRate > 0 ? (loanDetails.amount * (loanDetails.interestRate / 100)) : 0;
  const totalRepayment = totalDisbursed + interestAmount;

  const fmt = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: loanDetails.currency }).format(val);

  const diffDays = useMemo(() => {
    const start = new Date(loanDetails.startDate);
    const end = new Date(loanDetails.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }, [loanDetails.startDate, loanDetails.endDate]);

  const canSubmit = isSigned && securityConfirmed;

  return (
    <div className="flex h-screen w-full flex-col bg-background-dark text-slate-100 font-sans overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 flex items-center bg-background-dark/90 backdrop-blur-xl px-4 py-3 border-b border-slate-800 z-30">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-800 transition-colors text-slate-300">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <div className="flex-1 text-center pr-10">
          <h1 className="text-sm font-black uppercase tracking-widest">Revisión de Contrato</h1>
          <p className="text-[10px] uppercase text-primary font-black tracking-tighter">Rol: Deudor</p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar bg-slate-900/10 p-4 pb-12">
        <div className="p-6 text-center bg-gradient-to-b from-primary/10 to-transparent rounded-t-[32px]">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Monto Neto a Recibir</p>
          <h2 className="text-4xl font-black text-white">{fmt(loanDetails.amount)}</h2>
        </div>

        <div className="bg-white text-slate-900 rounded-[32px] p-8 shadow-2xl relative overflow-hidden border border-slate-200">
          {/* Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none rotate-12">
             <span className="material-symbols-outlined text-[400px]">history_edu</span>
          </div>

          <div className="relative z-10 space-y-6 text-[11px] leading-[1.6] text-justify font-medium">
            <div className="text-center border-b border-slate-200 pb-6 mb-8">
              <h2 className="font-black text-slate-900 text-lg leading-tight uppercase tracking-tight">CONTRATO DE PRÉSTAMO ENTRE PARTICULARES</h2>
              <p className="text-[9px] text-slate-500 font-bold mt-2 italic uppercase">Respaldo facilitado mediante Verifa P2P • ID: #P2P-BOR-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
            </div>

            <p>En Santiago, a {new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}, comparecen:</p>

            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p><span className="font-black uppercase tracking-wider text-[9px]">1. EL PRESTAMISTA:</span> Sarah Konnor (@skonnor), identificado en la plataforma <span className="font-bold text-primary">Verifa P2P</span>.</p>
              <p><span className="font-black uppercase tracking-wider text-[9px]">2. EL DEUDOR (USTED):</span> {loanDetails.recipient.name} ({loanDetails.recipient.handle}), identificado en la plataforma <span className="font-bold text-primary">Verifa P2P</span>.</p>
            </div>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">PRIMERO: OBJETO Y FINALIDAD DEL CONTRATO</h3>
              <p>El presente Contrato tiene por finalidad <b>dejar constancia, respaldo y trazabilidad</b> de una operación de préstamo de dinero celebrada <b>directamente entre las Partes</b>.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">SEGUNDO: NATURALEZA DE LA PLATAFORMA</h3>
              <p>Las Partes reconocen que Verifa P2P es una plataforma de facilitación tecnológica. No es un banco ni entidad de crédito.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">TERCERO: MONTO DEL PRÉSTAMO Y DESGLOSE</h3>
              <p>El Deudor declara recibir el capital especificado a continuación, a su entera conformidad:</p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Capital Neto Recibido:</span>
                  <span className="font-black text-slate-900">{fmt(loanDetails.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Tarifa Plataforma:</span>
                  <span className="font-black text-slate-900">{fmt(platformFee)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-black uppercase text-[10px] text-primary">Monto Base de Reembolso:</span>
                  <span className="font-black text-primary text-sm">{fmt(totalDisbursed)}</span>
                </div>
              </div>
              <p className="mt-2 text-slate-500 text-[10px] italic">Los fondos se liberarán desde Escrow de forma inmediata tras la firma de este acuerdo.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">CUARTO: PLAZO Y FORMA DE PAGO</h3>
              <p>El Deudor se obliga a restituir el monto total en un plazo de <b>{diffDays} días</b>. Vencimiento: <b>{new Date(loanDetails.endDate).toLocaleDateString()}</b>.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">QUINTO: INTERESES</h3>
              <p>El préstamo devengará un interés de {loanDetails.interestRate}% mensual, resultando en un reembolso total de <b>{fmt(totalRepayment)}</b>.</p>
            </section>

            <section className="space-y-1 text-slate-500 text-[9px] border-t border-slate-100 pt-4">
              <p>El deudor acepta íntegramente las 13 cláusulas del contrato estándar de Verifa P2P incluyendo las políticas de incumplimiento y mora.</p>
            </section>

            {/* Signature Area */}
            <div className="mt-12 pt-10 border-t border-slate-200">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h4 className="text-slate-900 font-black text-[10px] uppercase tracking-wider">FIRMA DEL DEUDOR</h4>
                  <p className="text-[9px] text-slate-500 font-bold italic">Aceptación de Deuda y Recibo de Fondos</p>
                </div>
                {isSigned && (
                  <button onClick={() => setIsSigned(false)} className="text-[9px] font-black text-primary">BORRAR</button>
                )}
              </div>
              
              <div 
                onClick={() => setIsSigned(true)}
                className={`h-44 w-full rounded-2xl border-2 border-dashed transition-all flex items-center justify-center cursor-pointer ${isSigned ? 'bg-slate-50 border-primary/20 shadow-inner' : 'bg-slate-50 border-slate-200 hover:border-primary/40'}`}
              >
                {!isSigned ? (
                  <div className="flex flex-col items-center gap-2 opacity-30">
                    <span className="material-symbols-outlined text-4xl text-slate-900">edit_square</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 text-center px-4">Firma Digital para Recibir Fondos</span>
                  </div>
                ) : (
                  <div className="relative">
                    <span className="material-symbols-outlined text-[140px] text-slate-900/40 italic font-thin scale-x-150 rotate-[-8deg] select-none">signature</span>
                    <div className="absolute bottom-[-10px] right-[-20px] bg-white border border-slate-200 px-2 py-0.5 rounded text-[8px] font-mono text-slate-400">
                      ID: AUTH-BOR-{Math.floor(Date.now()/1000).toString().slice(-6)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Security Toggle */}
        <div className="mt-6 mb-8">
          <label className={`flex items-start gap-4 p-5 rounded-3xl border transition-all cursor-pointer ${securityConfirmed ? 'bg-primary/10 border-primary' : 'bg-card-dark border-slate-800'}`}>
            <div className="relative mt-1">
              <input 
                type="checkbox" 
                checked={securityConfirmed}
                onChange={(e) => setSecurityConfirmed(e.target.checked)}
                className="peer h-6 w-6 appearance-none rounded-lg border-2 border-slate-700 bg-transparent checked:bg-primary checked:border-primary focus:ring-0" 
              />
              <span className="material-symbols-outlined absolute text-white opacity-0 peer-checked:opacity-100 text-base left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none font-black">check</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
              Declaro haber leído íntegramente las 13 cláusulas de este Contrato de Préstamo, comprender su alcance y aceptarlo libremente para recibir los fondos.
            </p>
          </label>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex-shrink-0 p-6 bg-background-dark/95 backdrop-blur-xl border-t border-slate-800 z-50 shadow-[0_-20px_40px_rgba(0,0,0,0.8)]">
        <button 
          onClick={() => {
            onConfirm(loanDetails);
          }} 
          disabled={!canSubmit}
          className={`w-full text-white font-black py-5 rounded-[22px] transition-all flex items-center justify-center gap-3 text-lg ${canSubmit ? 'bg-primary shadow-xl shadow-primary/30 active:scale-95' : 'bg-slate-800 text-slate-500 opacity-50 cursor-not-allowed'}`}
        >
          <span className="material-symbols-outlined">{canSubmit ? 'account_balance_wallet' : 'lock'}</span>
          Firmar y Recibir {fmt(loanDetails.amount)}
        </button>
      </footer>
    </div>
  );
};

export default BorrowerReview;
