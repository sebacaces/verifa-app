import React, { useState } from 'react';

interface CommunityUser {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  rating: string;
  loans: number;
  trustLevel: string;
  wallet: string;
  isVerified?: boolean;
  status?: string;
  notice?: string;
  bio?: string;
}

interface CommunityProps {
  onBack: () => void;
  onViewProfile: (userId: string) => void;
}

const mockCommunityUsers: CommunityUser[] = [
  {
    id: 'mateo',
    name: 'Mateo Fernández',
    handle: '@mateo_f',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY79e0RZGYDeym-8kDRvlC4JVhYCCUTWgf_LMSdgx-EALm4er2tlqiztA0tbEGQF2Buzti05QAMQYondCIL84DNc31PqJLEDIbAQDjar72rm8jxK11H7YUHdtKR1-AX8Pv2_pyZ26xtPSv7JYaN06PYmsQwhWE9AnTUrTqBkkZqyW3HFYcFrulHBnW-vUg_STvVC86hjlQCFkKM6fEIpo8RzIUn1RChNpKJgZrSaiuj3YxWEPiEpvxJVh6Q9TLnP3EACL7yCi1Utw',
    rating: '4.9',
    loans: 24,
    trustLevel: 'Nivel Alto',
    wallet: '0x71C...4e21',
    isVerified: true
  },
  {
    id: 'elena',
    name: 'Elena Rodriguez',
    handle: '@elena_r',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZTWDWorQ-xaRV85o1o1GSR5tyPLfbjtFPqqfmwTcvIm9Rtw_xMRHMm3-8h6GYMibNs4P0ft9_yMF1GL7D4MEHbuHSbOISifFeFnbZwCyL1IXbVO_cB_atpg-60O9M5XGksq2jZeDGDDDYwfpDnGgnZihwTxPf3RQX6afcudiu1cRxym1DW8c-kFioO6FnjyTXCJ8bovnzaIZgkT7UWDkD2sVPnljqv_ikD4yU00unrdQgFG6LT3QXNfjcTjqjwYRkNOFq2acZGCM',
    rating: '3.2',
    loans: 12,
    trustLevel: '92% Ratio',
    wallet: '0x3a4...92f1',
    notice: 'Compromiso no cumplido - $250.00 USDC',
    isVerified: false
  },
  {
    id: 'liam',
    name: 'Liam Wilson',
    handle: '@liam_w',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1yUutwe6-Dcyu7rqe2rme-B7jBTmWkTnEOZb1bDqTI5tc7iOoXoLsV2sExzwad5dvt6P_Y3jY3zsZiEBYvCjPTCbceAGhz6iz5hxsLjg501n7gzIV3vov7csajMtB94EdosKs9ELtpFl7Lvf0L2hEvkzVu6TJliHFyqX3qklm72IjufGbdU3vohPdORhCf1Av0A8nta6XXQubefc71968eMIaRhD0OZbWDqLuNiTCLQG5aG_x_kI-XHuaXd_UCCezJ9R0zBWxwOA',
    rating: '--',
    loans: 0,
    trustLevel: 'Nuevo',
    wallet: '0x921...c03b',
    bio: '"Buscando pequeño préstamo inicial para establecer reputación comunitaria. Cuentas vinculadas verificadas."',
    isVerified: false
  },
  {
    id: 'ana_low',
    name: 'Ana Beltrán',
    handle: '@ana_b',
    avatar: 'https://picsum.photos/seed/ana/200',
    rating: '1.5',
    loans: 2,
    trustLevel: 'Nivel Bajo',
    wallet: '0x88d...1a2b',
    notice: 'Múltiples retrasos reportados',
    isVerified: false
  }
];

