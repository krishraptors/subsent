import React, { useEffect, useState } from 'react';
import { Subscription, ViewState } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CreditCard, TrendingUp, Activity, Plus, Cpu, Zap, Shield } from 'lucide-react';
import { getSpendingInsight } from '../services/geminiService';

interface DashboardProps {
  subscriptions: Subscription[];
  onChangeView: (view: ViewState) => void;
}

// Neon Palette
const COLORS = ['#22d3ee', '#8b5cf6', '#f472b6', '#facc15', '#4ade80', '#94a3b8'];

export const Dashboard: React.FC<DashboardProps> = ({ subscriptions, onChangeView }) => {
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  const totalMonthly = subscriptions.reduce((acc, sub) => {
    return acc + (sub.billingCycle === 'Yearly' ? sub.cost / 12 : sub.cost);
  }, 0);

  const upcomingRenewals = subscriptions
    .sort((a, b) => new Date(a.nextRenewal).getTime() - new Date(b.nextRenewal).getTime())
    .slice(0, 3);

  const categoryData = subscriptions.reduce((acc: any[], sub) => {
    const existing = acc.find(c => c.name === sub.category);
    if (existing) {
      existing.value += sub.cost;
    } else {
      acc.push({ name: sub.category, value: sub.cost });
    }
    return acc;
  }, []);

  useEffect(() => {
    const fetchInsight = async () => {
      if (subscriptions.length > 0) {
        setIsLoadingInsight(true);
        const insight = await getSpendingInsight(subscriptions);
        setAiInsight(insight);
        setIsLoadingInsight(false);
      }
    };
    fetchInsight();
  }, [subscriptions]);

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <header className="flex justify-between items-end border-b border-slate-200 dark:border-white/5 pb-6 transition-colors">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-heading tracking-tight flex items-center gap-3">
            <Activity className="text-cyan-600 dark:text-cyan-400 w-8 h-8" />
            COMMAND CENTER
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-mono text-xs mt-2 tracking-wide uppercase">
            System Status: <span className="text-emerald-500 dark:text-emerald-400">Operational</span> // Active Monitoring
          </p>
        </div>
        <button 
          onClick={() => onChangeView(ViewState.ADD_SUBSCRIPTION)}
          className="group flex items-center gap-2 bg-cyan-50 dark:bg-cyan-500/10 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/50 hover:border-cyan-400 px-5 py-2.5 rounded-lg transition-all shadow-sm dark:shadow-[0_0_15px_rgba(6,182,212,0.1)] dark:hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform" />
          <span className="font-mono text-sm font-bold tracking-wide">NEW PROTOCOL</span>
        </button>
      </header>

      {/* Stats Grid - HUD Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative overflow-hidden bg-white dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-white/10 p-6 rounded-2xl group hover:border-cyan-400/50 dark:hover:border-cyan-500/30 transition-all shadow-sm dark:shadow-none">
          <div className="absolute top-0 right-0 p-4 opacity-10 dark:opacity-20 group-hover:opacity-30 dark:group-hover:opacity-40 transition-opacity">
            <CreditCard className="w-16 h-16 text-cyan-500" />
          </div>
          <div className="relative z-10">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Monthly Burn Rate</div>
            <div className="text-4xl font-bold text-slate-900 dark:text-white font-heading flex items-baseline gap-1">
              <span className="text-cyan-600 dark:text-cyan-400 text-2xl">$</span>
              {totalMonthly.toFixed(2)}
            </div>
            <div className="mt-4 flex items-center gap-2 text-[10px] font-mono bg-slate-100 dark:bg-slate-800/50 w-fit px-2 py-1 rounded border border-slate-200 dark:border-white/5">
              <TrendingUp size={12} className="text-emerald-500 dark:text-emerald-400" />
              <span className="text-slate-600 dark:text-slate-300">OPTIMIZED</span>
            </div>
          </div>
          {/* Glow Effect (Dark Mode Only) */}
          <div className="hidden dark:block absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 opacity-50"></div>
        </div>

        <div className="relative overflow-hidden bg-white dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-white/10 p-6 rounded-2xl group hover:border-violet-400/50 dark:hover:border-violet-500/30 transition-all shadow-sm dark:shadow-none">
          <div className="absolute top-0 right-0 p-4 opacity-10 dark:opacity-20 group-hover:opacity-30 dark:group-hover:opacity-40 transition-opacity">
            <Shield className="w-16 h-16 text-violet-500" />
          </div>
          <div className="relative z-10">
             <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Active Protocols</div>
             <div className="text-4xl font-bold text-slate-900 dark:text-white font-heading">
               {subscriptions.length}
             </div>
             <div className="mt-4 text-[10px] font-mono text-slate-500 dark:text-slate-500">
               DATA INTEGRITY: 100%
             </div>
          </div>
           {/* Glow Effect */}
           <div className="hidden dark:block absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500/0 via-violet-500/50 to-violet-500/0 opacity-50"></div>
        </div>

        <div className="relative overflow-hidden bg-white dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-white/10 p-6 rounded-2xl group hover:border-fuchsia-400/50 dark:hover:border-fuchsia-500/30 transition-all shadow-sm dark:shadow-none">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100 dark:border-white/5">
            <Cpu className="w-4 h-4 text-fuchsia-500 dark:text-fuchsia-400 animate-pulse" />
            <span className="text-xs font-mono text-fuchsia-600 dark:text-fuchsia-400 uppercase tracking-wider">AI Analysis Core</span>
          </div>
          <div className="h-24 overflow-y-auto scrollbar-hide">
            {isLoadingInsight ? (
              <div className="font-mono text-xs text-slate-400 dark:text-slate-400 animate-pulse">
                > ANALYZING SPEND VECTORS...<br/>
                > CALCULATING EFFICIENCY...
              </div>
            ) : (
              <p className="font-mono text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="text-fuchsia-500 mr-2">></span>
                {aiInsight || "No data streams detected. Initiate subscriptions to begin analysis."}
              </p>
            )}
          </div>
           {/* Glow Effect */}
           <div className="hidden dark:block absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500/0 via-fuchsia-500/50 to-fuchsia-500/0 opacity-50"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spending Breakdown */}
        <div className="bg-white dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-2xl p-6 relative shadow-sm dark:shadow-none transition-colors">
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-slate-300 dark:border-white/20 rounded-tl-lg m-2"></div>
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-slate-300 dark:border-white/20 rounded-tr-lg m-2"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-slate-300 dark:border-white/20 rounded-bl-lg m-2"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-slate-300 dark:border-white/20 rounded-br-lg m-2"></div>

          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 font-mono uppercase tracking-widest mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
            Distribution Vectors
          </h3>
          <div className="h-64 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} style={{ filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))' }} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    boxShadow: '0 0 20px rgba(0,0,0,0.5)'
                  }}
                  itemStyle={{ color: '#fff', fontFamily: 'monospace', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {categoryData.map((entry, index) => (
              <div key={index} className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-2 py-1 rounded border border-slate-200 dark:border-white/5">
                <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                {entry.name}
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Renewals */}
        <div className="bg-white dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-2xl p-6 relative shadow-sm dark:shadow-none transition-colors">
           <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-slate-300 dark:border-white/20 rounded-tl-lg m-2"></div>
           <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-slate-300 dark:border-white/20 rounded-tr-lg m-2"></div>
           <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-slate-300 dark:border-white/20 rounded-bl-lg m-2"></div>
           <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-slate-300 dark:border-white/20 rounded-br-lg m-2"></div>

          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 font-mono uppercase tracking-widest mb-6 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
            Imminent Renewals
          </h3>
          <div className="space-y-3">
            {upcomingRenewals.map((sub, idx) => (
              <div key={sub.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/30 border border-slate-200 dark:border-white/5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all group hover:border-cyan-400/30 dark:hover:border-cyan-500/30">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white dark:bg-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-bold text-xs font-heading shadow-sm dark:shadow-[0_0_10px_rgba(0,0,0,0.3)] border border-slate-200 dark:border-white/5">
                    {sub.name[0]}
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white text-sm group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">{sub.name}</h4>
                    <p className="text-[10px] text-slate-500 font-mono uppercase">Due: {new Date(sub.nextRenewal).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white font-mono">${sub.cost}</p>
                  <div className="flex items-center justify-end gap-1 text-[10px] text-amber-600 dark:text-amber-400 font-mono bg-amber-50 dark:bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-400/20 mt-1">
                    <span>{Math.ceil((new Date(sub.nextRenewal).getTime() - new Date().getTime()) / (1000 * 3600 * 24))}d REMAINING</span>
                  </div>
                </div>
              </div>
            ))}
            {upcomingRenewals.length === 0 && (
              <div className="text-center py-12 text-slate-400 dark:text-slate-500 font-mono text-xs border border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/20">
                [NO IMMINENT THREATS DETECTED]
              </div>
            )}
          </div>
          <button 
            onClick={() => onChangeView(ViewState.SUBSCRIPTIONS)}
            className="w-full mt-6 py-3 text-xs text-slate-500 dark:text-slate-400 font-mono uppercase tracking-widest hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded transition-all"
          >
            [ ACCESS FULL REGISTRY ]
          </button>
        </div>
      </div>
    </div>
  );
};