
import React from 'react';

interface LoanDetailsProps {
  id: string;
  onBack: () => void;
}

const LoanDetails: React.FC<LoanDetailsProps> = ({ id, onBack }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between">
        <button onClick={onBack} className="size-10 flex items-center justify-center text-slate-300">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-extrabold text-primary uppercase tracking-[0.2em] mb-0.5">Loan #{id}</span>
          <h1 className="text-base font-bold tracking-tight text-white">Business Expansion</h1>
        </div>
        <button className="size-10 flex items-center justify-end text-slate-300">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Status Section */}
        <section className="p-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-1.5 mb-6 border border-success/20">
            <span className="size-2 rounded-full bg-success animate-pulse"></span>
            <p className="text-success text-[10px] font-black uppercase tracking-widest">Active Status</p>
          </div>
          <h2 className="text-[44px] font-black tracking-tight text-white leading-none">$1,250.00</h2>
          <p className="text-slate-500 text-sm font-medium mt-2">Remaining Balance</p>
        </section>

        {/* Payment Due Widget */}
        <section className="px-5">
          <div className="bg-card-dark rounded-3xl p-6 border border-slate-800 flex items-center justify-between shadow-xl">
            <div className="flex flex-col">
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5">Next Payment Due</span>
              <span className="text-2xl font-bold text-white">$312.50</span>
              <div className="flex items-center gap-1.5 mt-3 text-primary font-bold text-sm">
                <span className="material-symbols-outlined text-[18px]">schedule</span>
                <span>4 Days : 12 Hours</span>
              </div>
            </div>
            <div className="relative flex items-center justify-center size-20">
              <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                <circle className="stroke-slate-800" cx="18" cy="18" fill="none" r="16" strokeWidth="3"></circle>
                <circle className="stroke-primary" cx="18" cy="18" fill="none" r="16" strokeDasharray="100" strokeDashoffset="30" strokeLinecap="round" strokeWidth="3"></circle>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xs font-black text-white leading-none">70%</span>
                <span className="text-[7px] font-bold text-slate-500 uppercase mt-0.5">Paid</span>
              </div>
            </div>
          </div>
        </section>

        {/* Key Terms Grid */}
        <section className="px-5 py-6 grid grid-cols-2 gap-4">
          <div className="bg-card-dark/50 p-5 rounded-2xl border border-slate-800/50">
            <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5">Interest Rate</p>
            <p className="text-white text-xl font-bold">4.5% APR</p>
          </div>
          <div className="bg-card-dark/50 p-5 rounded-2xl border border-slate-800/50">
            <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5">Total Paid</p>
            <p className="text-white text-xl font-bold">$2,500.00</p>
          </div>
          <div className="bg-card-dark/50 p-5 rounded-2xl border border-slate-800/50">
            <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5">Escrow Status</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="size-2 rounded-full bg-primary"></span>
              <p className="text-primary font-extrabold text-sm uppercase">Secured</p>
            </div>
          </div>
          <div className="bg-card-dark/50 p-5 rounded-2xl border border-slate-800/50">
            <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5">Reputation</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="material-symbols-outlined text-warning text-[18px] fill-icon">star</span>
              <p className="text-white text-lg font-bold">4.9 / 5</p>
            </div>
          </div>
        </section>

        {/* Digital Contract Section */}
        <section className="px-5">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-lg font-extrabold tracking-tight">Digital Contract</h3>
            <button className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
              View Full PDF
              <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
            </button>
          </div>
          <div className="bg-card-dark rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
            <div className="p-6">
              <div className="flex items-start gap-4 mb-8">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[32px] fill-icon">description</span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-base">Smart Contract #P2P-88</h4>
                  <p className="text-slate-500 text-[11px] font-medium mt-0.5">Digitally signed via Ethereum Network</p>
                </div>
                <div className="ml-auto">
                  <span className="material-symbols-outlined text-success fill-icon">verified</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
                  <div>
                    <p className="text-white text-sm font-bold">Late Fee Policy</p>
                    <p className="text-slate-500 text-[11px] mt-1 font-medium leading-relaxed">A 5% penalty applies to payments 3+ days late. This is automatically enforced.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">lock</span>
                  <div>
                    <p className="text-white text-sm font-bold">Collateral</p>
                    <p className="text-slate-500 text-[11px] mt-1 font-medium leading-relaxed">Funds are locked in decentralized escrow until 100% repayment is confirmed.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-black/30 p-5 rounded-2xl border border-white/5">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Legal Disclaimer & Fine Print</p>
                <p className="text-[11px] text-slate-400 leading-relaxed font-medium italic">
                  This digital agreement constitutes a legally binding contract. By initiating this transaction, both parties agree to automated dispute resolution. Default impacts global credit availability.
                </p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-800 text-center">
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Immutable Blockchain Record</p>
              </div>
            </div>
          </div>
        </section>

        <section className="p-10 text-center">
           <p className="text-[11px] text-slate-500 leading-relaxed max-w-[280px] mx-auto font-medium">
             By marking as paid, you confirm that you have fulfilled your obligations for the current cycle. False claims may lead to account suspension.
           </p>
        </section>
      </div>

      {/* Footer Toolbar */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto p-4 pb-8 bg-background-dark/90 backdrop-blur-xl border-t border-slate-800 flex flex-col gap-3 z-50">
        <button className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-extrabold rounded-2xl shadow-xl shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">payments</span>
          Mark as Paid
        </button>
        <button className="w-full h-12 bg-transparent text-slate-400 font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all hover:bg-slate-800/50">
          <span className="material-symbols-outlined text-[20px]">edit_document</span>
          Propose Renegotiation
        </button>
      </footer>
    </div>
  );
};

export default LoanDetails;
