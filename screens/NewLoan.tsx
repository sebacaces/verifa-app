
import React, { useState, useEffect } from 'react';
import { LoanData } from '../types';

interface Recipient {
  id: string;
  name: string;
  handle: string;
  reputation: number;
  avatar: string;
}

const mockRecipients: Recipient[] = [
  { id: '1', name: 'Sarah Konnor', handle: '@skonnor', reputation: 980, avatar: 'https://picsum.photos/seed/sarah/100' },
  { id: '2', name: 'Marco Rossi', handle: '@mrossi', reputation: 850, avatar: 'https://picsum.photos/seed/marco/100' },
  { id: '3', name: 'Elena Gilbert', handle: '@egilbert', reputation: 920, avatar: 'https://picsum.photos/seed/elena/100' },
  { id: '4', name: 'David Chen', handle: '@dchen', reputation: 740, avatar: 'https://picsum.photos/seed/david/100' },
  { id: '5', name: 'Lucas Silva', handle: '@lsilva', reputation: 910, avatar: 'https://picsum.photos/seed/lucas/100' },
];

const currencies = [
  'USD - Dólar Estadounidense', 
  'CLP - Peso Chileno', 
  'ARS - Peso Argentino', 
  'MXN - Peso Mexicano', 
  'EUR - Euro', 
  'BRL - Real Brasileño', 
  'PEN - Sol Peruano', 
  'COP - Peso Colombiano', 
  'USDT - Tether', 
  'ETH - Ethereum', 
  'BTC - Bitcoin',
  'GBP - Libra Esterlina',
  'JPY - Yen Japonés'
];

interface NewLoanProps {
  onBack: () => void;
  onReview: (data: LoanData) => void;
}

