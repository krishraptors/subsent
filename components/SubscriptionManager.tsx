import React, { useState, useEffect } from 'react';
import { Subscription, ViewState, CATEGORIES } from '../types';
import { Calendar, DollarSign, Tag, ArrowLeft, Trash2, Search, Edit2, Check, X, Database, Plus } from 'lucide-react';

interface SubscriptionManagerProps {
  subscriptions: Subscription[];
  onAdd: (sub: Subscription) => void;
  onUpdate: (sub: Subscription) => void;
  onDelete: (id: string) => void;
  onEdit: (sub: Subscription) => void;
  view: ViewState;
  editingSubscription: Subscription | null;
  onChangeView: (view: ViewState) => void;
}

export const SubscriptionManager: React.FC<SubscriptionManagerProps> = ({ 
  subscriptions, 
  onAdd,
  onUpdate,
  onDelete,
  onEdit,
  view,
  editingSubscription,
  onChangeView
}) => {
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    category: CATEGORIES[0],
    billingCycle: 'Monthly',
    nextRenewal: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (editingSubscription && view === ViewState.EDIT_SUBSCRIPTION) {
      setFormData({
        name: editingSubscription.name,
        cost: editingSubscription.cost.toString(),
        category: editingSubscription.category,
        billingCycle: editingSubscription.billingCycle,
        nextRenewal: editingSubscription.nextRenewal
      });
    } else if (view === ViewState.ADD_SUBSCRIPTION) {
      setFormData({
        name: '',
        cost: '',
        category: CATEGORIES[0],
        billingCycle: 'Monthly',
        nextRenewal: new Date().toISOString().split('T')[0]
      });
    }
  }, [editingSubscription, view]);

  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (view === ViewState.EDIT_SUBSCRIPTION && editingSubscription) {
      const updatedSub: Subscription = {
        ...editingSubscription,
        name: formData.name,
        cost: parseFloat(formData.cost),
        billingCycle: formData.billingCycle as any,
        category: formData.category,
        nextRenewal: formData.nextRenewal,
      };
      onUpdate(updatedSub);
    } else {
      const newSub: Subscription = {
        id: Date.now().toString(),
        name: formData.name,
        cost: parseFloat(formData.cost),
        currency: 'USD',
        billingCycle: formData.billingCycle as any,
        category: formData.category,
        nextRenewal: formData.nextRenewal,
      };
      onAdd(newSub);
    }
    
    setFormData({
      name: '',
      cost: '',
      category: CATEGORIES[0],
      billingCycle: 'Monthly',
      nextRenewal: new Date().toISOString().split('T')[0]
    });
  };

  const filteredSubs = subscriptions.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (view === ViewState.ADD_SUBSCRIPTION || view === ViewState.EDIT_SUBSCRIPTION) {
    const isEdit = view === ViewState.EDIT_SUBSCRIPTION;
    return (
      <div className="max-w-2xl mx-auto animate-fade-in">
        <button 
          onClick={() => onChangeView(ViewState.SUBSCRIPTIONS)}
          className="group flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-8 transition-colors font-mono text-sm uppercase tracking-wider"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Return to Index
        </button>
        
        <div className="bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-3xl shadow-lg dark:shadow-2xl border border-slate-200 dark:border-white/10 p-10 relative overflow-hidden transition-colors">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-violet-500 to-cyan-500"></div>
          
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 font-heading">
            {isEdit ? 'Modify Protocol' : 'Initialize Protocol'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 font-mono text-xs uppercase tracking-wide">
            {isEdit ? 'System ID: ' + editingSubscription?.id : 'New Entry sequence initiated'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-3">Service Identifier</label>
              <input
                type="text"
                required
                placeholder="e.g. Netflix, AWS, Azure"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500 outline-none text-slate-900 dark:text-white transition-all placeholder:text-slate-400 dark:placeholder:text-slate-700 font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-3">Resource Cost</label>
                <div className="relative group">
                  <DollarSign className="absolute left-4 top-4 text-slate-400 dark:text-slate-500 w-5 h-5 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={formData.cost}
                    onChange={(e) => setFormData({...formData, cost: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500 outline-none text-slate-900 dark:text-white transition-all font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-3">Billing Cycle</label>
                <div className="relative">
                  <select
                    value={formData.billingCycle}
                    onChange={(e) => setFormData({...formData, billingCycle: e.target.value})}
                    className="w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500 outline-none text-slate-900 dark:text-white transition-all appearance-none font-mono"
                  >
                    <option>Monthly</option>
                    <option>Yearly</option>
                    <option>Weekly</option>
                  </select>
                  <div className="absolute right-4 top-4 pointer-events-none text-slate-500">▼</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-3">Classification</label>
                <div className="relative group">
                  <Tag className="absolute left-4 top-4 text-slate-400 dark:text-slate-500 w-5 h-5 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500 outline-none text-slate-900 dark:text-white appearance-none transition-all font-mono"
                  >
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-3">Next Trigger</label>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-4 text-slate-400 dark:text-slate-500 w-5 h-5 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="date"
                    required
                    value={formData.nextRenewal}
                    onChange={(e) => setFormData({...formData, nextRenewal: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500 outline-none text-slate-900 dark:text-white transition-all font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => onChangeView(ViewState.SUBSCRIPTIONS)}
                className="flex-1 bg-transparent border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-bold py-4 rounded-xl transition-all uppercase tracking-widest text-xs"
              >
                Abort
              </button>
              <button
                type="submit"
                className="flex-1 bg-cyan-600 dark:bg-cyan-500 hover:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-black font-bold py-4 rounded-xl transition-all shadow-lg dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] uppercase tracking-widest text-xs"
              >
                {isEdit ? 'Update Protocol' : 'Execute Entry'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-slate-200 dark:border-white/5 pb-6 transition-colors">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-heading tracking-tight flex items-center gap-3">
             <Database className="text-violet-600 dark:text-violet-500 w-8 h-8" />
             DATA REGISTRY
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-mono text-xs mt-2 tracking-wide uppercase">
            <span className="text-cyan-600 dark:text-cyan-400">{subscriptions.length}</span> records found in database
          </p>
        </div>
        
        <div className="flex gap-4 w-full sm:w-auto">
          <div className="relative flex-grow sm:flex-grow-0 group">
            <Search className="absolute left-3 top-3 text-slate-400 dark:text-slate-500 w-4 h-4 group-focus-within:text-cyan-600 dark:group-focus-within:text-cyan-400 transition-colors" />
            <input 
              type="text" 
              placeholder="QUERY DATABASE..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-lg bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500 outline-none text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-600 text-sm font-mono transition-all"
            />
          </div>
          <button 
            onClick={() => onChangeView(ViewState.ADD_SUBSCRIPTION)}
            className="bg-cyan-600 dark:bg-cyan-500 hover:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 px-6 py-2.5 rounded-lg transition-all shadow-md dark:shadow-[0_0_15px_rgba(6,182,212,0.2)] font-bold text-sm font-mono tracking-wider flex items-center gap-2"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">INJECT</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden relative transition-colors shadow-sm dark:shadow-none">
        {/* Decor corners */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500/50"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500/50"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500/50"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500/50"></div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/5">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-cyan-600 dark:text-cyan-500 uppercase tracking-[0.15em] font-mono">Entity</th>
                <th className="px-6 py-4 text-[10px] font-bold text-cyan-600 dark:text-cyan-500 uppercase tracking-[0.15em] font-mono">Load</th>
                <th className="px-6 py-4 text-[10px] font-bold text-cyan-600 dark:text-cyan-500 uppercase tracking-[0.15em] font-mono">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-cyan-600 dark:text-cyan-500 uppercase tracking-[0.15em] font-mono">Next Event</th>
                <th className="px-6 py-4 text-[10px] font-bold text-cyan-600 dark:text-cyan-500 uppercase tracking-[0.15em] font-mono text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/5">
              {filteredSubs.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-bold text-xs font-heading border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                        {sub.name[0].toUpperCase()}
                      </div>
                      <span className="font-medium text-slate-900 dark:text-white font-heading tracking-wide">{sub.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-mono text-sm">
                    ${sub.cost.toFixed(2)} <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase">/{sub.billingCycle === 'Monthly' ? 'mo' : 'yr'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wide bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/5">
                      {sub.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400 text-xs font-mono">
                    {new Date(sub.nextRenewal).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onEdit(sub)}
                        className="p-2 text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 rounded transition-colors"
                        title="Modify"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => onDelete(sub.id)}
                        className="p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded transition-colors"
                        title="Purge"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSubs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-slate-500 font-mono text-xs">
                    > SEARCH YIELDED 0 RESULTS_
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};