const Community: React.FC<CommunityProps> = ({ onBack, onViewProfile }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVerified, setFilterVerified] = useState(false);
  const [ratingRange, setRatingRange] = useState<'all' | '0-2' | '2-4' | '4-5'>('all');

  const filteredUsers = mockCommunityUsers.filter(user => {
    // Search filter
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.handle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.wallet.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Verified filter
    const matchesVerified = filterVerified ? user.isVerified : true;

    // Rating filter logic
    const val = user.rating === '--' ? 0 : parseFloat(user.rating);
    let matchesRating = true;
    if (ratingRange === '0-2') matchesRating = val >= 0 && val <= 2;
    else if (ratingRange === '2-4') matchesRating = val > 2 && val <= 4;
    else if (ratingRange === '4-5') matchesRating = val > 4 && val <= 5;

    return matchesSearch && matchesVerified && matchesRating;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setFilterVerified(false);
    setRatingRange('all');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32 font-sans">
      {/* Top AppBar */}
      <header className="sticky top-0 z-40 bg-background-dark/80 backdrop-blur-md px-4 pt-6 pb-2 border-b border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full active:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-white text-2xl">arrow_back</span>
            </button>
            <h1 className="text-xl font-bold tracking-tight text-white">Comunidad</h1>
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-slate-300">
            <span className="material-symbols-outlined">info</span>
          </button>
        </div>
        
        {/* Search Bar Component */}
        <div className="pb-3 px-2">
          <div className="relative flex items-center w-full">
            <div className="absolute left-4 text-slate-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input 
              className="w-full h-12 rounded-2xl bg-card-dark border-none pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary placeholder:text-slate-500 shadow-sm text-white outline-none" 
              placeholder="Buscar por nombre o ID de wallet" 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-4 text-slate-500"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>
        </div>
        
        {/* Filter Chips - Mejorados para evitar recortes */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 px-2">
          <button 
            onClick={resetFilters}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${(!filterVerified && ratingRange === 'all') ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-card-dark text-slate-500 border border-slate-800'}`}
          >
            Todos
          </button>
          
          <button 
            onClick={() => setFilterVerified(!filterVerified)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap border transition-all ${filterVerified ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-card-dark text-slate-500 border-slate-800'}`}
          >
            Verificados {filterVerified && <span className="material-symbols-outlined text-[14px] fill-icon">check_circle</span>}
          </button>

          <div className="h-6 w-px bg-slate-800 mx-1 self-center"></div>

          {/* Botones de Rango de Reputación Directos */}
          <button 
            onClick={() => setRatingRange(ratingRange === '0-2' ? 'all' : '0-2')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap border transition-all ${ratingRange === '0-2' ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-card-dark text-slate-500 border-slate-800'}`}
          >
            Rating 0-2
          </button>

          <button 
            onClick={() => setRatingRange(ratingRange === '2-4' ? 'all' : '2-4')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap border transition-all ${ratingRange === '2-4' ? 'bg-warning border-warning text-white shadow-lg shadow-warning/20' : 'bg-card-dark text-slate-500 border-slate-800'}`}
          >
            Rating 2-4
          </button>

          <button 
            onClick={() => setRatingRange(ratingRange === '4-5' ? 'all' : '4-5')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap border transition-all ${ratingRange === '4-5' ? 'bg-success border-success text-white shadow-lg shadow-success/20' : 'bg-card-dark text-slate-500 border-slate-800'}`}
          >
            Rating 4-5
          </button>
        </div>
      </header>

      {/* Feed Content */}
      <main className="flex-1 px-4 py-6 space-y-5">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div 
              key={user.id}
              className="bg-card-dark rounded-3xl p-5 border border-slate-800 shadow-xl transition-all active:scale-[0.98] relative overflow-hidden"
            >
              {user.notice && (
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-amber-500/10 rounded-bl-2xl border-l border-b border-amber-500/20">
                  <span className="text-[9px] font-black text-amber-500 uppercase tracking-[0.2em]">Aviso de Actividad</span>
                </div>
              )}
              
              <div className={`flex items-start justify-between mb-5 ${user.notice ? 'mt-4' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center overflow-hidden border ${user.isVerified ? 'bg-primary/10 border-primary/20' : 'bg-slate-800 border-slate-700'}`}>
                    <img 
                      alt={user.name} 
                      className={`w-full h-full object-cover ${user.id === 'liam' ? 'opacity-80' : ''}`} 
                      src={user.avatar}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-black text-white text-base tracking-tight">{user.name}</h3>
                      {user.isVerified && <span className="material-symbols-outlined text-primary text-[18px] fill-icon">verified</span>}
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono tracking-wider mt-0.5">Wallet: {user.wallet}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className={`flex items-center gap-1 ${user.rating === '--' ? 'text-slate-700' : parseFloat(user.rating) > 4 ? 'text-primary' : parseFloat(user.rating) > 2 ? 'text-warning' : 'text-red-500'}`}>
                    <span className="text-lg font-black tracking-tight">{user.rating}</span>
                    <span className="material-symbols-outlined text-[18px] fill-icon">star</span>
                  </div>
                  <p className="text-[9px] uppercase font-black text-slate-500 tracking-widest">{user.rating === '--' ? 'Nuevo' : 'Rating'}</p>
                </div>
              </div>

              {user.notice && (
                <div className="mb-5 space-y-2">
                  <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl shadow-inner">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-amber-500 text-[20px] animate-pulse">history_edu</span>
                      <p className="text-xs font-black text-amber-500 uppercase tracking-widest">
                        {parseFloat(user.rating) < 2 && user.rating !== '--' ? 'Historial de riesgo' : 'Compromiso no cumplido'}
                      </p>
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="text-[10px] text-slate-400 font-medium leading-tight">
                        Detalle del evento reportado
                      </p>
                      <p className={`text-base font-black tracking-tight ${parseFloat(user.rating) < 2 && user.rating !== '--' ? 'text-red-500' : 'text-amber-500'}`}>
                        {user.notice.includes(' - ') ? user.notice.split(' - ')[1] : user.notice}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {user.bio && (
                <p className="text-xs text-slate-400 mb-6 px-1 italic leading-relaxed font-medium">
                  {user.bio}
                </p>
              )}
              
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-background-dark/50 p-3 rounded-2xl border border-white/5">
                  <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Préstamos</p>
                  <p className="text-sm font-bold text-slate-200">{user.loans} {user.loans === 1 ? 'Completado' : 'Completados'}</p>
                </div>
                <div className="bg-background-dark/50 p-3 rounded-2xl border border-white/5">
                  <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">{user.rating === '--' ? 'Status' : 'Confianza'}</p>
                  <p className={`text-sm font-bold uppercase tracking-tighter ${user.isVerified ? 'text-success' : (parseFloat(user.rating) < 2 && user.rating !== '--') ? 'text-red-500' : 'text-slate-400'}`}>
                    {user.trustLevel}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => onViewProfile(user.id)}
                  className="flex-1 h-12 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-2xl active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
                >
                  Ver Perfil
                </button>
                {(user.id === 'liam' || parseFloat(user.rating) >= 4) && (
                  <button className="flex-1 h-12 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-2xl border border-primary/20 hover:bg-primary/20 transition-colors">
                    Ofrecer Préstamo
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <span className="material-symbols-outlined text-6xl mb-4 text-slate-600">search_off</span>
            <p className="text-sm font-black uppercase tracking-widest text-slate-500 text-center">
              No se encontraron usuarios <br/> con estos filtros
            </p>
          </div>
        )}

        <div className="pt-10 pb-10 text-center opacity-40">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Fin del feed de comunidad</p>
        </div>
      </main>

      {/* Floating Action Button for Filters */}
      <div className="fixed right-6 bottom-28 z-30">
        <button 
          onClick={() => resetFilters()}
          className="h-14 w-14 rounded-full bg-slate-800 text-white shadow-2xl flex items-center justify-center active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-3xl">filter_list_off</span>
        </button>
      </div>

      {/* iOS Home Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-800 rounded-full z-50"></div>
    </div>
  );
};

export default Community;