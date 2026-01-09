
import React, { useState } from 'react';
import { CAMPUS_DOMAIN, UNIVERSITY_NAME } from '../constants';
import { Mail, Lock, ShieldCheck, ArrowRight, User as UserIcon, GraduationCap, Briefcase } from 'lucide-react';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.endsWith(`@${CAMPUS_DOMAIN}`)) {
      setError(`Only ${CAMPUS_DOMAIN} emails are permitted access.`);
      return;
    }
    
    const isAdmin = email.startsWith('admin');
    const name = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
    
    onLogin({
      id: isAdmin ? 'admin-1' : `user-${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      isAdmin
    });
  };

  const quickLogins = [
    { name: 'Alex', role: 'Student', email: `alex@${CAMPUS_DOMAIN}`, icon: GraduationCap },
    { name: 'Sarah', role: 'Staff', email: `sarah@${CAMPUS_DOMAIN}`, icon: Briefcase },
    { name: 'Admin', role: 'Control', email: `admin@${CAMPUS_DOMAIN}`, icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 overflow-hidden relative">
      {/* Decorative Blobs */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-emerald-200/40 dark:bg-emerald-900/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-emerald-300/30 dark:bg-emerald-800/10 rounded-full blur-3xl" />

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-5 gap-8 items-center relative z-10">
        {/* Left: Branding & Stats (2 columns) */}
        <div className="lg:col-span-2 hidden lg:block space-y-12">
          <div className="w-20 h-20 bg-emerald-600 rounded-[2rem] flex items-center justify-center text-white font-bold text-4xl shadow-2xl shadow-emerald-500/30">
            U
          </div>
          <div className="space-y-6">
            <h1 className="text-6xl font-black text-slate-900 dark:text-white leading-[1.1]">
              Lost. <br />
              <span className="text-emerald-600">Found.</span> <br />
              Simplified.
            </h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              The exclusive network for {UNIVERSITY_NAME} to track and recover essentials effortlessly.
            </p>
          </div>
          <div className="flex flex-wrap gap-8">
            <Stat label="Active Items" value="1.2k+" />
            <Stat label="Saved Today" value="42" />
          </div>
        </div>

        {/* Right: Login Form & Quick Access (3 columns) */}
        <div className="lg:col-span-3 glass p-8 md:p-12 rounded-[3.5rem] shadow-2xl border-white/50 dark:border-slate-800/50">
          <div className="mb-10">
            <h2 className="text-4xl font-black text-slate-800 dark:text-slate-100">Sign In</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Enter your campus credentials or use quick access.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Manual Login */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email"
                    required
                    placeholder={`name@${CAMPUS_DOMAIN}`}
                    className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all dark:text-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all dark:text-white"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-center gap-3 text-red-600 dark:text-red-400 text-sm font-medium">
                   <ShieldCheck size={18} />
                   {error}
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-3xl shadow-xl shadow-emerald-200 dark:shadow-none transition-all flex items-center justify-center gap-2 group"
              >
                Continue
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Quick Access */}
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Quick Access</label>
              <div className="grid grid-cols-1 gap-3">
                {quickLogins.map((profile) => (
                  <button
                    key={profile.email}
                    onClick={() => {
                      setEmail(profile.email);
                      setPassword('password123');
                      onLogin({
                        id: profile.role === 'Control' ? 'admin-1' : `user-${Math.random().toString(36).substr(2, 9)}`,
                        name: profile.name,
                        email: profile.email,
                        isAdmin: profile.role === 'Control'
                      });
                    }}
                    className="flex items-center gap-4 p-4 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800 rounded-[1.5rem] transition-all group text-left"
                  >
                    <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm group-hover:scale-110 transition-transform">
                      <profile.icon size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-100">{profile.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{profile.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Stat: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div>
    <p className="text-4xl font-black text-slate-900 dark:text-slate-100">{value}</p>
    <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">{label}</p>
  </div>
);

export default Auth;
