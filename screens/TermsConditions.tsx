import React from 'react';
import { Screen } from '../types';

interface TermsConditionsProps {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const TermsConditions: React.FC<TermsConditionsProps> = ({ onBack, onNavigate }) => {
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
          <span className="text-lg font-bold">Volver</span>
        </button>
        <h1 className="text-lg font-black absolute left-1/2 -translate-x-1/2 tracking-tight">Términos</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-6 py-8 pb-40 space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
            TÉRMINOS Y CONDICIONES DE USO Y POLÍTICA DE PRIVACIDAD
          </h2>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Modelo Base Profesional</p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
          {/* Section 1 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">1. IDENTIFICACIÓN DEL PRESTADOR DEL SERVICIO</h3>
            <p>
              La presente plataforma digital (en adelante, la “Plataforma”) es operada por <span className="text-primary font-bold">Verifa P2P Secured Solutions</span>, sociedad constituida conforme a las leyes de la República de Chile.
            </p>
            <p>
              La Empresa presta exclusivamente servicios tecnológicos de intermediación digital y gestión de información reputacional.
            </p>
            <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-5 border border-slate-100 dark:border-white/5 space-y-2">
              <p className="font-bold text-slate-900 dark:text-slate-200">La Empresa:</p>
              <ul className="space-y-1 ml-4 list-disc marker:text-primary">
                <li>No es banco.</li>
                <li>No es institución financiera.</li>
                <li>No capta dinero del público.</li>
                <li>No otorga créditos.</li>
                <li>No garantiza el cumplimiento de acuerdos entre usuarios.</li>
                <li>No actúa como parte en los acuerdos celebrados entre usuarios.</li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">2. ACEPTACIÓN DE LOS TÉRMINOS</h3>
            <p>Al crear una cuenta y aceptar estos términos, el usuario declara:</p>
            <ul className="space-y-2 ml-4 list-disc marker:text-primary">
              <li>Haber leído íntegramente el presente documento.</li>
              <li>Comprender el funcionamiento del sistema.</li>
              <li>Aceptar voluntariamente las condiciones aquí descritas.</li>
              <li>Otorgar consentimiento para el tratamiento de sus datos personales conforme a la Política de Privacidad.</li>
            </ul>
            <p className="italic font-bold text-slate-500">La aceptación electrónica tendrá el mismo valor legal que una firma manuscrita.</p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">3. NATURALEZA DEL SERVICIO</h3>
            <p>La Plataforma ofrece:</p>
            <ul className="space-y-2 ml-4 list-disc marker:text-primary">
              <li>Registro digital de acuerdos entre usuarios.</li>
              <li>Sistema de seguimiento de cumplimiento.</li>
              <li>Sistema de puntaje reputacional dinámico basado en comportamiento contractual.</li>
              <li>Herramientas de renegociación y registro de resolución de conflictos.</li>
              <li>Visualización histórica de cumplimiento.</li>
            </ul>
            <p className="bg-amber-500/5 text-amber-600 dark:text-amber-400 p-4 rounded-xl border border-amber-500/10 font-bold">
              La Empresa no interviene en la negociación ni valida el contenido económico o jurídico de los acuerdos.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">4. SISTEMA DE PUNTAJE Y REPUTACIÓN</h3>
            
            <div>
              <p className="font-bold text-slate-900 dark:text-slate-200 mb-1">4.1 Naturaleza del puntaje</p>
              <p>El puntaje de confianza constituye un indicador tecnológico informativo, basado en parámetros objetivos de cumplimiento o incumplimiento de compromisos registrados en la Plataforma.</p>
            </div>

            <div>
              <p className="font-bold text-slate-900 dark:text-slate-200 mb-1">4.2 Carácter no financiero</p>
              <p>El puntaje no constituye evaluación crediticia bancaria, no reemplaza informes comerciales oficiales y no implica certificación de solvencia.</p>
            </div>

            <div>
              <p className="font-bold text-slate-900 dark:text-slate-200 mb-1">4.3 Funcionamiento general</p>
              <ul className="space-y-2 ml-4 list-disc marker:text-primary">
                <li>El cumplimiento oportuno genera incrementos proporcionales de reputación.</li>
                <li>El incumplimiento genera pérdidas proporcionales de puntaje.</li>
                <li>La magnitud del impacto está vinculada al monto y gravedad del acuerdo.</li>
                <li>La renegociación aceptada por ambas partes no genera penalización.</li>
                <li>El incumplimiento no resuelto puede generar congelamiento de recuperación de puntaje.</li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">5. RESPONSABILIDAD ENTRE USUARIOS</h3>
            <p>Los acuerdos celebrados en la Plataforma son exclusivamente entre los usuarios y generan obligaciones directas entre ellos, sin vínculo contractual con la Empresa.</p>
            <p>Cualquier incumplimiento deberá resolverse directamente entre las partes o mediante las vías legales correspondientes. La Empresa no actúa como árbitro ni tribunal.</p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">6. LIMITACIÓN DE RESPONSABILIDAD</h3>
            <p>La Empresa no será responsable por pérdidas económicas entre usuarios, incumplimientos contractuales, daños indirectos o lucro cesante.</p>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">7. PRIVACIDAD Y PROTECCIÓN DE DATOS</h3>
            <p>La Empresa cumple con la <span className="font-bold text-primary">Ley Nº 19.628</span> sobre Protección de la Vida Privada. No vende datos personales a terceros.</p>
            <p>Los datos recolectados se utilizan exclusivamente para la operación del sistema reputacional, seguridad, prevención de fraude y mejora del servicio.</p>
          </section>

          {/* Section 8 & 9 */}
          <section className="space-y-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">8. ELIMINACIÓN DE CUENTA</h3>
            <p>La eliminación estará sujeta a no existir acuerdos activos pendientes ni incumplimientos no resueltos.</p>
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight pt-4">9. SUSPENSIÓN POR LA EMPRESA</h3>
            <p>La Empresa podrá suspender cuentas en caso de uso fraudulento, manipulación del sistema o entrega de información falsa.</p>
          </section>

          {/* Section 10, 11, 12 */}
          <section className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">10. PROPIEDAD INTELECTUAL</h3>
            <p>Todo el software, algoritmo, diseño y marca son propiedad exclusiva de la Empresa.</p>
            
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight pt-4">11. MODIFICACIONES</h3>
            <p>La Empresa podrá modificar estos términos. Las modificaciones serán notificadas en la Plataforma.</p>

            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight pt-4">12. LEGISLACIÓN Y JURISDICCIÓN</h3>
            <p>Estos términos se rigen por las leyes de la República de Chile y cualquier controversia será sometida a sus tribunales ordinarios.</p>
          </section>

          {/* Section 13 */}
          <section className="bg-slate-900 text-white dark:bg-primary/20 p-6 rounded-[32px] border border-white/10 space-y-4">
            <h3 className="text-lg font-black tracking-tight">13. DECLARACIÓN FINAL</h3>
            <p className="text-xs font-bold leading-relaxed opacity-90">
              El usuario declara entender que la Plataforma es un servicio tecnológico, no constituye entidad financiera, no garantiza cumplimiento entre partes y asume responsabilidad total por los acuerdos celebrados.
            </p>
          </section>
        </div>

        <div className="text-center opacity-30 pt-10">
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">Fin del documento legal</p>
          <p className="text-[9px] mt-2">v2.4.1 - Octubre 2023</p>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full z-[60]"></div>
    </div>
  );
};

export default TermsConditions;