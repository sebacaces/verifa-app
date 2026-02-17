import React from 'react';
import { Screen } from '../types';

interface BaseLoanContractProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const BaseLoanContract: React.FC<BaseLoanContractProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans relative overflow-hidden shadow-2xl transition-colors duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-6 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-50 shrink-0">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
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
          <span className="text-lg font-bold">Volver</span>
        </button>
        <h1 className="text-lg font-black absolute left-1/2 -translate-x-1/2 tracking-tight">Contrato Base</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-5 py-8 pb-40">
        <div className="bg-white text-slate-900 rounded-[32px] p-8 shadow-2xl relative overflow-hidden border border-slate-200">
          {/* Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none rotate-12">
             <span className="material-symbols-outlined text-[400px]">gavel</span>
          </div>

          <div className="relative z-10 space-y-6 text-[11px] leading-[1.6] text-justify font-medium">
            <div className="text-center border-b border-slate-200 pb-6 mb-8">
              <h2 className="font-black text-slate-900 text-lg leading-tight uppercase tracking-tight">CONTRATO DE PRÉSTAMO ENTRE PARTICULARES</h2>
              <p className="text-[9px] text-slate-500 font-bold mt-2 italic uppercase">Respaldo facilitado mediante Verifa P2P • ID: #P2P-8OB2XP</p>
            </div>

            <p>En Santiago, a 12 de febrero de 2026, comparecen:</p>

            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p><span className="font-black uppercase tracking-wider text-[9px]">1. EL PRESTAMISTA:</span> Alex Rivera (@Alex_Finance), debidamente identificado dentro de la plataforma <span className="font-bold text-primary">Verifa P2P</span>.</p>
              <p><span className="font-black uppercase tracking-wider text-[9px]">2. EL DEUDOR:</span> Elena Gilbert (@egilbert), debidamente identificado dentro de la plataforma <span className="font-bold text-primary">Verifa P2P</span>.</p>
            </div>

            <p>Ambas partes, en adelante denominadas conjuntamente como las “Partes”, declaran celebrar el presente Contrato de Préstamo entre Particulares, de conformidad con las siguientes cláusulas:</p>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">PRIMERO: OBJETO Y FINALIDAD DEL CONTRATO</h3>
              <p>El presente Contrato tiene por finalidad dejar constancia, respaldo y trazabilidad de una operación de préstamo de dinero celebrada directamente entre las Partes. Se celebra de forma voluntaria, informada y sin vicios del consentimiento.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">SEGUNDO: NATURALEZA DE LA PLATAFORMA</h3>
              <p>Las Partes reconocer que Verifa P2P es una plataforma tecnológica de facilitación y registro. No es banco, entidad financiera ni empresa de cobranza. Su intervención se limita a facilitar la generación, aceptación y almacenamiento digital del presente Contrato.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">TERCERO: MONTO DEL PRÉSTAMO Y DESGLOSE</h3>
              <p>El Prestamista entrega al Deudor el capital especificado a continuación, monto que el Deudor declara recibir a su entera conformidad:</p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Monto Líquido para Deudor:</span>
                  <span className="font-black text-slate-900">US$9.711,00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold uppercase text-[9px]">Tarifa de Plataforma (1%):</span>
                  <span className="font-black text-slate-900">US$97,11</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-black uppercase text-[10px] text-primary">TOTAL DESEMBOLSADO:</span>
                  <span className="font-black text-primary text-sm">US$9.808,11</span>
                </div>
              </div>
              <p className="mt-2">La entrega se realiza mediante el sistema de custodia temporal (Escrow) habilitado en la plataforma.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">CUARTO: PLAZO Y FORMA DE PAGO</h3>
              <p>El Deudor se obliga a restituir el monto señalado en un plazo de <b>14 días</b>, contados desde la firma. La fecha de vencimiento final es el <b>26-02-2026</b>.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">QUINTO: INTERESES</h3>
              <p>El préstamo devengará un interés de <b>5% mensual</b> pactado libremente.</p>
              <div className="bg-primary/5 p-3 rounded-lg border border-primary/10 mt-2">
                <p className="font-black text-primary text-xs">Total a reembolsar por el deudor: US$10.293,66</p>
              </div>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">SEXTO: INCUMPLIMIENTO Y MORA</h3>
              <p>El no pago constituirá al Deudor en mora automática. El estado de mora podrá reflejarse dentro de la plataforma y el registro del Contrato no podrá ser eliminado unilateralmente.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">SÉPTIMO: RENEGOCIACIÓN</h3>
              <p>Las Partes podrán renegociar condiciones siempre que exista consentimiento expreso y registro dentro de la plataforma.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">OCTAVO: RESPONSABILIDAD EXCLUSIVA</h3>
              <p>Las Partes son las únicas responsables del cumplimiento. La plataforma no responde por pérdidas ni perjuicios derivados del préstamo.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">NOVENO: IMPOSIBILIDAD DE ELIMINACIÓN</h3>
              <p>Mientras exista una obligación pendiente, el Deudor no podrá solicitar la eliminación del Contrato ni de su cuenta total.</p>
            </section>

            <section className="space-y-1">
              <h3 className="font-black text-[10px] uppercase border-l-2 border-primary pl-2 tracking-widest">DÉCIMO: FIRMAS ELECTRÓNICAS</h3>
              <p>Se perfecciona mediante firma electrónica simple conforme a normativa. 1. Firma del Prestamista. 2. Firma del Deudor.</p>
            </section>

            <section className="space-y-1 text-slate-400 border-t border-slate-100 pt-8 mt-12 text-center italic font-bold">
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <span className="material-symbols-outlined text-[120px] text-slate-900/10 italic font-thin scale-x-150 rotate-[-5deg] select-none">signature</span>
                  <p className="text-[10px] font-black uppercase text-slate-900">FIRMA PRESTAMISTA</p>
                  <p className="text-[8px] text-slate-400 mt-1">Validación de Fondos vía Escrow</p>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="mt-10 mb-20 text-center opacity-40">
           <p className="text-[10px] font-black uppercase tracking-[0.3em]">Documento Base v4.2.1</p>
           <p className="text-[9px] mt-2">Protocolo de seguridad Verifa P2P</p>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>
    </div>
  );
};

export default BaseLoanContract;