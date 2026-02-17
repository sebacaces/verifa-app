import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  onAdd: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate, onAdd }) => {
  return (
    <nav className="sticky bottom-0 w-full bg-background-dark/80 backdrop-blur-xl border-t border-slate-800 px-6 pt-3 pb-8 flex justify-between items-center z-50">
      <button 
        onClick={() => onNavigate(Screen.DASHBOARD)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.DASHBOARD ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className={`material-symbols-outlined ${activeScreen === Screen.DASHBOARD ? 'fill-icon' : ''}`}>home</span>
        <span className="text-[10px] font-bold">Inicio</span>
      </button>

      <button 
        onClick={() => onNavigate(Screen.WALLET)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.WALLET ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className={`material-symbols-outlined ${activeScreen === Screen.WALLET ? 'fill-icon' : ''}`}>account_balance_wallet</span>
        <span className="text-[10px] font-bold">Wallet</span>
      </button>

      <div className="relative -top-6">
        <button 
          onClick={onAdd}
          className="size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      <button 
        onClick={() => onNavigate(Screen.COMMUNITY)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.COMMUNITY ? 'text-primary' : 'text-slate-400'}`}
      >
        <span className={`material-symbols-outlined ${activeScreen === Screen.COMMUNITY ? 'fill-icon' : ''}`}>groups</span>
        <span className="text-[10px] font-bold">Comunidad</span>
      </button>

      <button 
        onClick={() => onNavigate(Screen.PROFILE)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.PROFILE ? 'text-primary' : 'text-slate-400'}`}
      >
        <div className="relative">
          <span className={`material-symbols-outlined ${activeScreen === Screen.PROFILE ? 'fill-icon' : ''}`}>person</span>
          {activeScreen === Screen.PROFILE && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full border-2 border-background-dark"></div>
          )}
        </div>
        <span className="text-[10px] font-bold">Perfil</span>
      </button>

      {/* iOS indicator mockup */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-700 rounded-full"></div>
    </nav>
  );
};

export default BottomNav;