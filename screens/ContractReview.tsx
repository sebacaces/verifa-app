
import React, { useState, useMemo } from 'react';
import { LoanData } from '../types';

interface ContractReviewProps {
  data: LoanData;
  onBack: () => void;
  onConfirm: () => void;
}

const ContractReview: React.FC<ContractReviewProps> = ({ data, onBack, onConfirm }) => {
  const [isSigned, setIsSigned] = useState(false);
  const [securityConfirmed, setSecurityConfirmed] = useState(false);

  // Cálculos financieros exactos
  const netAmount = data.amount;
  const platformFee = netAmount * 0.01;
  const totalDisbursed = netAmount + platformFee;
  const interestAmount = data.interestRate > 0 ? (netAmount * (data.interestRate / 100)) : 0;
  const totalRepayment = totalDisbursed + interestAmount;

  const fmt = (val: number) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: data.currency }).format(val);

  const diffDays = useMemo(() => {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }, [data.startDate, data.endDate]);

  const canSubmit = isSigned && securityConfirmed;

  return (
    <div className="flex h-screen w-full flex-col bg-background-dark text-slate-100 font-sans overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 flex items-center bg-background-dark/90 backdrop-blur-xl px-4 py-3 border-b border-slate-800 z-30">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <div className="flex-1 text-center pr-10">
          <h1 className="text-sm font-black uppercase tracking-widest">Revisión de Contrato</h1>
          <p className="text-[10px] uppercase text-primary font-black tracking-tighter">Rol: Prestamista</p>
        </div>
      </header>

      {/* Contract Body - Scrollable */}
      <main className="flex-1 overflow-y-auto no-scrollbar bg-slate-900/10 p-4 pb-12">
        <div className="bg-white text-slate-900 rounded-[32px] p-8 shadow-2xl relative overflow-hidden border border-slate-200">
          {/* Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none rotate-12">
             <span className="material-symbols-outlined text-[400px]">gavel</span>
          </div>

          <div className="relative z-10 space-y-6 text-[11px] leading-[1.6] text-justify font-medium">
            <div className="text-center border-b border-slate-200 pb-6 mb-8">
              <h2 className="font-black text-slate-900 text-lg leading-tight uppercase tracking-tight">CONTRATO DE PRÉSTAMO ENTRE PARTICULARES</h2>
              <p className="text-[9px] text-slate-500 font-bold mt-2 italic uppercase">Respaldo facilitado mediante Verifa P2P • ID: #P2P-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
            </div>

            <p>En Santiago, a {new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}, comparecen:</p>

            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p><span className="font-black uppercase tracking-wider text-[9px]">1. EL PRESTAMISTA:</span> Alex Rivera (@Alex_Finance), debidamente identificado dentro de la plataforma <span className="font-bold text-primary">Verifa P2P</span>.</p>
              <p><span className="font-black uppercase tracking-wider text-[9px]">2. EL DEUDOR:</span> {data.recipient.name} ({data.recipient.handle}), debidamente identificado dentro de la plataforma <span className="font-bold text-primary">Verifa P2P</span>.</p>
            </div>

            <p>Ambas partes, en adelante denominadas conjuntamente como las “Partes”, declaran celebrar el presente <b>Contrato de Préstamo entre Particulares</b>, de conformidad con las siguientes cláusulas:</p>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">PRIMERO: OBJETO Y FINALIDAD DEL CONTRATO</h3>
              <p>El presente Contrato tiene por finalidad <b>dejar constancia, respaldo y trazabilidad</b> de una operación de préstamo de dinero celebrada <b>directamente entre las Partes</b>. Se celebra de forma voluntaria, informada y sin vicios del consentimiento.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">SEGUNDO: NATURALEZA DE LA PLATAFORMA</h3>
              <p>Las Partes reconocen que Verifa P2P es una plataforma tecnológica de facilitación y registro. No es banco, entidad financiera ni empresa de cobranza. Su intervención se limita a facilitar la generación, aceptación y almacenamiento digital del presente Contrato.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">TERCERO: MONTO DEL PRÉSTAMO Y DESGLOSE</h3>
              <p>El Prestamista entrega al Deudor el capital especificado a continuación, monto que el Deudor declara recibir a su entera conformidad:</p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Monto Líquido para Deudor:</span>
                  <span className="font-black text-slate-900">{fmt(netAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Tarifa de Plataforma (1%):</span>
                  <span className="font-black text-slate-900">{fmt(platformFee)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-black uppercase text-[10px] text-primary">TOTAL DESEMBOLSADO:</span>
                  <span className="font-black text-primary text-sm">{fmt(totalDisbursed)}</span>
                </div>
              </div>
              <p className="mt-2">La entrega se realiza mediante el sistema de custodia temporal (Escrow) habilitado en la plataforma.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">CUARTO: PLAZO Y FORMA DE PAGO</h3>
              <p>El Deudor se obliga a restituir el monto señalado en un plazo de <b>{diffDays} días</b>, contados desde la firma. La fecha de vencimiento final es el <b>{new Date(data.endDate).toLocaleDateString()}</b>.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">QUINTO: INTERESES</h3>
              <p>{data.interestRate > 0 ? `El préstamo devengará un interés de ${data.interestRate}% mensual pactado libremente.` : 'El préstamo no devengará intereses.'}</p>
              <p className="font-black text-slate-900 mt-1">Total a reembolsar por el deudor: {fmt(totalRepayment)}</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">SEXTO: INCUMPLIMIENTO Y MORA</h3>
              <p>El no pago constituirá al Deudor en mora automática. El estado de mora podrá reflejarse dentro de la plataforma y el registro del Contrato no podrá ser eliminado unilateralmente.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">SÉPTIMO: RENEGOCIACIÓN</h3>
              <p>Las Partes podrán renegociar condiciones siempre que exista consentimiento expreso y registro dentro de la plataforma.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">OCTAVO: RESPONSABILIDAD EXCLUSIVA</h3>
              <p>Las Partes son las únicas responsables del cumplimiento. La plataforma no responde por pérdidas ni perjuicios derivados del préstamo.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">NOVENO: IMPOSIBILIDAD DE ELIMINACIÓN</h3>
              <p>Mientras exista una obligación pendiente, el Deudor no podrá solicitar la eliminación del Contrato ni de su cuenta total.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">DÉCIMO: FIRMAS ELECTRÓNICAS</h3>
              <p>Se perfecciona mediante firma electrónica simple conforme a normativa. 1. Firma del Prestamista. 2. Firma del Deudor.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">DÉCIMO PRIMERO: PROTECCIÓN DE DATOS</h3>
              <p>Los datos serán tratados conforme a la Política de Privacidad y la legislación vigente.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">DÉCIMO SEGUNDO: LEGISLACIÓN APLICABLE</h3>
              <p>El presente Contrato se rige por las leyes de Chile.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest text-slate-900">DÉCIMO TERCERO: ACEPTACIÓN FINAL</h3>
              <p>Las Partes declaran haber leído íntegramente este Contrato, comprender su alcance y aceptarlo libremente.</p>
            </section>

            {/* Signature Area */}
            <div className="mt-12 pt-10 border-t border-slate-200">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h4 className="text-slate-900 font-black text-[10px] uppercase tracking-wider">FIRMA PRESTAMISTA</h4>
                  <p className="text-[9px] text-slate-500 font-bold italic">Validación de Fondos vía Escrow</p>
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
                    <span className="material-symbols-outlined text-4xl text-slate-900">gesture</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Dibujar Firma Digital</span>
                  </div>
                ) : (
                  <div className="relative">
                    <span className="material-symbols-outlined text-[140px] text-slate-900/40 italic font-thin scale-x-150 rotate-[-5deg] select-none">signature</span>
                    <div className="absolute bottom-[-10px] right-[-20px] bg-white border border-slate-200 px-2 py-0.5 rounded text-[8px] font-mono text-slate-400">
                      ID: AUTH-LND-{Math.floor(Date.now()/1000).toString().slice(-6)}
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
              Confirmo que los fondos están disponibles para ser bloqueados en Escrow y que acepto las 13 cláusulas del contrato aquí expuestas.
            </p>
          </label>
        </div>
      </main>

      {/* Sticky Footer */}
      <footer className="flex-shrink-0 p-6 bg-background-dark/95 backdrop-blur-xl border-t border-slate-800 z-50 shadow-[0_-15px_30px_rgba(0,0,0,0.5)]">
        <button 
          onClick={() => canSubmit && onConfirm()} 
          disabled={!canSubmit}
          className={`w-full text-white font-black py-5 rounded-[22px] transition-all flex items-center justify-center gap-3 text-lg ${canSubmit ? 'bg-primary shadow-xl shadow-primary/30 active:scale-95' : 'bg-slate-800 text-slate-500 opacity-50 cursor-not-allowed'}`}
        >
          <span className="material-symbols-outlined">{canSubmit ? 'send_money' : 'lock'}</span>
          Confirmar y Firmar Acuerdo
        </button>
      </footer>
    </div>
  );
};

export default ContractReview;
