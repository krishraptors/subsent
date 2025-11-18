import React, { useState } from 'react';
import { User } from '../types';
import { Mail, Lock, User as UserIcon, CheckCircle, AlertCircle, ArrowRight, ShieldCheck, Hexagon } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setIsLoading(true);

    try {
      // Validation
      if (!isLogin) {
        if (name.trim().length === 0) throw new Error("Identity verification failed: Name is required");
        if (password !== confirmPassword) throw new Error("Security Mismatch: Passwords do not match");
        if (password.length < 6) throw new Error("Security Policy: Password must be at least 6 characters");
      }

      if (isSupabaseConfigured && supabase) {
        if (isLogin) {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          if (data.user) {
            onLogin({
              id: data.user.id,
              name: data.user.user_metadata.name || email.split('@')[0],
              email: data.user.email || '',
            });
          }
        } else {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { name },
            },
          });
          if (error) throw error;
          setSuccessMessage("Access Protocol Initiated. Verify email to complete registration.");
          setIsLoading(false);
          return; // Stop here for signup to allow confirmation
        }
      } else {
        // MOCK MODE FALLBACK
        await new Promise(resolve => setTimeout(resolve, 1000)); // Sim delay
        const mockUser: User = {
          id: '123',
          name: isLogin ? 'Operative' : name,
          email: email,
        };
        onLogin(mockUser);
      }
    } catch (err: any) {
      setError(err.message || "Authentication Error");
    } finally {
      if (!successMessage) setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: window.location.origin,
          }
        });
        if (error) throw error;
        // The redirects happens automatically
      } else {
        // MOCK MODE FALLBACK
        await new Promise(resolve => setTimeout(resolve, 1500));
        onLogin({ id: 'g_123', name: 'Google User', email: 'user@gmail.com' });
        setIsLoading(false);
      }
    } catch (err: any) {
      setError(err.message || "OAuth Protocol Failed");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-5 dark:opacity-20 pointer-events-none"></div>
      
      {/* Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-500/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-violet-500/10 dark:bg-violet-500/20 rounded-full blur-[120px] animate-pulse-slow delay-75"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden relative transition-all">
          {/* Decorative Top Bar */}
          <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500"></div>
          
          <div className="p-8 pt-10">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 mb-6 shadow-lg dark:shadow-[0_0_20px_rgba(34,211,238,0.15)] group transition-colors">
                <Hexagon className="w-8 h-8 text-cyan-600 dark:text-cyan-400 group-hover:rotate-90 transition-transform duration-500" strokeWidth={1.5} />
              </div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 font-heading tracking-tight">SubSentry<span className="text-cyan-500 dark:text-cyan-400">.AI</span></h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm tracking-wide uppercase">
                {isLogin ? 'Secure Terminal Access' : 'New Operative Registration'}
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm rounded-xl flex items-start gap-3 backdrop-blur-md animate-fade-in">
                <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                <span className="font-mono">{error}</span>
              </div>
            )}

            {successMessage && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm rounded-xl flex items-start gap-3 backdrop-blur-md animate-fade-in">
                <CheckCircle size={18} className="mt-0.5 flex-shrink-0" />
                <span className="font-mono">{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div className="group relative">
                  <UserIcon className="absolute left-4 top-4 text-slate-400 dark:text-slate-500 w-5 h-5 transition-colors group-focus-within:text-cyan-500 dark:group-focus-within:text-cyan-400" />
                  <input
                    type="text"
                    placeholder="IDENTIFIER // NAME"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={!isLogin}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500/50 outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-600 font-mono text-sm"
                  />
                </div>
              )}
              
              <div className="group relative">
                <Mail className="absolute left-4 top-4 text-slate-400 dark:text-slate-500 w-5 h-5 transition-colors group-focus-within:text-cyan-500 dark:group-focus-within:text-cyan-400" />
                <input
                  type="email"
                  placeholder="COMMS // EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500/50 outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-600 font-mono text-sm"
                />
              </div>

              <div className="group relative">
                <Lock className="absolute left-4 top-4 text-slate-400 dark:text-slate-500 w-5 h-5 transition-colors group-focus-within:text-cyan-500 dark:group-focus-within:text-cyan-400" />
                <input
                  type="password"
                  placeholder="SECURITY KEY // PASSWORD"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500/50 outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-600 font-mono text-sm"
                />
              </div>

              {!isLogin && (
                <div className="group relative">
                  <ShieldCheck className="absolute left-4 top-4 text-slate-400 dark:text-slate-500 w-5 h-5 transition-colors group-focus-within:text-cyan-500 dark:group-focus-within:text-cyan-400" />
                  <input
                    type="password"
                    placeholder="CONFIRM KEY"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required={!isLogin}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500/50 outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-600 font-mono text-sm"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-cyan-50 font-bold py-4 rounded-xl transition-all shadow-lg dark:shadow-[0_0_20px_rgba(255,255,255,0.1)] dark:hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] active:scale-[0.98] flex items-center justify-center gap-2 mt-4 font-heading uppercase tracking-widest text-sm"
              >
                {isLoading ? 'PROCESSING...' : (
                  <>
                    {isLogin ? 'INITIATE LOGIN' : 'REGISTER PROTOCOL'}
                    {!isLoading && <ArrowRight size={18} />}
                  </>
                )}
              </button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="flex-grow h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent"></div>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-mono uppercase tracking-widest">Alternate Access</span>
              <div className="flex-grow h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent"></div>
            </div>

            <button 
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 font-medium py-3.5 rounded-xl transition-all flex items-center justify-center gap-3 hover:border-slate-300 dark:hover:border-white/20 group shadow-sm"
            >
              <svg className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span className="font-mono text-sm">CONTINUE WITH GOOGLE</span>
            </button>

            <p className="mt-8 text-center text-xs font-mono text-slate-500 dark:text-slate-500">
              {isLogin ? "NO CREDENTIALS?" : "ALREADY VERIFIED?"}
              <button 
                onClick={() => { setIsLogin(!isLogin); setError(null); }}
                className="ml-2 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 hover:underline focus:outline-none uppercase tracking-wide font-bold"
              >
                {isLogin ? 'CREATE IDENTITY' : 'ACCESS LOGIN'}
              </button>
            </p>
          </div>
        </div>
        
        <div className="mt-6 text-center">
            <p className="text-[10px] text-slate-500 dark:text-slate-600 font-mono uppercase tracking-[0.2em]">
                Secured by SubSentry Core v2.5
            </p>
        </div>
      </div>
    </div>
  );
};