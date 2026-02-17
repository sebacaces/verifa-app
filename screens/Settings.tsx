import React from 'react';

interface SettingsProps {
  onBack: () => void;
  onLogout: () => void;
  onProfileClick: () => void;
  onAccountClick: () => void;
  onSecurityClick: () => void;
  onPrivacyClick: () => void;
  onBankAccountsClick: () => void;
  onLoansClick: () => void;
  onFeesClick: () => void;
  onNotificationSettingsClick: () => void;
  onAdvancedSettingsClick: () => void;
  onSupportClick: () => void;
  onPoliciesClick: () => void;
  onAppInfoClick: () => void;
}

const Settings: React.FC<SettingsProps> = ({ 
  onBack, 
  onLogout, 
  onProfileClick, 
  onAccountClick, 
  onSecurityClick, 
  onPrivacyClick,
  onBankAccountsClick,
  onLoansClick,
  onFeesClick,
  onNotificationSettingsClick,
  onAdvancedSettingsClick,
  onSupportClick,
  onPoliciesClick,
  onAppInfoClick
}) => {
  const settingsSections = [
    {
      title: "Cuenta y Seguridad",
      items: [
        { icon: "person", label: "Perfil", color: "blue", action: onProfileClick },
        { icon: "manage_accounts", label: "Cuenta", color: "indigo", action: onAccountClick },
        { icon: "security", label: "Seguridad", badge: "Protegido", color: "emerald", action: onSecurityClick },
        { icon: "lock_person", label: "Privacidad y datos", color: "slate", action: onPrivacyClick },
      ]
    },
    {
      title: "Gestión Financiera",
      items: [
        { icon: "account_balance", label: "Cuentas bancarias y pagos", sublabel: "2 Verificadas", color: "amber", action: onBankAccountsClick },
        { icon: "handshake", label: "Préstamos y acuerdos", color: "primary", action: onLoansClick },
        { icon: "payments", label: "Comisiones y tarifas", color: "violet", action: onFeesClick },
      ]
    },
    {
      title: "Preferencias y App",
      items: [
        { icon: "notifications_active", label: "Notificaciones", color: "pink", action: onNotificationSettingsClick },
        { icon: "settings_suggest", label: "Configuración avanzada", color: "slate", action: onAdvancedSettingsClick },
      ]
    },
    {
      title: "",
      items: [
        { icon: "help_center", label: "Soporte y ayuda", color: "cyan", action: onSupportClick },
        { icon: "gavel", label: "Políticas y legales", color: "slate", action: onPoliciesClick },
        { icon: "info_outline", label: "Información de la aplicación", badge: "v2.4.1", color: "slate", action: onAppInfoClick },
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
      case 'indigo': return 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400';
      case 'emerald': return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400';
      case 'amber': return 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400';
      case 'primary': return 'bg-primary/10 text-primary';
      case 'violet': return 'bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400';
      case 'pink': return 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400';
      case 'cyan': return 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400';
      default: return 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400';
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-sans overflow-x-hidden pb-12 transition-colors duration-300">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-8 shrink-0">
        <span className="text-sm font-semibold text-slate-900 dark:text-white">9:41</span>
        <div className="flex items-center gap-1.5 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined text-sm font-bold">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold">battery_full</span>
        </div>
      </div>

      {/* Header */}
      <header className="px-6 pt-2 pb-2 shrink-0">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-primary text-3xl font-bold">chevron_left</span>
          </button>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Configuración</h1>
          <div className="w-10"></div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            className="w-full bg-slate-200/50 dark:bg-slate-800/50 border-none rounded-2xl py-3.5 pl-11 pr-4 focus:ring-2 focus:ring-primary/50 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 transition-all outline-none" 
            placeholder="Buscar ajustes..." 
            type="text"
          />
        </div>

        {/* Profile Card */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 flex items-center justify-between shadow-sm border border-slate-200 dark:border-slate-700/50 mb-8 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                alt="Profile" 
                className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700" 
                src="https://picsum.photos/seed/alex/200"
              />
              <div className="absolute -bottom-0.5 -right-0.5 bg-primary text-white p-0.5 rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center">
                <span className="material-symbols-outlined text-[12px] fill-icon">verified</span>
              </div>
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight text-slate-900 dark:text-white">Carlos Mendoza</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-primary text-[10px] font-black uppercase tracking-widest">Reputación: 4.9</span>
                <span className="material-symbols-outlined text-[14px] text-yellow-500 fill-icon">star</span>
              </div>
            </div>
          </div>
          <button onClick={onProfileClick} className="text-primary font-bold text-sm hover:opacity-70 transition-opacity">Editar</button>
        </div>
      </header>

      {/* Settings List */}
      <main className="px-6 space-y-8 flex-1">
        {settingsSections.map((section, idx) => (
          <section key={idx}>
            {section.title && (
              <h3 className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3 px-1">
                {section.title}
              </h3>
            )}
            <div className="bg-white dark:bg-slate-800/40 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-700/50 shadow-sm border border-slate-200 dark:border-slate-700/50">
              {section.items.map((item, i) => (
                <div 
                  key={i} 
                  onClick={item.action}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all cursor-pointer group active:bg-slate-100 dark:active:bg-slate-700/50"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-active:scale-95 shadow-sm ${getColorClasses(item.color)}`}>
                      <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-sm text-slate-900 dark:text-white tracking-tight">{item.label}</span>
                      {item.badge && item.label !== "Información de la aplicación" && (
                        <span className={`text-[9px] font-black uppercase tracking-widest mt-0.5 ${item.color === 'emerald' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
                          {item.badge}
                        </span>
                      )}
                      {item.sublabel && (
                        <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.sublabel}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.label === "Información de la aplicación" && (
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-1">{item.badge}</span>
                    )}
                    <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Danger Zone */}
        <div className="pt-4">
          <button 
            onClick={onLogout}
            className="w-full bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 py-4.5 rounded-2xl text-red-600 dark:text-red-400 font-black transition-all hover:bg-red-100 dark:hover:bg-red-500/20 flex items-center justify-center gap-3 active:scale-[0.98] shadow-sm"
          >
            <span className="material-symbols-outlined font-bold">logout</span>
            Cerrar sesión
          </button>
        </div>

        {/* Bottom Disclaimer */}
        <div className="text-center py-6">
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">PeerLoan Digital Solutions S.A. © 2024</p>
          <p className="text-[9px] text-slate-300 dark:text-slate-700 mt-1.5 uppercase tracking-widest font-black">
            Fintech Segura • Depítulo en Escrow
          </p>
        </div>
      </main>

      {/* Indicador de Home iOS */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full z-50"></div>
    </div>
  );
};

export default Settings;