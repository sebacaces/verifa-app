import React from 'react';

interface DashboardProps {
  onNewLoan: () => void;
  onViewLoan: (id: string) => void;
  onNotifications: () => void;
  onSignBorrower: () => void;
  onVerifyPayment: () => void;
  onPayCorrection?: () => void;
  onSeeAllActions: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  onNewLoan, 
  onViewLoan, 
  onNotifications, 
  onSignBorrower, 
  onVerifyPayment, 
  onPayCorrection,
  onSeeAllActions
}) => {
  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <header className="flex items-center p-4 justify-between sticky top-0 bg-background-dark/80 backdrop-blur-md z-30">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full border-2 border-primary/20 overflow-hidden">
            <img 
              src="https://picsum.photos/seed/alex/200" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Welcome back,</p>
            <h1 className="text-base font-bold leading-tight">Alex Rivera</h1>
          </div>
        </div>
        <button 
          onClick={onNotifications}
          className="relative size-10 flex items-center justify-center rounded-full bg-slate-800 text-slate-200 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined">notifications</span>
          {/* Notification Dot */}
          <span className="absolute top-2.5 right-2.5 size-2 bg-danger rounded-full ring-2 ring-slate-800"></span>
        </button>
      </header>

      {/* Summary Cards */}
      <section className="flex gap-4 p-4 overflow-x-auto no-scrollbar">
        <div className="flex min-w-[260px] flex-col gap-4 rounded-2xl p-5 bg-primary text-white shadow-xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10">
            <span className="material-symbols-outlined text-[100px]">trending_up</span>
          </div>
          <div className="z-10">
            <p className="text-white/80 text-sm font-medium">Total Assets</p>
            <p className="text-3xl font-bold mt-1">$4,250.00</p>
          </div>
          <div className="z-10">
            <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest mb-1">
              <span>Lending Progress</span>
              <span>78%</span>
            </div>
            <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
              <div className="bg-white h-full rounded-full w-[78%]"></div>
            </div>
            <p className="text-white/80 text-[11px] mt-2">12 active contracts earning 8.5% avg.</p>
          </div>
        </div>

        <div className="flex min-w-[220px] flex-col gap-4 rounded-2xl p-5 bg-card-dark border border-slate-800 relative overflow-hidden">
          <div className="z-10">
            <p className="text-slate-400 text-sm font-medium">Active Borrowing</p>
            <p className="text-3xl font-bold mt-1 text-white">$1,100.00</p>
          </div>
          <div className="z-10 flex items-center gap-1.5 text-warning font-bold text-xs">
            <span className="material-symbols-outlined text-sm">schedule</span>
            <span>Due in 12 days</span>
          </div>
        </div>
      </section>

      {/* New Loan Button */}
      <div className="px-4 py-2">
        <button 
          onClick={onNewLoan}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Create New Loan Request
        </button>
      </div>

      {/* Pending Actions */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-lg font-bold tracking-tight">Pending Actions</h2>
          <button 
            onClick={onSeeAllActions}
            className="text-primary text-xs font-black uppercase tracking-widest hover:opacity-70 active:scale-95 transition-all"
          >
            Ver todas
          </button>
        </div>
        <div className="space-y-3">
          {/* DEBTOR CORRECTION PAYMENT ACTION */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/40 shadow-lg shadow-indigo-500/5 border-l-4 border-indigo-500 group animate-pulse">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-500">
              <span className="material-symbols-outlined fill-icon">priority_high</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">Saldar Restante: $800.00</p>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">@Alex_Finance solicita el saldo faltante</p>
            </div>
            <button 
              onClick={onPayCorrection}
              className="bg-indigo-500 text-white text-[10px] font-black uppercase py-2.5 px-4 rounded-lg active:scale-95 transition-all shadow-md shadow-indigo-500/30"
            >
              Saldar
            </button>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 shadow-lg shadow-amber-500/5 border-l-4 border-amber-500">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-500">
              <span className="material-symbols-outlined fill-icon">payments</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">Validar Pago: @carlos_dev</p>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">El deudor notificó pago directo de $1,250.00</p>
            </div>
            <button 
              onClick={onVerifyPayment}
              className="bg-amber-500 text-white text-[10px] font-black uppercase py-2.5 px-4 rounded-lg active:scale-95 transition-all shadow-md shadow-amber-500/30"
            >
              Validar
            </button>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/40 border border-primary/50 shadow-lg shadow-primary/5 border-l-4 border-primary group hover:bg-slate-800 transition-colors">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <span className="material-symbols-outlined fill-icon">history_edu</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">Recibir Préstamo: Sarah K.</p>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">Firma requerida para liberar $850.00</p>
            </div>
            <button 
              onClick={onSignBorrower}
              className="bg-primary text-white text-[10px] font-black uppercase py-2.5 px-4 rounded-lg active:scale-95 transition-all shadow-md shadow-primary/30"
            >
              Firmar
            </button>
          </div>
        </div>
      </section>

      {/* Reputation Score */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-lg font-bold tracking-tight">Reputation Score</h2>
          <button className="text-primary text-xs font-bold uppercase tracking-widest">Details</button>
        </div>
        <div className="bg-card-dark rounded-2xl p-5 border border-slate-800 shadow-sm">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Trust Level</p>
              <p className="text-success text-xl font-bold">Excellent</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold">850</span>
              <span className="text-slate-500 text-sm font-medium"> /1000</span>
            </div>
          </div>
          <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full w-[85%]"></div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="mt-8 px-4">
        <h2 className="text-lg font-bold tracking-tight mb-4 px-1">Recent Activity</h2>
        <div className="bg-card-dark rounded-2xl border border-slate-800 divide-y divide-slate-800/50 overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-full bg-success/10 flex items-center justify-center text-success">
                <span className="material-symbols-outlined text-[20px]">call_received</span>
              </div>
              <div>
                <p className="text-sm font-bold">Repayment from Marco</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">May 14 • Loan #229</p>
              </div>
            </div>
            <p className="text-sm font-bold text-success">+$125.00</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;