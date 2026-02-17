
import React, { useState, useEffect } from 'react';

interface VerifyCodeProps {
  onBack: () => void;
  onVerify: () => void;
}

const VerifyCode: React.FC<VerifyCodeProps> = ({ onBack, onVerify }) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(119); // 01:59 = 119 seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')} : ${secs.toString().padStart(2, '0')}`;
  };

  const handleChange = (index: number, value: string) => {
    // Only allow numbers
    if (value !== '' && !/^\d+$/.test(value)) return;
    
    if (value.length > 1) value = value[value.length - 1];
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value !== '' && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && code[index] === '' && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const isComplete = code.every(digit => digit !== '');

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-8 shrink-0">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col px-6">
        {/* Header / Back Navigation */}
        <header className="py-4 flex items-center relative">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 text-slate-600 dark:text-slate-400 hover:bg-primary/10 rounded-full transition-colors flex items-center justify-center z-10"
          >
            <span className="material-symbols-outlined font-bold">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold flex-1 text-center absolute inset-x-0 text-slate-900 dark:text-white">Seguridad</h1>
        </header>

        {/* Content Area */}
        <main className="mt-12 flex-1 flex flex-col">
          <div className="mb-10 text-center">
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-primary/5">
              <span className="material-symbols-outlined text-primary text-4xl">vibration</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter mb-3">Verificar Código</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-[280px] mx-auto font-medium">
              Hemos enviado un código de 6 dígitos a su número <span className="text-slate-900 dark:text-white font-bold tracking-tight">+54 •••• •••89</span>
            </p>
          </div>

          {/* OTP Input Group */}
          <div className="flex justify-between gap-2.5 mb-10 max-w-[360px] mx-auto w-full">
            {code.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                inputMode="numeric"
                value={digit}
                maxLength={1}
                placeholder="•"
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-12 h-16 bg-slate-100 dark:bg-slate-800/50 border-2 border-transparent dark:focus:border-primary focus:border-primary text-center text-2xl font-black rounded-2xl outline-none transition-all dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 shadow-sm"
              />
            ))}
          </div>

          {/* Timer and Resend */}
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-bold">
              <span className="material-symbols-outlined text-lg">schedule</span>
              <span>El código expira en <span className="font-mono text-primary font-black ml-1">{formatTime(timer)}</span></span>
            </div>
            
            <button 
              className={`text-sm font-bold transition-all ${timer === 0 ? 'text-primary' : 'text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-60'}`}
              disabled={timer > 0}
            >
              ¿No recibiste el código? <span className="underline underline-offset-4 decoration-2">Reenviar código</span>
            </button>
          </div>

          <div className="mt-auto mb-10">
            <button 
              onClick={onVerify}
              disabled={!isComplete}
              className={`w-full py-5 rounded-[22px] font-black text-lg transition-all flex items-center justify-center gap-3 shadow-2xl ${
                isComplete 
                  ? 'bg-primary text-white shadow-primary/30 active:scale-[0.98]' 
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-transparent'
              }`}
            >
              Verificar código
              <span className="material-symbols-outlined font-black">verified</span>
            </button>
          </div>
        </main>
      </div>

      {/* iOS Home Indicator */}
      <div className="w-full flex justify-center pb-2 shrink-0">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>
    </div>
  );
};

export default VerifyCode;
