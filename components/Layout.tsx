
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  LayoutDashboard, 
  Moon, 
  Sun,
  ShieldCheck,
} from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  activeTab: 'feed' | 'dashboard' | 'admin';
  setActiveTab: (tab: 'feed' | 'dashboard' | 'admin') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activeTab, setActiveTab }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => 
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row transition-colors duration-300">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 glass border-b md:border-b-0 md:border-r sticky top-0 z-50 md:h-screen p-6 flex flex-col justify-between transition-colors duration-300">
        <div>
          <div className="flex items-center gap-4 mb-10 px-2">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-emerald-500/20 dark:shadow-none">
              U
            </div>
            <div>
              <h1 className="font-black text-xl text-slate-800 dark:text-slate-100 leading-tight">Campus L&F</h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Verified Hub</p>
            </div>
          </div>

          <nav className="space-y-2">
            <NavItem 
              icon={Search} 
              label="The Feed" 
              active={activeTab === 'feed'} 
              onClick={() => setActiveTab('feed')} 
            />
            <NavItem 
              icon={LayoutDashboard} 
              label="My Listings" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            {user.isAdmin && (
              <NavItem 
                icon={ShieldCheck} 
                label="Staff Panel" 
                active={activeTab === 'admin'} 
                onClick={() => setActiveTab('admin')} 
              />
            )}
          </nav>
        </div>

        <div className="mt-auto pt-8 space-y-6">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-bold text-sm"
          >
            {isDarkMode ? <Sun size={20} className="text-amber-500" /> : <Moon size={20} className="text-emerald-600" />}
            <span>{isDarkMode ? 'Sunny Mode' : 'Night Mode'}</span>
          </button>
          
          <div className="px-5 py-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-[2rem] border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-emerald-200 dark:shadow-none">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-black truncate text-slate-800 dark:text-slate-100">{user.name}</p>
              <button onClick={onLogout} className="text-[10px] text-emerald-600 dark:text-emerald-400 hover:underline font-black uppercase tracking-wider">Log Out</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-12 bg-emerald-50/20 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto pb-24 md:pb-0">
          {children}
        </div>
      </main>
    </div>
  );
};

interface NavItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 w-full px-5 py-4 rounded-2xl transition-all ${
      active 
      ? 'bg-emerald-600 text-white shadow-2xl shadow-emerald-500/30 dark:shadow-none font-black' 
      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold'
    }`}
  >
    <Icon size={20} strokeWidth={active ? 3 : 2} />
    <span>{label}</span>
  </button>
);

export default Layout;