const NewLoan: React.FC<NewLoanProps> = ({ onBack, onReview }) => {
  const [method, setMethod] = useState<'escrow' | 'direct'>('escrow');
  const [recipientSearch, setRecipientSearch] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState<Recipient | null>(null);
  const [amount, setAmount] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState('USD - Dólar Estadounidense');
  const [interestType, setInterestType] = useState<'none' | 'fixed'>('none');
  const [interestRate, setInterestRate] = useState(5);
  const [exposureLevel, setExposureLevel] = useState(0); 
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [durationText, setDurationText] = useState('');

  // Finacial Logic based on user request:
  // 1. Borrower receives "amount" (Net Principal)
  // 2. Fee is 1% of that "amount"
  // 3. Lender sends "amount + fee" (Total Disbursement)
  // 4. Borrower repays "amount + fee" + interests
  const netPrincipal = parseFloat(amount) || 0;
  const platformFee = netPrincipal * 0.01;
  const lenderDisbursement = netPrincipal + platformFee;
  const interestAmount = interestType === 'fixed' ? (netPrincipal * (interestRate / 100)) : 0;
  const totalRepayment = lenderDisbursement + interestAmount;

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (end < start) {
        setDurationText('Fecha inválida');
        return;
      }
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays >= 365) {
        const years = (diffDays / 365).toFixed(1);
        setDurationText(`${years} ${parseFloat(years) === 1 ? 'Año' : 'Años'}`);
      } else if (diffDays >= 30) {
        const months = (diffDays / 30).toFixed(1);
        setDurationText(`${months} ${parseFloat(months) === 1 ? 'Mes' : 'Meses'}`);
      } else {
        setDurationText(`${diffDays} ${diffDays === 1 ? 'Día' : 'Días'}`);
      }
    } else {
      setDurationText('');
    }
  }, [startDate, endDate]);

  const filteredRecipients = mockRecipients.filter(r => 
    r.name.toLowerCase().includes(recipientSearch.toLowerCase()) || 
    r.handle.toLowerCase().includes(recipientSearch.toLowerCase())
  );

  const isFormValid = selectedRecipient !== null && 
                      netPrincipal > 0 && 
                      endDate !== '' && 
                      new Date(endDate) >= new Date(startDate);

  const handleReview = () => {
    if (!isFormValid) return;
    onReview({
      recipient: { name: selectedRecipient!.name, handle: selectedRecipient!.handle },
      amount: netPrincipal, // We pass the base net principal
      currency: selectedCurrency.split(' - ')[0],
      interestRate: interestType === 'fixed' ? interestRate : 0,
      startDate,
      endDate,
      exposureLevel,
      method
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-80 font-sans">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800 flex items-center p-4 justify-between h-16">
        <button onClick={onBack} className="text-primary text-base font-bold">Cancelar</button>
        <h1 className="text-lg font-bold tracking-tight text-white">Configurar Acuerdo</h1>
        <div className="w-12 flex justify-end"><span className="material-symbols-outlined text-primary">help</span></div>
      </header>

      <div className="px-5 pt-6 space-y-8">
        {/* Recipient */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="material-symbols-outlined text-primary text-xl">person_search</span>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">¿Para quién son los fondos?</h2>
          </div>
          {selectedRecipient ? (
            <div className="bg-card-dark rounded-2xl p-4 border border-primary flex items-center justify-between shadow-lg shadow-primary/5">
              <div className="flex items-center gap-3">
                <img src={selectedRecipient.avatar} className="size-10 rounded-full border border-slate-700" alt="avatar" />
                <div>
                  <p className="font-bold text-white text-sm">{selectedRecipient.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{selectedRecipient.handle}</p>
                </div>
              </div>
              <button onClick={() => setSelectedRecipient(null)} className="text-slate-500 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg">close</span></button>
            </div>
          ) : (
            <div className="relative">
              <input type="text" value={recipientSearch} onChange={(e) => setRecipientSearch(e.target.value)} placeholder="Busca por nombre o @usuario" className="w-full bg-card-dark border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary/50 outline-none" />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">search</span>
              {recipientSearch && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card-dark border border-slate-800 rounded-2xl shadow-2xl z-40 max-h-52 overflow-y-auto no-scrollbar">
                  {filteredRecipients.map(r => (
                    <button key={r.id} onClick={() => { setSelectedRecipient(r); setRecipientSearch(''); }} className="w-full flex items-center justify-between p-4 hover:bg-slate-800 border-b border-slate-800 last:border-0">
                      <div className="flex items-center gap-3">
                        <img src={r.avatar} className="size-8 rounded-full" alt="avatar" />
                        <div className="text-left">
                          <p className="text-sm font-bold text-white">{r.name}</p>
                          <p className="text-[10px] text-slate-500">{r.handle}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Amount Input */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <span className="material-symbols-outlined text-primary text-xl">payments</span>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Monto del Préstamo</h2>
          </div>
          <div className="bg-card-dark rounded-2xl p-5 border border-slate-800 shadow-sm space-y-6">
            <div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2 px-1">Monto Líquido a Recibir (Deudor)</span>
              <div className="relative flex items-center group">
                <span className="absolute left-4 text-3xl font-black text-slate-700 group-focus-within:text-primary transition-colors">$</span>
                <input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                  placeholder="0.00" 
                  className="w-full bg-background-dark border border-slate-800 rounded-xl py-5 pl-12 pr-4 text-3xl font-black focus:ring-2 focus:ring-primary/50 text-white outline-none" 
                />
              </div>
            </div>
            <div className="relative">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2 px-1">Divisa</span>
              <button onClick={() => setIsCurrencyOpen(!isCurrencyOpen)} className="w-full bg-background-dark border border-slate-800 rounded-xl py-4 px-4 flex items-center justify-between text-white font-bold">
                <span className="text-sm">{selectedCurrency.split(' - ')[0]}</span>
                <span className="material-symbols-outlined">expand_more</span>
              </button>
              {isCurrencyOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card-dark border border-slate-800 rounded-xl shadow-2xl z-50 max-h-48 overflow-y-auto no-scrollbar py-2">
                  {currencies.map(curr => (
                    <button key={curr} onClick={() => { setSelectedCurrency(curr); setIsCurrencyOpen(false); }} className="w-full px-5 py-3 text-left text-sm font-bold text-slate-400 hover:bg-slate-800">
                      {curr}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Interest Selection */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="material-symbols-outlined text-primary text-xl">trending_up</span>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Tasa de Interés</h2>
          </div>
          <div className="flex gap-2 bg-slate-900/50 p-1 rounded-xl border border-slate-800">
            <button onClick={() => setInterestType('none')} className={`flex-1 py-3 px-4 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${interestType === 'none' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-white'}`}>Sin interés</button>
            <button onClick={() => setInterestType('fixed')} className={`flex-1 py-3 px-4 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${interestType === 'fixed' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-500 hover:text-white'}`}>Con interés</button>
          </div>
          {interestType === 'fixed' && (
            <div className="bg-card-dark rounded-xl p-5 border border-slate-800 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Interés Mensual</span>
                <span className="text-xl font-black text-primary">{interestRate}%</span>
              </div>
              <input type="range" min="1" max="100" value={interestRate} onChange={(e) => setInterestRate(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-800 rounded-full appearance-none accent-primary cursor-pointer" />
            </div>
          )}
        </section>

        {/* Duration Selection */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">calendar_today</span>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Plazos del Trato</h2>
            </div>
            {durationText && <span className="bg-primary/20 text-primary text-[10px] font-black px-2 py-1 rounded-md uppercase">{durationText}</span>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">Inicio</span>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="bg-card-dark border border-slate-800 rounded-xl p-4 text-xs font-bold text-white focus:ring-primary outline-none" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">Término</span>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="bg-card-dark border border-slate-800 rounded-xl p-4 text-xs font-bold text-white focus:ring-primary outline-none" />
            </div>
          </div>
        </section>

        {/* Fee & Repayment Breakdown (CRITICAL SECTION) */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <span className="material-symbols-outlined text-primary text-xl">account_balance</span>
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Resumen Financiero</h2>
          </div>
          <div className="bg-card-dark rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            {/* Table-like breakdown */}
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400 font-medium">Monto Neto para Deudor</span>
                <span className="text-white font-black">{new Intl.NumberFormat('es-CL').format(netPrincipal)} {selectedCurrency.split(' - ')[0]}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="font-medium">Tarifa Plataforma (1%)</span>
                  <span className="material-symbols-outlined text-[14px]">info</span>
                </div>
                <span className="text-primary font-bold">+{new Intl.NumberFormat('es-CL').format(platformFee)} {selectedCurrency.split(' - ')[0]}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-slate-800">
                <span className="text-slate-200 font-bold text-xs uppercase tracking-tighter">Desembolso del Prestamista</span>
                <span className="text-white text-lg font-black">{new Intl.NumberFormat('es-CL').format(lenderDisbursement)} {selectedCurrency.split(' - ')[0]}</span>
              </div>
            </div>

            {/* Repayment highlight */}
            <div className="bg-primary/10 border-t border-primary/20 p-5">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Total a Reembolsar</p>
                  <p className="text-2xl font-black text-white">{new Intl.NumberFormat('es-CL').format(totalRepayment)} <span className="text-sm text-slate-400 font-bold">{selectedCurrency.split(' - ')[0]}</span></p>
                </div>
                <div className="text-right">
                   <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Incluye comisión e intereses</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed italic border-t border-primary/10 pt-3 mt-3">
                * El deudor recibe {new Intl.NumberFormat('es-CL').format(netPrincipal)}, pero debe devolver el capital íntegro desembolsado por el prestamista ({new Intl.NumberFormat('es-CL').format(lenderDisbursement)}) más los intereses pactados.
              </p>
            </div>
          </div>
        </section>

        <div className="h-32"></div>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto p-6 pb-10 bg-background-dark/95 backdrop-blur-md border-t border-slate-800 z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <button 
          onClick={handleReview}
          disabled={!isFormValid}
          className={`w-full bg-primary text-white font-black py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 text-lg transition-all ${isFormValid ? 'hover:bg-primary/90 active:scale-95 shadow-primary/40' : 'opacity-30 cursor-not-allowed grayscale'}`}
        >
          Revisar Acuerdo Contractual
          <span className="material-symbols-outlined font-bold">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
};

export default NewLoan;
