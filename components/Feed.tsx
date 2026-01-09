
import React, { useState, useMemo } from 'react';
import { Filter, Search as SearchIcon, MapPin, Calendar, MessageCircle, AlertCircle } from 'lucide-react';
import { LostItem, Category, ItemStatus } from '../types';
import { CATEGORY_ICONS, UNIVERSITY_NAME } from '../constants';

interface FeedProps {
  items: LostItem[];
  onRespond: (item: LostItem) => void;
}

const Feed: React.FC<FeedProps> = ({ items, onRespond }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');

  const filteredItems = useMemo(() => {
    return items
      .filter(item => item.status === ItemStatus.LOST)
      .filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(item => selectedCategory === 'All' || item.category === selectedCategory)
      .sort((a, b) => {
        if (sortBy === 'newest') return b.createdAt - a.createdAt;
        return a.createdAt - b.createdAt;
      });
  }, [items, searchTerm, selectedCategory, sortBy]);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-5xl font-black text-slate-800 dark:text-slate-100">Market Feed</h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 font-medium tracking-tight">Real-time updates from {UNIVERSITY_NAME}.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-black hover:border-emerald-500 transition-all shadow-sm">
             <Filter size={18} className="text-emerald-600" />
             <span>Refine</span>
           </button>
        </div>
      </header>

      {/* Search & Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative group">
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="What's missing?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-6 py-5 glass rounded-3xl focus:ring-4 focus:ring-emerald-500/20 border-transparent focus:border-emerald-500 outline-none transition-all dark:text-slate-100 font-bold placeholder:text-slate-400"
          />
        </div>
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as any)}
          className="px-6 py-5 glass rounded-3xl focus:ring-4 focus:ring-emerald-500/20 border-transparent focus:border-emerald-500 outline-none cursor-pointer dark:text-slate-100 font-bold"
        >
          <option value="All">Everything</option>
          {Object.values(Category).map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-6 py-5 glass rounded-3xl focus:ring-4 focus:ring-emerald-500/20 border-transparent focus:border-emerald-500 outline-none cursor-pointer dark:text-slate-100 font-bold"
        >
          <option value="newest">Recent First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Feed Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <ItemCard key={item.id} item={item} onRespond={() => onRespond(item)} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-6">
            <AlertCircle className="text-emerald-600/30" size={48} />
          </div>
          <h3 className="text-3xl font-black text-slate-800 dark:text-slate-200">Silence in the feed.</h3>
          <p className="text-slate-500 max-w-sm mt-3 text-lg font-medium">Try adjusting your filters or search terms to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
};

const ItemCard: React.FC<{ item: LostItem, onRespond: () => void }> = ({ item, onRespond }) => {
  const Icon = CATEGORY_ICONS[item.category];
  
  return (
    <div className="group glass rounded-[2.5rem] overflow-hidden hover:shadow-3xl hover:shadow-emerald-500/10 transition-all duration-500 border border-white dark:border-slate-800/50 flex flex-col relative">
      <div className="relative h-56 bg-emerald-100/50 dark:bg-emerald-900/20 overflow-hidden">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon size={64} className="text-emerald-600/20" />
          </div>
        )}
        <div className="absolute top-5 left-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 shadow-xl">
          <Icon size={16} className="text-emerald-600" />
          <span className="text-[10px] font-black text-slate-800 dark:text-slate-100 uppercase tracking-[0.2em]">{item.category}</span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col space-y-4">
        <div>
          <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 leading-tight group-hover:text-emerald-600 transition-colors">{item.name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-2 mt-2">{item.description}</p>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-bold">
            <MapPin size={14} className="text-emerald-500" />
            <span>{item.location}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-bold">
            <Calendar size={14} className="text-emerald-500" />
            <span>Lost {new Date(item.dateLost).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-[10px] font-black text-white">
               {item.userName.charAt(0)}
             </div>
             <span className="text-xs font-black text-slate-800 dark:text-slate-400">{item.userName}</span>
          </div>
          <button 
            onClick={onRespond}
            className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-2xl text-xs font-black hover:bg-emerald-700 hover:scale-105 transition-all shadow-lg shadow-emerald-200 dark:shadow-none"
          >
            I Found It
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feed;
