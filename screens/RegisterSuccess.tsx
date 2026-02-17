
import React from 'react';

interface RegisterSuccessProps {
  onStart: () => void;
}

const RegisterSuccess: React.FC<RegisterSuccessProps> = ({ onStart }) => {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[#101622] font-display">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"></div>
        <img
          alt="pattern"
          className="w-full h-full object-cover opacity-10 mix-blend-overlay"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwTTg1P4XuciHT4S3toocoFd3hstdFoYGjVzbH_9kSS9ac-pb5UH1PJshgMFK1j643x5eh6153h3PYIAjJkOBwAe0Q_UzAVgJe10o9MJLcXb-96i-F_Hm8jxpIkpTAMJlzJlUOOQhU9kEhSeKCoMwxak0tI8XwSiNosCxMy5Nq4x0YSa-l-2AS6XB3gntjF9yn5XCsIzunhmqRFPR401q-T3hb99kjjSydYIfYcbAZKt2XccRv8PQTKav3TRvSP7ZfM4Eu8b1doa8"
        />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-8 relative z-10">
        {/* Animated Central Visual */}
        <div className="relative mb-12 flex flex-col items-center">
          <div className="relative h-56 w-56 flex items-center justify-center">
            {/* Spinning decorative borders */}
            <div className="absolute inset-0 rounded-full border-4 border-primary/10"></div>
            <div className="absolute inset-0 rounded-full border-[1.5px] border-primary/40 border-t-transparent animate-[spin_4s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border-4 border-primary shadow-[0_0_30px_rgba(19,91,236,0.4)] flex items-center justify-center bg-[#192233]">
              {/* Big Success "Ticket" / Checkmark */}
              <div className="flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-[80px] text-white fill-icon">check_circle</span>
                <div className="mt-2 bg-primary/20 px-4 py-1 rounded-full border border-primary/30">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Score: 1.000</span>
                </div>
              </div>
            </div>

            {/* Verification floating badge */}
            <div className="absolute -top-1 -right-1 bg-success text-white p-3 rounded-full shadow-xl shadow-success/30 z-20">
              <span className="material-symbols-outlined text-2xl fill-icon">verified</span>
            </div>
          </div>

          {/* Subtle glow behind the circle */}
          <div className="absolute inset-0 bg-primary/30 blur-[80px] rounded-full -z-10 animate-pulse"></div>
        </div>

        {/* Welcome Text */}
        <div className="text-center space-y-6 max-w-sm">
          <h1 className="text-4xl font-black tracking-tight text-white leading-tight">
            ¡Bienvenido! <br />
            <span className="text-primary">Iniciamos con confianza total en ti</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed font-medium">
            Tu reputación comienza con el nivel <span className="text-white font-bold">Máximo (100%)</span>. Ahora es tu responsabilidad cuidarla y fortalecerla en cada acuerdo.
          </p>
        </div>

        {/* Email Verification Notice */}
        <div className="mt-4 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 max-w-sm text-center">
          <p className="text-blue-200 text-sm">
            Hemos enviado un <strong>correo de verificación</strong>. Por favor revísalo para activar todas las funciones.
          </p>
        </div>

        {/* Initial State Card */}
        <div className="mt-12 w-full bg-white/5 border border-white/10 rounded-[28px] p-6 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <div className="h-12 w-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shadow-inner">
              <span className="material-symbols-outlined text-3xl">shield_person</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-end mb-2">
                <p className="text-sm font-black text-white uppercase tracking-wider">Estado Inicial</p>
                <p className="text-xs font-black text-primary uppercase tracking-widest">Puntaje Máximo</p>
              </div>
              <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden p-0.5">
                <div className="bg-primary h-full rounded-full w-full shadow-[0_0_10px_rgba(19,91,236,0.8)]"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Action Footer */}
      <footer className="p-8 pb-14 relative z-10 w-full flex flex-col items-center">
        <button
          onClick={onStart}
          className="w-full bg-primary hover:bg-primary/90 text-white font-extrabold py-5 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-2xl shadow-primary/40 flex items-center justify-center group"
        >
          <span className="text-xl">Comenzar ahora</span>
          <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">arrow_forward</span>
        </button>

        {/* iOS style home indicator mockup */}
        <div className="mt-10 w-32 h-1.5 bg-slate-800 rounded-full opacity-50"></div>
      </footer>
    </div>
  );
};

export default RegisterSuccess;
