
import React, { useState, useRef } from 'react';
import { X, Camera, Sparkles, Send, Loader2 } from 'lucide-react';
import { Category, LostItem, User } from '../types';
import { geminiService } from '../services/geminiService';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<LostItem, 'id' | 'userId' | 'userName' | 'status' | 'createdAt'>) => void;
  currentUser: User;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onSubmit, currentUser }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: Category.OTHER,
    description: '',
    location: '',
    dateLost: new Date().toISOString().split('T')[0],
    contactEmail: currentUser.email,
    contactPhone: '',
    imageUrl: ''
  });
  const [isEnhancing, setIsEnhancing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleEnhance = async () => {
    if (!formData.name || !formData.description) return;
    setIsEnhancing(true);
    const enhanced = await geminiService.enhanceDescription(formData.name, formData.description);
    setFormData(prev => ({ ...prev, description: enhanced }));
    setIsEnhancing(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[3.5rem] shadow-3xl p-8 md:p-12 relative border-white dark:border-slate-800">
        <button onClick={onClose} className="absolute top-8 right-8 p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all dark:text-slate-300">
          <X size={24} strokeWidth={3} />
        </button>

        <header className="mb-10">
          <h2 className="text-4xl font-black text-slate-800 dark:text-slate-100">Post Report</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Broadcast your missing item to the campus.</p>
        </header>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 dark:text-slate-500 ml-1 uppercase tracking-widest">Item Name</label>
              <input 
                required
                className="w-full px-6 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold"
                placeholder="What's gone?"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 dark:text-slate-500 ml-1 uppercase tracking-widest">Category</label>
              <select 
                className="w-full px-6 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold cursor-pointer"
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as Category }))}
              >
                {Object.values(Category).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Description</label>
              <button 
                type="button"
                onClick={handleEnhance}
                disabled={isEnhancing || !formData.description}
                className="text-xs font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-2 hover:underline disabled:opacity-50"
              >
                {isEnhancing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                Refine with AI
              </button>
            </div>
            <textarea 
              required
              rows={3}
              className="w-full px-6 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all dark:text-white resize-none font-medium"
              placeholder="Be specific about markings or details..."
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 dark:text-slate-500 ml-1 uppercase tracking-widest">Last Location</label>
              <input 
                required
                className="w-full px-6 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold"
                placeholder="e.g. West Gym"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 dark:text-slate-500 ml-1 uppercase tracking-widest">Date Lost</label>
              <input 
                type="date"
                required
                className="w-full px-6 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold"
                value={formData.dateLost}
                onChange={(e) => setFormData(prev => ({ ...prev, dateLost: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-4">
             <label className="text-xs font-black text-slate-400 dark:text-slate-500 ml-1 uppercase tracking-widest">Visual Reference</label>
             <div 
              onClick={() => fileInputRef.current?.click()}
              className="h-44 border-4 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-emerald-500 transition-all bg-slate-50/50 dark:bg-slate-900/50 group"
             >
                {formData.imageUrl ? (
                  <img src={formData.imageUrl} className="w-full h-full object-cover rounded-[2rem]" alt="Preview" />
                ) : (
                  <>
                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Camera size={32} className="text-emerald-600" />
                    </div>
                    <p className="text-sm font-bold text-slate-500">Attach photo</p>
                  </>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
             </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row gap-4">
            <button type="button" onClick={onClose} className="flex-1 px-8 py-5 bg-slate-100 dark:bg-slate-800 dark:text-slate-300 rounded-[1.5rem] font-black hover:bg-slate-200 transition-all">
              Abort
            </button>
            <button type="submit" className="flex-[2] px-8 py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black shadow-2xl shadow-emerald-500/30 dark:shadow-none hover:bg-emerald-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
              <Send size={20} strokeWidth={3} />
              Publish Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ResponseModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: LostItem | null;
  onSubmit: (message: string, proofImageUrl?: string) => void;
  currentUser: User;
}

export const ResponseModal: React.FC<ResponseModalProps> = ({ isOpen, onClose, item, onSubmit, currentUser }) => {
  const [message, setMessage] = useState('');
  const [proofImageUrl, setProofImageUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matchResult, setMatchResult] = useState<{ score: number, reason: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !item) return null;

  const handleAnalyze = async () => {
    if (!message) return;
    setIsAnalyzing(true);
    const result = await geminiService.checkMatch(item.description, message);
    setMatchResult({ score: result.matchScore, reason: result.reasoning });
    setIsAnalyzing(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass w-full max-w-xl rounded-[3.5rem] shadow-3xl p-8 md:p-12 relative border-white dark:border-slate-800">
        <button onClick={onClose} className="absolute top-8 right-8 p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all dark:text-slate-300">
          <X size={24} strokeWidth={3} />
        </button>

        <header className="mb-8">
          <h2 className="text-4xl font-black text-slate-800 dark:text-slate-100 italic">Eureka!</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Claim for "{item.name}"</p>
        </header>

        <div className="space-y-8">
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
               <label className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Notes for Owner</label>
               <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !message}
                  className="text-xs font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-2 hover:underline disabled:opacity-50"
                >
                  {isAnalyzing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                  Verify Match
                </button>
            </div>
            <textarea 
              required
              rows={4}
              className="w-full px-6 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all dark:text-white resize-none font-medium"
              placeholder="Where is the item currently?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {matchResult && (
            <div className={`p-6 rounded-[1.5rem] border-2 animate-in zoom-in-95 duration-300 ${
              matchResult.score > 70 ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <Sparkles size={18} />
                <p className="font-black text-sm uppercase tracking-widest">Confidence: {matchResult.score}%</p>
              </div>
              <p className="text-sm font-medium opacity-90">{matchResult.reason}</p>
            </div>
          )}

          <div className="space-y-4">
             <label className="text-xs font-black text-slate-400 dark:text-slate-500 ml-1 uppercase tracking-widest">Proof Photo</label>
             <div 
              onClick={() => fileInputRef.current?.click()}
              className="h-36 border-4 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-emerald-500 transition-all bg-slate-50/50 dark:bg-slate-900/50"
             >
                {proofImageUrl ? (
                   <img src={proofImageUrl} className="w-full h-full object-cover rounded-[2rem]" alt="Proof" />
                ) : (
                  <>
                    <Camera size={24} className="text-slate-400" />
                    <p className="text-xs font-bold text-slate-400">Add Image</p>
                  </>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
             </div>
          </div>

          <div className="pt-4">
             <button 
              onClick={() => onSubmit(message, proofImageUrl)}
              className="w-full px-8 py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black shadow-2xl shadow-emerald-500/30 dark:shadow-none hover:bg-emerald-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
            >
              Confirm Finding
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
