import React from 'react';

interface NotificationsProps {
  onBack: () => void;
  onAction: () => void;
  onVerifyPayment: () => void;
  onPayCorrection?: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ onBack, onAction, onVerifyPayment, onPayCorrection }) => {
  const notifications = [
    {
      id: 6,
      type: 'correction_required',
      title: 'Saldo Pendiente Solicitado',
      message: '@Alex_Finance ha recibido tus $450.00, pero indica que faltan $800.00 para liquidar el contrato.',
      time: 'Hace 1 min',
      unread: true,
      actionable: true,
      actionLabel: 'Saldar Ahora',
      icon: 'rule'
    },
    {
      id: 5,
      type: 'partial',
      title: 'Validación de Pago Parcial',
      message: '@Alex_Finance ha reportado un pago parcial de $450.00. Confirma el monto para actualizar el saldo.',
      time: 'Hace 10 min',
      unread: true,
      actionable: true,
      actionLabel: 'Verificar Monto',
      icon: 'splitscreen'
    },
    {
      id: 4,
      type: 'verify',
      title: 'Validación de Pago Requerida',
      message: '@carlos_dev ha notificado que realizó el pago directo de $1,250.00. Por favor, confirma la recepción.',
      time: 'Hace 15 min',
      unread: true,
      actionable: true,
      actionLabel: 'Verificar y Validar',
      icon: 'payments'
    },
    {
      id: 0,
      type: 'success',
      title: '¡Préstamo Formalizado!',
      message: 'El deudor ha firmado el contrato. Los fondos de Escrow han sido liberados y el acuerdo #P2P-882 está en curso.',
      time: 'Hace 25 min',
      unread: true,
      actionable: true,
      actionLabel: 'Descargar Contrato PDF',
      icon: 'verified'
    }
  ];

  const handleAction = (notif: any) => {
    if (notif.id === 6 && onPayCorrection) {
       onPayCorrection();
    } else if (notif.id === 5) {
       onVerifyPayment(); 
    } else if (notif.id === 4) {
      onVerifyPayment();
    } else if (notif.id === 0) {
      alert('Descargando contrato firmado por ambas partes (ID: #P2P-882)...');
    } else {
      onAction();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark font-sans overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-dark/90 backdrop-blur-xl border-b border-slate-800 flex items-center p-4 h-16 shadow-lg">
        <button onClick={onBack} className="size-10 flex items-center justify-center text-slate-300 hover:bg-slate-800 rounded-full transition-all">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-black tracking-tight pr-10 uppercase">Bandeja de Entrada</h1>
      </header>

      {/* Notifications List */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        <div className="flex items-center justify-between mb-2 px-1">
          <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Recientes</h2>
          <button className="text-[10px] font-black text-primary uppercase tracking-widest">Marcar todo como leído</button>
        </div>

        {notifications.map((notif) => (
          <div 
            key={notif.id}
            onClick={() => notif.actionable && handleAction(notif)}
            className={`relative p-5 rounded-[28px] border transition-all active:scale-[0.98] group ${
              notif.unread 
                ? 'bg-slate-800/60 border-primary/40 shadow-xl shadow-primary/5' 
                : 'bg-card-dark/40 border-slate-800/50 opacity-80'
            } ${notif.actionable ? 'cursor-pointer hover:border-primary/60' : ''}`}
          >
            {/* Unread Indicator Glow */}
            {notif.unread && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-primary/40 blur-md rounded-full"></div>
            )}

            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className={`size-10 rounded-2xl flex items-center justify-center ${
                  notif.type === 'success' ? 'bg-success/10 text-success' : 
                  notif.type === 'contract' ? 'bg-primary/10 text-primary' : 
                  notif.type === 'verify' ? 'bg-amber-500/10 text-amber-500' :
                  notif.type === 'partial' ? 'bg-indigo-500/10 text-indigo-500' :
                  notif.type === 'correction_required' ? 'bg-red-500/10 text-red-500' :
                  'bg-slate-700/20 text-slate-400'
                }`}>
                  <span className="material-symbols-outlined text-2xl fill-icon">{notif.icon}</span>
                </div>
                <div>
                  <h3 className={`text-sm font-black leading-tight ${notif.unread ? 'text-white' : 'text-slate-300'}`}>{notif.title}</h3>
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-0.5">{notif.time}</p>
                </div>
              </div>
              {notif.unread && (
                <div className="size-2 bg-primary rounded-full shadow-[0_0_8px_#135bec]"></div>
              )}
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-medium pl-1">{notif.message}</p>
            
            {notif.actionable && (
              <div className="mt-5 flex items-center justify-between bg-background-dark/40 p-3 rounded-2xl border border-white/5">
                <span className={`text-[10px] font-black uppercase tracking-widest ${notif.type === 'correction_required' ? 'text-red-500' : notif.type === 'verify' ? 'text-amber-500' : 'text-primary'}`}>
                  {notif.actionLabel || 'Ver detalles'}
                </span>
                <span className={`material-symbols-outlined text-lg transition-transform group-hover:translate-x-1 ${notif.type === 'correction_required' ? 'text-red-500' : notif.type === 'verify' ? 'text-amber-500' : 'text-primary'}`}>
                  {notif.id === 0 ? 'picture_as_pdf' : 'chevron_right'}
                </span>
              </div>
            )}
          </div>
        ))}
        
        <div className="pt-12 pb-24 text-center">
           <span className="material-symbols-outlined text-slate-800 text-5xl mb-2">history</span>
           <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.2em]">Fin del historial</p>
        </div>
      </main>

      {/* Decorative Blur */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-dark to-transparent pointer-events-none z-10"></div>
    </div>
  );
};

export default Notifications;