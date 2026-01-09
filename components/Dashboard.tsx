
import React, { useState } from 'react';
import { LostItem, User, ItemStatus } from '../types';
import { mockDb } from '../services/mockDb';
import { CheckCircle, ChevronRight, MessageSquare, Trash2, LayoutDashboard, Sparkles } from 'lucide-react';

interface DashboardProps {
  user: User;
  items: LostItem[];
  refreshData: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, items, refreshData }) => {
  const userItems = items.filter(i => i.userId === user.id);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const handleMarkFound = (itemId: string) => {
    mockDb.updateItemStatus(itemId, ItemStatus.RETURNED);
    refreshData();
  };

  const handleDelete = (itemId: string) => {
    if (confirm("Delete this listing permanently?")) {
      mockDb.deleteItem(itemId);
      refreshData();
    }
  };

  const selectedItemResponses = selectedItemId ? mockDb.getResponses(selectedItemId) : [];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-5xl font-black text-slate-800 dark:text-slate-100">My Workspace</h2>
        <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">Keep track of your active searches and findings.</p>
      </header>

      {userItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-1 space-y-4">
            {userItems.map(item => (
              <button 
                key={item.id}
                onClick={() => setSelectedItemId(item.id)}
                className={`w-full text-left p-6 rounded-[2rem] transition-all border-2 ${
                  selectedItemId === item.id 
                  ? 'bg-white dark:bg-slate-800 border-emerald-500 shadow-2xl shadow-emerald-500/10' 
                  : 'bg-white/50 dark:bg-slate-900/50 border-transparent hover:border-emerald-200 dark:hover:border-emerald-800'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                    item.status === ItemStatus.LOST ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <h4 className="text-lg font-black text-slate-800 dark:text-slate-100 truncate">{item.name}</h4>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs font-bold text-slate-500">{mockDb.getResponses(item.id).length} responses</span>
                  <div className={`p-2 rounded-xl ${selectedItemId === item.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                    <ChevronRight size={16} strokeWidth={3} />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            {selectedItemId ? (
              <div className="glass p-8 md:p-12 rounded-[3.5rem] border-white dark:border-slate-800 sticky top-12 shadow-2xl shadow-slate-200 dark:shadow-none">
                {(() => {
                  const item = items.find(i => i.id === selectedItemId);
                  if (!item) return null;
                  return (
                    <>
                      <div className="flex flex-col md:flex-row gap-8 mb-10">
                        {item.imageUrl && (
                          <div className="relative group">
                            <img src={item.imageUrl} alt={item.name} className="w-full md:w-48 h-48 object-cover rounded-[2.5rem] shadow-xl" />
                            <div className="absolute inset-0 bg-emerald-600/10 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                            <div>
                              <h3 className="text-4xl font-black text-slate-800 dark:text-slate-100 leading-tight">{item.name}</h3>
                              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">{item.location} • {item.category}</p>
                            </div>
                            <div className="flex gap-3">
                              {item.status === ItemStatus.LOST && (
                                <button 
                                  onClick={() => handleMarkFound(item.id)}
                                  className="p-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                                  title="Mark as Returned"
                                >
                                  <CheckCircle size={22} strokeWidth={2.5} />
                                </button>
                              )}
                              <button 
                                onClick={() => handleDelete(item.id)}
                                className="p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                title="Delete Listing"
                              >
                                <Trash2 size={22} strokeWidth={2.5} />
                              </button>
                            </div>
                          </div>
                          <p className="mt-6 text-slate-600 dark:text-slate-300 text-base font-medium leading-relaxed">{item.description}</p>
                        </div>
                      </div>

                      <div className="space-y-8 pt-10 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xl font-black text-slate-800 dark:text-slate-100 flex items-center gap-3">
                            <MessageSquare size={22} className="text-emerald-500" />
                            Findings
                          </h4>
                          <div className="px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest">
                            {selectedItemResponses.length} reports
                          </div>
                        </div>

                        {selectedItemResponses.length > 0 ? (
                          <div className="grid grid-cols-1 gap-4">
                            {selectedItemResponses.map(resp => (
                              <div key={resp.id} className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] border border-white dark:border-slate-800 transition-all hover:border-emerald-200 dark:hover:border-emerald-800">
                                <div className="flex justify-between items-center mb-4">
                                  <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 bg-emerald-600 rounded-lg" />
                                    <span className="font-black text-sm dark:text-slate-200">{resp.responderName}</span>
                                  </div>
                                  <span className="text-[10px] font-bold text-slate-400">{new Date(resp.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-5">{resp.message}</p>
                                {resp.proofImageUrl && (
                                  <div className="relative group w-32 h-32 overflow-hidden rounded-2xl border-4 border-white dark:border-slate-800 shadow-md">
                                    <img src={resp.proofImageUrl} alt="Proof" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                                      <Sparkles size={20} className="text-white" />
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="py-16 text-center bg-slate-50 dark:bg-slate-900/20 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
                            <p className="text-slate-400 font-bold text-lg italic">Waiting for a finder...</p>
                            <p className="text-slate-400 text-xs mt-1">We'll alert you the moment someone makes a claim.</p>
                          </div>
                        )}
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center py-20 bg-emerald-50/30 dark:bg-slate-900/30 rounded-[3.5rem] border-2 border-dashed border-emerald-200/50 dark:border-emerald-900/30">
                <div className="w-20 h-20 rounded-[2rem] bg-white dark:bg-slate-800 flex items-center justify-center shadow-2xl mb-6">
                   <LayoutDashboard className="text-emerald-600/20" size={32} />
                </div>
                <h4 className="text-2xl font-black text-slate-700 dark:text-slate-200 italic">Target Acquired?</h4>
                <p className="text-slate-500 font-medium max-w-xs mt-2">Select a listing from the sidebar to inspect its current status.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center text-center space-y-8">
          <div className="w-32 h-32 bg-emerald-50 dark:bg-emerald-900/20 rounded-[3rem] flex items-center justify-center">
            <LayoutDashboard size={64} className="text-emerald-600/30" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-4xl font-black text-slate-800 dark:text-slate-100">Clean Slate</h3>
            <p className="text-slate-500 max-w-sm mt-3 text-lg font-medium">You haven't posted any lost items yet. Use the green button below to start.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
