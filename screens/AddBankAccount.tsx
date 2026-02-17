
import React, { useState } from 'react';

interface AddBankAccountProps {
  onBack: () => void;
  onSave: () => void;
}

const AddBankAccount: React.FC<AddBankAccountProps> = ({ onBack, onSave }) => {
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isCvvFocused, setIsCvvFocused] = useState(false);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.replace(/\s/g, '').length <= 16) {
      setCardNumber(formatted);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      setExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setExpiry(value);
    }
  };

  const isFormValid = 
    cardHolder.length > 3 && 
    cardNumber.replace(/\s/g, '').length === 16 && 
    expiry.length === 5 && 
    cvv.length >= 3;

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-b border-primary/10 px-4 pt-12 pb-6 flex items-center shrink-0">
        <button 
          onClick={onBack}
          className="size-12 flex items-center justify-center text-primary bg-primary/5 rounded-2xl active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined font-black">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-xl font-black text-slate-900 dark:text-white tracking-tight pr-12">Vincular Tarjeta</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pt-6 pb-44">
        {/* Visual Card Preview */}
        <div className="perspective-1000 mb-10">
          <div className={`relative w-full h-52 rounded-[28px] transition-all duration-700 preserve-3d shadow-2xl ${isCvvFocused ? 'rotate-y-180' : ''}`}>
            
            {/* Front of Card */}
            <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-primary via-blue-600 to-indigo-900 p-7 rounded-[28px] flex flex-col justify-between text-white overflow-hidden shadow-primary/20">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <span className="material-symbols-outlined text-6xl font-thin">contactless</span>
              </div>
              <div className="flex justify-between items-start relative z-10">
                <div className="size-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10">
                  <div className="w-8 h-6 bg-amber-400/80 rounded-md shadow-inner"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Verifa Secure Card</p>
              </div>
              
              <div className="space-y-1 relative z-10">
                <p className="text-xl font-bold tracking-[0.25em] drop-shadow-md min-h-[1.75rem]">
                  {cardNumber || '•••• •••• •••• ••••'}
                </p>
              </div>

              <div className="flex justify-between items-end relative z-10">
                <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-widest opacity-60 mb-1">Titular</span>
                  <p className="text-xs font-bold uppercase tracking-wider truncate max-w-[180px]">
                    {cardHolder || 'NOMBRE APELLIDO'}
                  </p>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[8px] font-black uppercase tracking-widest opacity-60 mb-1">Vence</span>
                  <p className="text-xs font-bold tracking-widest">{expiry || 'MM/YY'}</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-10 -left-10 size-40 bg-white/5 rounded-full blur-2xl"></div>
            </div>

            {/* Back of Card */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-800 p-0 rounded-[28px] flex flex-col justify-center shadow-2xl border border-white/5">
              <div className="h-12 w-full bg-slate-900 mt-6 mb-4"></div>
              <div className="px-8 flex justify-end">
                <div className="w-16 h-8 bg-white flex items-center justify-center rounded text-slate-900 font-bold italic tracking-widest">
                  {cvv || '•••'}
                </div>
              </div>
              <div className="mt-8 px-8">
                <p className="text-[7px] text-slate-500 uppercase leading-relaxed text-justify font-bold">
                  Esta tarjeta es para uso exclusivo dentro del ecosistema de seguridad de Verifa P2P. Al vincularla, autorizas el protocolo de verificación mediante micro-transacción retornable.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-8">
          {/* Nombre Titular */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-1">Nombre en la Tarjeta</label>
            <input 
              type="text"
              placeholder="Como aparece en el plástico"
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              onFocus={() => setIsCvvFocused(false)}
              className="w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-[22px] p-5 text-base font-bold text-slate-900 dark:text-white focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-lg placeholder:text-slate-300 dark:placeholder:text-slate-700 uppercase"
            />
          </div>

          {/* Número Tarjeta */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-1">Número de Tarjeta</label>
            <div className="relative">
              <input 
                type="text"
                inputMode="numeric"
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={handleCardNumberChange}
                onFocus={() => setIsCvvFocused(false)}
                className="w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-[22px] p-5 text-lg font-black text-slate-900 dark:text-white focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-lg placeholder:text-slate-300 dark:placeholder:text-slate-700 tracking-widest"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">credit_card</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Fecha Vencimiento */}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-1">Vencimiento</label>
              <input 
                type="text"
                inputMode="numeric"
                placeholder="MM/YY"
                value={expiry}
                onChange={handleExpiryChange}
                onFocus={() => setIsCvvFocused(false)}
                className="w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-[22px] p-5 text-base font-bold text-slate-900 dark:text-white focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-lg placeholder:text-slate-300 dark:placeholder:text-slate-700 text-center"
              />
            </div>
            {/* CVV */}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-1">Código (CVV)</label>
              <input 
                type="password"
                inputMode="numeric"
                maxLength={4}
                placeholder="•••"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                onFocus={() => setIsCvvFocused(true)}
                onBlur={() => setIsCvvFocused(false)}
                className="w-full bg-white dark:bg-card-dark border border-slate-200 dark:border-white/5 rounded-[22px] p-5 text-base font-bold text-slate-900 dark:text-white focus:ring-4 focus:ring-primary/10 transition-all outline-none shadow-lg placeholder:text-slate-300 dark:placeholder:text-slate-700 text-center"
              />
            </div>
          </div>

          {/* Security Banner Card Version */}
          <div className="bg-primary/5 rounded-[28px] p-6 border border-primary/10 flex gap-4">
            <span className="material-symbols-outlined text-primary text-2xl shrink-0">verified_user</span>
            <div>
              <p className="text-[11px] font-black text-primary uppercase tracking-widest mb-1">Protocolo PCI-DSS</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium leading-relaxed italic">
                Los datos de tu tarjeta nunca se almacenan en texto plano. Se procesan bajo cifrado de grado militar para proteger tus transacciones P2P.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Footer Fixed Width Container */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <footer className="w-full max-w-[430px] p-6 pb-12 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-slate-200 dark:border-white/5 pointer-events-auto shadow-2xl">
          <button 
            onClick={onSave}
            disabled={!isFormValid}
            className={`w-full py-5 rounded-[24px] font-black text-lg transition-all flex items-center justify-center gap-3 shadow-2xl ${
              isFormValid 
                ? 'bg-primary text-white shadow-primary/30 active:scale-95' 
                : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50'
            }`}
          >
            {isFormValid ? 'Validar y Vincular' : 'Datos Incompletos'}
            {isFormValid && <span className="material-symbols-outlined font-black">check_circle</span>}
          </button>
        </footer>
      </div>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-2 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full"></div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .rotate-y-0 {
          transform: rotateY(0deg);
        }
      `}</style>
    </div>
  );
};

export default AddBankAccount;
