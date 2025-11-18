import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SubscriptionManager } from './components/SubscriptionManager';
import { User, ViewState, Subscription, AuthState } from './types';
import { Menu, LogOut, Hexagon } from 'lucide-react';
import { ThemeToggle } from './components/ThemeToggle';
import { supabase, isSupabaseConfigured } from './services/supabaseClient';

const INITIAL_SUBS: Subscription[] = [
  { id: '1', name: 'Netflix', cost: 15.99, currency: 'USD', billingCycle: 'Monthly', category: 'Entertainment', nextRenewal: '2023-11-15' },
  { id: '2', name: 'Adobe Creative Cloud', cost: 54.99, currency: 'USD', billingCycle: 'Monthly', category: 'Software', nextRenewal: '2023-11-20' },
  { id: '3', name: 'Gym Membership', cost: 40.00, currency: 'USD', billingCycle: 'Monthly', category: 'Health & Fitness', nextRenewal: '2023-11-01' },
  { id: '4', name: 'Amazon Prime', cost: 139.00, currency: 'USD', billingCycle: 'Yearly', category: 'Utilities', nextRenewal: '2024-05-10' },
];

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({ user: null, isAuthenticated: false });
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(INITIAL_SUBS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null);

  // Handle Supabase Auth State
  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setAuth({
            user: {
              id: session.user.id,
              name: session.user.user_metadata.name || session.user.email?.split('@')[0] || 'User',
              email: session.user.email || '',
            },
            isAuthenticated: true,
          });
        }
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setAuth({
            user: {
              id: session.user.id,
              name: session.user.user_metadata.name || session.user.email?.split('@')[0] || 'User',
              email: session.user.email || '',
            },
            isAuthenticated: true,
          });
        } else {
          setAuth({ user: null, isAuthenticated: false });
        }
      });

      return () => subscription.unsubscribe();
    }
  }, []);

  const handleLogin = (user: User) => {
    setAuth({ user, isAuthenticated: true });
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setAuth({ user: null, isAuthenticated: false });
    setCurrentView(ViewState.DASHBOARD);
  };

  const handleAddSubscription = (sub: Subscription) => {
    setSubscriptions([...subscriptions, sub]);
    setCurrentView(ViewState.SUBSCRIPTIONS);
  };

  const handleUpdateSubscription = (updatedSub: Subscription) => {
    setSubscriptions(subscriptions.map(sub => sub.id === updatedSub.id ? updatedSub : sub));
    setEditingSubscription(null);
    setCurrentView(ViewState.SUBSCRIPTIONS);
  };

  const handleDeleteSubscription = (id: string) => {
    setSubscriptions(subscriptions.filter(s => s.id !== id));
  };

  const handleEditSubscription = (sub: Subscription) => {
    setEditingSubscription(sub);
    setCurrentView(ViewState.EDIT_SUBSCRIPTION);
  };

  if (!auth.isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 relative selection:bg-cyan-500/30 selection:text-cyan-700 dark:selection:text-cyan-200 font-sans overflow-hidden transition-colors duration-300">
      {/* Global Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-5 dark:opacity-20 pointer-events-none z-0"></div>
      <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-violet-600/5 dark:bg-violet-600/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-600/5 dark:bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      
      <Sidebar 
        currentView={currentView} 
        onChangeView={(view) => { 
          setCurrentView(view); 
          setIsMobileMenuOpen(false);
          if (view === ViewState.ADD_SUBSCRIPTION) setEditingSubscription(null);
        }} 
        user={auth.user}
        onLogout={handleLogout}
      />
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl z-30 border-b border-slate-200 dark:border-white/5 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <Hexagon className="w-6 h-6 text-cyan-600 dark:text-cyan-400" strokeWidth={2} />
            <span className="font-bold text-xl text-slate-900 dark:text-white font-heading tracking-tight">SubSentry</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300">
            <Menu />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 dark:bg-black/80 z-40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-72 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-white/10 p-6 shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
             <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-lg text-slate-900 dark:text-white font-heading">NAVIGATION</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-500 hover:text-slate-900 dark:hover:text-white">CLOSE</button>
             </div>
             <div className="flex flex-col space-y-2 font-mono text-sm">
                <button onClick={() => {setCurrentView(ViewState.DASHBOARD); setIsMobileMenuOpen(false);}} className={`text-left px-4 py-3 rounded-lg ${currentView === ViewState.DASHBOARD ? 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30' : 'text-slate-500 dark:text-slate-400'}`}>COMMAND CENTER</button>
                <button onClick={() => {setCurrentView(ViewState.SUBSCRIPTIONS); setIsMobileMenuOpen(false);}} className={`text-left px-4 py-3 rounded-lg ${currentView === ViewState.SUBSCRIPTIONS ? 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30' : 'text-slate-500 dark:text-slate-400'}`}>REGISTRY</button>
                <button onClick={() => {setCurrentView(ViewState.ADD_SUBSCRIPTION); setEditingSubscription(null); setIsMobileMenuOpen(false);}} className={`text-left px-4 py-3 rounded-lg ${currentView === ViewState.ADD_SUBSCRIPTION ? 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30' : 'text-slate-500 dark:text-slate-400'}`}>NEW ENTRY</button>
                <button onClick={() => {setCurrentView(ViewState.PROFILE); setIsMobileMenuOpen(false);}} className={`text-left px-4 py-3 rounded-lg ${currentView === ViewState.PROFILE ? 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30' : 'text-slate-500 dark:text-slate-400'}`}>IDENTITY</button>
             </div>
             
             <div className="mt-auto pt-6 border-t border-slate-200 dark:border-white/5 space-y-4">
                <div className="flex justify-center">
                  <ThemeToggle />
                </div>
                <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 text-red-500 dark:text-red-400 font-mono text-sm px-2">
                  <LogOut size={16} />
                  DISCONNECT
                </button>
             </div>
          </div>
        </div>
      )}

      <main className="flex-1 p-4 md:p-8 overflow-y-auto mt-16 md:mt-0 relative z-10">
        <div className="max-w-7xl mx-auto animate-fade-in">
          {currentView === ViewState.DASHBOARD && (
            <Dashboard subscriptions={subscriptions} onChangeView={(view) => {
              if(view === ViewState.ADD_SUBSCRIPTION) setEditingSubscription(null);
              setCurrentView(view);
            }} />
          )}
          {(currentView === ViewState.SUBSCRIPTIONS || currentView === ViewState.ADD_SUBSCRIPTION || currentView === ViewState.EDIT_SUBSCRIPTION) && (
            <SubscriptionManager 
              subscriptions={subscriptions} 
              onAdd={handleAddSubscription} 
              onUpdate={handleUpdateSubscription}
              onDelete={handleDeleteSubscription}
              onEdit={handleEditSubscription}
              view={currentView}
              editingSubscription={editingSubscription}
              onChangeView={(view) => {
                if(view === ViewState.ADD_SUBSCRIPTION) setEditingSubscription(null);
                setCurrentView(view);
              }}
            />
          )}
          {currentView === ViewState.PROFILE && (
            <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl p-8 shadow-lg dark:shadow-2xl border border-slate-200 dark:border-white/10 max-w-2xl mx-auto transition-all">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 font-heading tracking-tight">Identity Configuration</h2>
              <div className="flex items-center gap-6 mb-10 pb-10 border-b border-slate-200 dark:border-white/5">
                <div className="w-20 h-20 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-3xl font-bold text-cyan-600 dark:text-cyan-400 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                  {auth.user?.name ? auth.user.name[0].toUpperCase() : 'U'}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 font-heading">{auth.user?.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-mono text-sm">{auth.user?.email}</p>
                  <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400 text-[10px] font-bold font-mono rounded-full border border-cyan-200 dark:border-cyan-500/20 uppercase tracking-wide">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse"></div>
                    Level 1 Operative
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-bold text-slate-400 dark:text-slate-500 uppercase text-xs tracking-widest font-mono mb-4">System Preferences</h4>
                
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 border border-slate-200 dark:border-white/5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors">
                  <div>
                    <div className="font-medium text-slate-700 dark:text-slate-200">Neural Notifications</div>
                    <div className="text-xs text-slate-500 font-mono mt-1">Receive renewal alerts via comms</div>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                     <div className="w-10 h-5 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-full border border-cyan-200 dark:border-cyan-500/50 relative">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-cyan-500 dark:bg-cyan-400 rounded-full shadow-sm dark:shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                     </div>
                  </div>
                </div>

                 <div className="pt-8 border-t border-slate-200 dark:border-white/5">
                   <button onClick={handleLogout} className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 font-mono text-xs uppercase tracking-widest hover:underline">
                     Terminate Account Sequence
                   </button>
                 </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;