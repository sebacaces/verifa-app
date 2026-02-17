
import React, { useState } from 'react';

interface BankAccount {
  id: string;
  name: string;
  lastFour: string;
  logo: string;
  color: string;
}

interface BankAccountsProps {
  onBack: () => void;
  onAddAccount: () => void;
  onEditAccount: () => void;
  onViewHistory: () => void;
}

const BankAccounts: React.FC<BankAccountsProps> = ({ onBack, onAddAccount, onEditAccount, onViewHistory }) => {
  const [primaryMethod, setPrimaryMethod] = useState('banco_nacional');
  const [accounts, setAccounts] = useState<BankAccount[]>([
    {
      id: 'banco_nacional',
      name: 'Banco Nacional',
      lastFour: '8291',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4EOaisPI9UVaPxuEgad2WlJFdnwzoryuWMGNe_fsms09rg8E4znj55GrFPfU33dlaYPH9sWA3uPANM9dVGeHRL248Bsx_pm7xTDNQy50m0_BiK5Uky12qcfMbPUC4PD5gMAj67u70Fcr2AmVkNxwO2p2o6IXYbDcGsneiycBNsSzULmZfeOm1GgyA0Pi4NQ0QX9_P1dbVMpv_yMV3mrn1zzZYPFDupxunMAi5ZwpIOzQDGxhHU08-LA3xuV8Uhzfh9-wFHOYIiUg',
      color: 'blue'
    },
    {
      id: 'global_fintech',
      name: 'Global Fintech',
      lastFour: '4502',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApoWJVbe-Ptsq6lFenwWIRoh-ahns6QrAZoImQSRThRy1GylLnNxapOL7Ap7ntPGvVB4d98ah7Wn0uB9Ge7louujWKx3xClSzXRGs9DAoHV561D7f8gU2KOuk61hI6nKZt_Lcs95azyERZaFEUaXiZRujheNt0oBZ7dV7OcV579lvCoaS7VqMskpXmVKZHV7jz2wHRaIiyYyO1s-AjTE5_lOf9sPQ4cihZPvU1wk2waeAZWyexhw1zACckLYIg7xg12zuu5iskAGo',
      color: 'indigo'
    }
  ]);

  const handleDelete = (id: string, name: string) => {
    if (confirm(`¿Estás seguro de que deseas eliminar la cuenta ${name}? Esta acción no se puede deshacer.`)) {
      setAccounts(prev => prev.filter(acc => acc.id !== id));
      if (primaryMethod === id) {
        setPrimaryMethod('');
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans transition-all duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-6 shrink-0 sticky top-0 bg-background-light dark:bg-background-dark z-50">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      {/* Header Navigation */}
      <header className="px-4 py-3 flex items-center justify-between border-b border-primary/10 dark:border-primary/20 sticky top-12 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl z-40">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 text-primary hover:bg-primary/5 rounded-full transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined font-black">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Cuentas y pagos</h1>
        <button className="p-2 -mr-2 text-primary hover:bg-primary/5 rounded-full transition-colors">
          <span className="material-symbols-outlined text-2xl">help_outline</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* Add Account CTA */}
        <section className="p-4 mt-4">
          <button 
            onClick={onAddAccount}
            className="w-full bg-primary hover:bg-primary/90 text-white font-black py-4.5 rounded-[20px] shadow-xl shadow-primary/20 flex items-center justify-center gap-2 transition-all active:scale-95 group"
          >
            <span className="material-symbols-outlined text-2xl group-active:rotate-90 transition-transform">add_circle</span>
            Agregar cuenta bancaria
          </button>
        </section>

        {/* Linked Accounts */}
        <section className="px-5 mt-6">
          <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 mb-4 px-1">Cuentas vinculadas</h2>
          <div className="space-y-4">
            {accounts.length > 0 ? (
              accounts.map((acc) => (
                <div 
                  key={acc.id} 
                  className="bg-white dark:bg-slate-800/40 p-4.5 rounded-[24px] border border-primary/5 dark:border-white/5 flex items-center justify-between shadow-sm animate-[slide-up_0.3s_ease-out]"
                >
                  <div className="flex items-center gap-4">
                    <div className={`size-12 rounded-xl bg-${acc.color}-50 dark:bg-${acc.color}-900/20 flex items-center justify-center border border-primary/10 overflow-hidden`}>
                      <img 
                        className="w-8 h-8 rounded-sm object-contain" 
                        alt={acc.name} 
                        src={acc.logo} 
                      />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900 dark:text-white">{acc.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tracking-wider mt-0.5">**** {acc.lastFour}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={onEditAccount}
                      className="p-2.5 text-slate-400 hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                    <button 
                      onClick={() => handleDelete(acc.id, acc.name)}
                      className="p-2.5 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">delete_outline</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-10 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[32px]">
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-700 text-5xl mb-2">account_balance</span>
                <p className="text-slate-400 text-sm font-medium">No tienes cuentas vinculadas</p>
              </div>
            )}
          </div>
        </section>

        {/* Primary Payment Method */}
        {accounts.length > 0 && (
          <section className="px-5 mt-10">
            <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 mb-4 px-1">Método de pago principal</h2>
            <div className="bg-white dark:bg-slate-800/40 rounded-[28px] overflow-hidden border border-primary/5 dark:border-white/5 shadow-sm divide-y dark:divide-white/5">
              {accounts.map((acc) => (
                <label 
                  key={acc.id}
                  onClick={() => setPrimaryMethod(acc.id)}
                  className="flex items-center justify-between p-5 cursor-pointer hover:bg-primary/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <span className={`material-symbols-outlined ${primaryMethod === acc.id ? 'text-primary' : 'text-slate-400'}`}>account_balance</span>
                    <span className={`text-sm font-bold tracking-tight ${primaryMethod === acc.id ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                      {acc.name} (**** {acc.lastFour})
                    </span>
                  </div>
                  <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all ${primaryMethod === acc.id ? 'border-primary' : 'border-slate-300 dark:border-slate-700'}`}>
                    {primaryMethod === acc.id && <div className="size-3 bg-primary rounded-full animate-[scale-in_0.2s_ease-out]"></div>}
                  </div>
                </label>
              ))}
            </div>
          </section>
        )}

        {/* Escrow & History */}
        <section className="px-4 mt-10 space-y-5">
          {/* Escrow Card */}
          <div className="bg-gradient-to-br from-primary to-blue-700 p-6 rounded-[32px] text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 transition-transform group-hover:scale-110 duration-500">
              <span className="material-symbols-outlined text-[80px] font-thin">verified_user</span>
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Custodia de fondos (Escrow)</span>
                <span className="material-symbols-outlined text-sm opacity-60">info</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black tracking-tight">$12,450.00</span>
                <span className="text-sm font-black opacity-70">USD</span>
              </div>
              <div className="mt-6 flex">
                <p className="text-[9px] font-black uppercase tracking-widest opacity-90 bg-white/10 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
                  Protegido por Smart Contracts
                </p>
              </div>
            </div>
          </div>

          {/* Transaction History Link */}
          <button 
            onClick={onViewHistory}
            className="w-full bg-white dark:bg-slate-800/40 p-5 rounded-[28px] border border-primary/5 dark:border-white/5 flex items-center justify-between hover:bg-primary/5 transition-all group shadow-sm active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-active:scale-95 transition-all shadow-inner">
                <span className="material-symbols-outlined text-2xl font-bold">history</span>
              </div>
              <div className="text-left">
                <p className="font-bold text-[15px] text-slate-900 dark:text-white tracking-tight leading-tight">Historial de movimientos</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">Ver todas tus transacciones</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all">chevron_right</span>
          </button>
        </section>
      </main>

      {/* Bottom Navigation Fixed Width Container */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <nav className="w-full max-w-[430px] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-2xl border-t border-primary/10 px-6 pb-9 pt-4 flex justify-between items-center pointer-events-auto">
          <button className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Wallet</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 transition-colors">
            <span className="material-symbols-outlined">groups</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Comunidad</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary relative">
            <span className="material-symbols-outlined fill-icon">person</span>
            <span className="text-[10px] font-black uppercase tracking-widest">Perfil</span>
            <div className="w-1.5 h-1.5 bg-primary rounded-full absolute -top-1 -right-1 animate-pulse"></div>
          </button>
        </nav>
      </div>

      {/* iOS Home Indicator Fixed Width Container */}
      <div className="fixed bottom-1.5 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
      </div>

      <style>{`
        @keyframes scale-in {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes slide-up {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default BankAccounts;
