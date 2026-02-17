import React from 'react';

interface PendingActionsProps {
  onBack: () => void;
  onAction: (type: string) => void;
}

const PendingActions: React.FC<PendingActionsProps> = ({ onBack, onAction }) => {
  const actions = [
    {
      id: 'settle',
      title: 'Saldar Saldo Restante',
      description: '@Alex_Finance ha reportado que faltan $800.00 para la liquidación completa del contrato #P2P-882.',
      priority: 'high',
      icon: 'priority_high',
      color: 'indigo',
      label: 'Saldar'
    },
    {
      id: 'verify',
      title: 'Validar Recepción de Fondos',
      description: 'El deudor @carlos_dev notificó un pago externo de $1,250.00. Confirma si los recibiste en tu cuenta.',
      priority: 'high',
      icon: 'payments',
      color: 'amber',
      label: 'Validar'
    },
    {
      id: 'sign',
      title: 'Firma de Contrato Pendiente',
      description: 'Se ha aprobado tu solicitud de préstamo por $850.00 de Sarah K. Firma para liberar los fondos.',
      priority: 'medium',
      icon: 'history_edu',
      color: 'primary',
      label: 'Firmar'
    },
    {
      id: 'verify_id',
      title: 'Actualizar Verificación ID',
      description: 'Tu documento de identidad vence pronto. Sube una copia actualizada para mantener tu Trust Score.',
      priority: 'low',
      icon: 'shield_person',
      color: 'slate',
      label: 'Actualizar'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-dark font-sans transition-all duration-300 relative overflow-hidden">
      {/* iOS Status Bar Placeholder */}
      <div className="h-12 w-full flex justify-between items-center px-8 pt-4 shrink-0 z-50">
        <span className="text-sm font-semibold text-white">9:41</span>
        <div className="flex gap-1.5 items-center">
          <span className="material-symbols-outlined text-sm font-bold opacity-60">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-sm font-bold opacity-60">wifi</span>
          <span className="material-symbols-outlined text-sm font-bold opacity-60">battery_full</span>
        </div>
      </div>

      <header className="px-6 pt-4 pb-2 flex items-center gap-4 shrink-0">
        <button 
          onClick={onBack}
          className="size-11 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-primary active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined font-black">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-black tracking-tight text-white uppercase tracking-[0.05em]">Tareas Pendientes</h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pb-32 pt-8 space-y-6">
        <div className="bg-primary/10 border border-primary/20 p-5 rounded-[28px] mb-4">
           <div className="flex items-center gap-3 mb-2">
              <span className="material-symbols-outlined text-primary text-2xl">info</span>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Resumen Crítico</p>
           </div>
           <p className="text-sm text-slate-300 font-medium leading-relaxed">
             Tienes <span className="text-white font-black underline decoration-primary/40">2 acciones urgentes</span> que impactan directamente en tu reputación y el flujo de fondos en custodia.
           </p>
        </div>

        <div className="space-y-5">
          {actions.map((action) => (
            <div 
              key={action.id}
              className={`relative overflow-hidden bg-white/5 rounded-[32px] border border-white/10 p-6 shadow-xl transition-all active:scale-[0.98] group ${action.priority === 'high' ? 'border-l-4' : ''}`}
              style={{ borderLeftColor: action.priority === 'high' ? (action.color === 'indigo' ? '#6366f1' : '#f59e0b') : 'transparent' }}
            >
              <div className="flex items-start gap-4 mb-5">
                <div className={`size-12 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 ${
                  action.color === 'indigo' ? 'bg-indigo-500/20 text-indigo-500' :
                  action.color === 'amber' ? 'bg-amber-500/20 text-amber-500' :
                  action.color === 'primary' ? 'bg-primary/20 text-primary' : 'bg-slate-700/20 text-slate-400'
                }`}>
                  <span className={`material-symbols-outlined text-2xl ${action.priority === 'high' ? 'fill-icon animate-pulse' : ''}`}>{action.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-base font-black text-white leading-tight tracking-tight">{action.title}</h3>
                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${
                      action.priority === 'high' ? 'bg-red-500/20 text-red-500' :
                      action.priority === 'medium' ? 'bg-amber-500/20 text-amber-500' : 'bg-slate-500/20 text-slate-400'
                    }`}>
                      {action.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">{action.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onAction(action.id)}
                  className={`flex-1 h-14 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-lg transition-all active:scale-[0.97] flex items-center justify-center gap-2 ${
                    action.color === 'indigo' ? 'bg-indigo-600 text-white shadow-indigo-500/20' :
                    action.color === 'amber' ? 'bg-amber-600 text-white shadow-amber-500/20' :
                    action.color === 'primary' ? 'bg-primary text-white shadow-primary/20' : 'bg-slate-800 text-slate-200'
                  }`}
                >
                  {action.label}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <button className="size-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:text-white transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>

              {/* Decorative background circle */}
              <div className={`absolute -bottom-10 -right-10 size-32 rounded-full blur-3xl opacity-5 ${
                action.color === 'indigo' ? 'bg-indigo-500' :
                action.color === 'amber' ? 'bg-amber-500' :
                action.color === 'primary' ? 'bg-primary' : 'bg-slate-500'
              }`}></div>
            </div>
          ))}
        </div>

        <div className="pt-12 text-center opacity-30">
          <span className="material-symbols-outlined text-4xl mb-2 text-slate-500">verified</span>
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">Sistema de Gestión de Cumplimiento</p>
        </div>
      </main>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-[60]"></div>
    </div>
  );
};

export default PendingActions;