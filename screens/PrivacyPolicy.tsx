import React from 'react';
import { Screen } from '../types';

interface PrivacyPolicyProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="w-full max-w-[430px] mx-auto min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans relative overflow-hidden shadow-2xl transition-colors duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-6 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-50 shrink-0">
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
          <span className="text-lg font-bold">Volver</span>
        </button>
        <h1 className="text-lg font-black absolute left-1/2 -translate-x-1/2 tracking-tight">Privacidad</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-6 py-8 pb-40 space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-black leading-tight tracking-tight text-slate-900 dark:text-white uppercase">
            POLÍTICA DE PRIVACIDAD
          </h2>
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Verifa P2P Secured Platform</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest italic">Última actualización: 24 Octubre 2023</p>
          </div>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
          {/* Section 1 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">1. IDENTIFICACIÓN DEL RESPONSABLE</h3>
            <p>
              <span className="text-primary font-bold">Verifa P2P Solutions</span>, en adelante “la Empresa”, es una sociedad dedicada a la prestación de servicios tecnológicos consistentes en la gestión digital de acuerdos entre usuarios y sistemas de reputación y confianza.
            </p>
            <p className="bg-slate-50 dark:bg-white/5 border-l-4 border-primary p-4 rounded-r-xl italic">
              La Empresa no es banco, institución financiera ni entidad de captación de fondos.
            </p>
            <div className="pt-2">
              <p className="text-xs font-bold text-slate-500">Correo de contacto: compliance@verifap2p.com</p>
              <p className="text-xs font-bold text-slate-500">Domicilio legal: Santiago, Región Metropolitana, Chile.</p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">2. INFORMACIÓN QUE RECOPILAMOS</h3>
            <p>Al utilizar la plataforma, podremos recopilar los siguientes datos:</p>
            
            <div className="space-y-4">
              <div className="bg-white dark:bg-card-dark rounded-2xl p-5 border border-slate-100 dark:border-white/5 shadow-sm">
                <p className="font-black text-[11px] uppercase tracking-wider text-primary mb-2">2.1 Datos de Identificación</p>
                <ul className="space-y-1 list-disc ml-4 opacity-80">
                  <li>Nombre completo y RUT.</li>
                  <li>Fecha de nacimiento.</li>
                  <li>Imagen o fotografía de validación biométrica.</li>
                </ul>
              </div>

              <div className="bg-white dark:bg-card-dark rounded-2xl p-5 border border-slate-100 dark:border-white/5 shadow-sm">
                <p className="font-black text-[11px] uppercase tracking-wider text-primary mb-2">2.2 Datos de Contacto</p>
                <ul className="space-y-1 list-disc ml-4 opacity-80">
                  <li>Correo electrónico verificado.</li>
                  <li>Número de teléfono móvil.</li>
                </ul>
              </div>

              <div className="bg-white dark:bg-card-dark rounded-2xl p-5 border border-slate-100 dark:border-white/5 shadow-sm">
                <p className="font-black text-[11px] uppercase tracking-wider text-primary mb-2">2.3 Información Transaccional</p>
                <ul className="space-y-1 list-disc ml-4 opacity-80">
                  <li>Historial de acuerdos celebrados.</li>
                  <li>Firmas electrónicas y estados de cumplimiento.</li>
                  <li>Puntaje de confianza (reputación interna).</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">3. FINALIDAD DEL TRATAMIENTO</h3>
            <p>Los datos personales son tratados con las siguientes finalidades:</p>
            <ul className="space-y-2 ml-4 list-disc marker:text-primary">
              <li>Crear y administrar cuentas de usuario.</li>
              <li>Permitir la celebración y trazabilidad de acuerdos digitales.</li>
              <li>Operar el sistema de puntaje y reputación automatizado.</li>
              <li>Prevenir fraude, suplantación o conductas abusivas.</li>
            </ul>
            <p className="bg-success/5 text-success p-4 rounded-xl border border-success/10 font-bold text-center">
              La Empresa NO vende ni comercializa tus datos personales.
            </p>
          </section>

          {/* Section 4 & 5 */}
          <section className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">4. BASE LEGAL DEL TRATAMIENTO</h3>
            <p>El tratamiento de datos se fundamenta en el consentimiento otorgado, la ejecución del contrato digital y el interés legítimo de resguardar la seguridad del sistema.</p>
            
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight pt-4">5. SISTEMA DE PUNTAJE Y REPUTACIÓN</h3>
            <p>La plataforma incorpora un sistema de evaluación que ajusta un puntaje de confianza. Este puntaje es una métrica interna y no representa una certificación crediticia financiera oficial.</p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">6. PROVEEDORES EXTERNOS</h3>
            <p>Podremos compartir información con terceros para:</p>
            <ul className="space-y-1 ml-4 list-disc marker:text-primary">
              <li>Procesamiento de pagos y custodia de fondos (Escrow).</li>
              <li>Verificación de identidad y almacenamiento en la nube.</li>
            </ul>
            <p className="italic opacity-80">Estos terceros operan bajo sus propias políticas de privacidad y marcos regulatorios.</p>
          </section>

          {/* Section 7, 8, 9 */}
          <section className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">7. SEGURIDAD DE LA INFORMACIÓN</h3>
            <p>Implementamos protocolos de cifrado AES-256 y medidas organizativas razonables, aunque ningún sistema es 100% infalible.</p>
            
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight pt-4">8. CONSERVACIÓN DE DATOS</h3>
            <p>Los datos se conservan mientras la cuenta esté activa o por el tiempo legal necesario para resolución de disputas.</p>

            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight pt-4">9. DERECHOS DEL USUARIO</h3>
            <p>Puedes solicitar acceso, rectificación, eliminación o cierre de cuenta enviando un correo oficial a la Empresa.</p>
          </section>

          {/* Section 10, 11, 12 */}
          <section className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">10. SUSPENSIÓN O ELIMINACIÓN</h3>
            <p>La Empresa podrá suspender cuentas por incumplimiento de términos o actividades fraudulentas detectadas.</p>
            
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight pt-4">11. MODIFICACIONES</h3>
            <p>Esta política puede ser modificada por cambios normativos o técnicos. Las actualizaciones serán publicadas en la plataforma.</p>

            <div className="bg-primary p-8 rounded-[32px] text-white shadow-2xl shadow-primary/30 space-y-4">
                <h3 className="text-lg font-black tracking-tight">12. ACEPTACIÓN</h3>
                <p className="text-xs font-bold leading-relaxed opacity-90">
                  Al crear una cuenta y utilizar la plataforma, el usuario declara haber leído, comprendido y aceptado esta Política de Privacidad de forma libre y voluntaria.
                </p>
            </div>
          </section>
        </div>

        <div className="text-center opacity-30 pt-10">
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">Confidencialidad Garantizada</p>
          <p className="text-[9px] mt-2 tracking-widest">Protocolo de Privacidad v1.8.2</p>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>
    </div>
  );
};

export default PrivacyPolicy;