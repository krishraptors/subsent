import React from 'react';
import { ViewState, User } from '../types';
import { LayoutDashboard, List, PlusCircle, User as UserIcon, LogOut, Settings, Hexagon } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  user: User | null;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, user, onLogout }) => {
  const navItems = [
    { view: ViewState.DASHBOARD, label: 'Command', icon: LayoutDashboard },
    { view: ViewState.SUBSCRIPTIONS, label: 'Registry', icon: List },
    { view: ViewState.ADD_SUBSCRIPTION, label: 'Inject', icon: PlusCircle },
    { view: ViewState.PROFILE, label: 'Identity', icon: UserIcon },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 h-screen sticky top-0 z-20 bg-white/80 dark:bg-slate-950/60 backdrop-blur-xl border-r border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="p-8 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-default">
           <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-lg blur-lg group-hover:bg-cyan-500/20 dark:group-hover:bg-cyan-500/40 transition-all"></div>
              <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-cyan-500/30 rounded-lg p-2 shadow-sm dark:shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                <Hexagon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
           </div>
          <div>
            <span className="text-lg font-bold text-slate-900 dark:text-white font-heading tracking-tight block leading-none">SubSentry</span>
            <span className="text-[10px] text-cyan-600 dark:text-cyan-500 font-mono tracking-[0.2em] uppercase block">Systems Online</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-6 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onChangeView(item.view)}
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 group relative overflow-hidden ${
              currentView === item.view
                ? 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20 shadow-sm dark:shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 border border-transparent'
            }`}
          >
             {currentView === item.view && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
             )}
            <item.icon size={20} className={`${currentView === item.view ? 'text-cyan-600 dark:text-cyan-400 drop-shadow-none dark:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]' : 'group-hover:text-slate-700 dark:group-hover:text-white transition-colors'}`} />
            <span className={`font-heading tracking-wide ${currentView === item.view ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
            
            {currentView === item.view && (
              <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse shadow-none dark:shadow-[0_0_8px_#22d3ee]"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-gradient-to-t dark:from-slate-900/80 dark:to-transparent">
        <div className="flex items-center gap-4 px-2 py-3 mb-4 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 dark:from-violet-600 dark:to-fuchsia-600 flex items-center justify-center text-white font-bold shadow-lg font-heading border border-white/10">
            {user?.name ? user.name[0].toUpperCase() : 'OP'}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate font-heading">{user?.name || 'Operative'}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate font-mono uppercase tracking-wider">Lvl 1 Access</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
             <div className="flex-1">
                 <ThemeToggle />
             </div>
            <button 
              onClick={onLogout}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-xs text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all border border-slate-200 dark:border-transparent hover:border-red-200 dark:hover:border-red-500/20 font-mono uppercase tracking-wide"
            >
              <LogOut size={14} />
              Eject
            </button>
        </div>
      </div>
    </aside>
  );
};