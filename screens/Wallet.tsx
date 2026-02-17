import React from 'react';

interface WalletProps {
  onReview: () => void;
  onSeeAll: () => void;
  onNotifications: () => void;
  onPayDebt: () => void;
  onDeposit: () => void;
}

const Wallet: React.FC<WalletProps> = ({ onReview, onSeeAll, onNotifications, onPayDebt, onDeposit }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border border-primary/30">
            <img src="https://picsum.photos/seed/alex/100" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-base font-bold leading-none">Wallet</h1>
            <div className="flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-[12px] text-warning fill-icon">star</span>
              <span className="text-[10px] font-bold text-slate-400">4.9 Reputation</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onNotifications}
          className="size-10 flex items-center justify-center rounded-full bg-slate-800/50 text-slate-300 hover:bg-slate-800 transition-colors active:scale-90"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2.5 right-2.5 size-2 bg-danger rounded-full ring-2 ring-slate-800"></span>
        </button>
      </header>

      {/* Balance Summary */}
      <section className="p-4 space-y-4">
        <div className="bg-primary rounded-3xl p-6 text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 size-32 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <p className="text-white/70 text-sm font-medium">Total Net Worth</p>
            <h2 className="text-[40px] font-extrabold tracking-tight mt-1 leading-tight">$15,650.00</h2>
            <div className="mt-6 flex gap-8 border-t border-white/10 pt-5">
              <div className="flex-1">
                <p className="text-[10px] uppercase font-extrabold tracking-widest text-white/60 mb-1">Available</p>
                <p className="text-xl font-bold">$3,200.50</p>
              </div>
              <div className="flex-1">
                <p className="text-[10px] uppercase font-extrabold tracking-widest text-white/60 mb-1">In Escrow</p>
                <p className="text-xl font-bold">$12,449.50</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={onDeposit}
            className="bg-primary text-white font-bold py-5 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95"
          >
            <span className="material-symbols-outlined text-2xl">add_circle</span>
            <span className="text-[11px] font-black uppercase tracking-widest">Deposit</span>
          </button>
          <button 
            onClick={onPayDebt}
            className="bg-card-dark border border-slate-800 text-white font-bold py-5 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-2xl text-primary">send_money</span>
            <span className="text-[11px] font-black uppercase tracking-widest">Pay Debt</span>
          </button>
        </div>
      </section>

      {/* Alerts */}
      <section className="px-4 py-2">
        <div className="bg-warning/10 border border-warning/20 rounded-2xl p-5 flex items-center gap-4">
          <div className="size-12 rounded-full bg-warning/20 flex items-center justify-center text-warning">
            <span className="material-symbols-outlined text-2xl">signature</span>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-warning">Pending Release</h3>
            <p className="text-xs text-warning/70 mt-0.5 font-medium">Contract #442 requires signature</p>
          </div>
          <button 
            onClick={onReview}
            className="bg-warning text-white text-[10px] font-extrabold uppercase px-4 py-2 rounded-xl shadow-lg shadow-warning/20"
          >
            Review
          </button>
        </div>
      </section>

      {/* Tabs Control */}
      <div className="px-4 py-4">
        <div className="flex h-12 bg-slate-900/50 rounded-2xl p-1 border border-slate-800">
          <button className="flex-1 bg-card-dark text-white font-bold text-sm rounded-xl shadow-sm">Active Escrow</button>
          <button className="flex-1 text-slate-500 font-bold text-sm">All Activity</button>
        </div>
      </div>

      {/* Escrow List */}
      <section className="px-4 space-y-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Ongoing Contracts</h3>
        
        <div className="bg-card-dark rounded-2xl p-5 border border-slate-800 shadow-sm space-y-5">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-[32px]">handshake</span>
              </div>
              <div>
                <h4 className="font-bold text-base">P2P Loan #892</h4>
                <p className="text-xs text-slate-500 font-medium">With @CryptoSatoshi</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-base">$4,200.00</p>
              <span className="inline-block px-2 py-0.5 rounded-full bg-success/10 text-success text-[9px] font-extrabold uppercase tracking-widest mt-1">Active</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
              <span className="text-slate-500">Progress (4/12 Months)</span>
              <span className="text-primary">33% Completed</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full w-[33%]"></div>
            </div>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-800/50">
            <div className="flex -space-x-2">
              <div className="size-7 rounded-full border-2 border-background-dark bg-slate-700 overflow-hidden">
                <img src="https://picsum.photos/seed/satoshi/50" alt="S" className="w-full h-full object-cover" />
              </div>
              <div className="size-7 rounded-full border-2 border-background-dark bg-primary flex items-center justify-center text-[7px] font-black text-white">YOU</div>
            </div>
            <button className="text-primary text-xs font-bold flex items-center gap-1">
              View Contract <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="bg-card-dark rounded-2xl p-5 border border-slate-800 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
              <span className="material-symbols-outlined text-[32px]">shopping_bag</span>
            </div>
            <div>
              <h4 className="font-bold text-base">Escrow Purchase</h4>
              <p className="text-xs text-slate-500 font-medium">Domain Transfer: cloud.xyz</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-base">$8,249.50</p>
            <span className="inline-block px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[9px] font-extrabold uppercase tracking-widest mt-1">Locked</span>
          </div>
        </div>
      </section>

      {/* Transaction List */}
      <section className="mt-10 px-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 mb-4">Recent Transactions</h3>
        <div className="bg-card-dark rounded-2xl border border-slate-800 divide-y divide-slate-800/50 overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <div className="size-11 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                <span className="material-symbols-outlined">arrow_downward</span>
              </div>
              <div>
                <p className="text-sm font-bold">Deposit from Bank</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">Oct 12 • 09:41 AM</p>
              </div>
            </div>
            <p className="font-bold text-success text-base">+$1,500.00</p>
          </div>
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <div className="size-11 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">history_edu</span>
              </div>
              <div>
                <p className="text-sm font-bold">Escrow Payout</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">Oct 11 • 03:22 PM</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-base">-$450.00</p>
              <p className="text-[8px] font-black text-primary tracking-widest uppercase mt-0.5">Reputation +10</p>
            </div>
          </div>
        </div>
        <button 
          onClick={onSeeAll}
          className="w-full mt-4 py-4 text-slate-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors active:scale-95"
        >
          View All Activity
        </button>
      </section>
    </div>
  );
};

export default Wallet;