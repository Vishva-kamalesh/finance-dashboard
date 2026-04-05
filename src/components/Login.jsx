import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, Shield, CreditCard, FileText, ChevronRight, Moon, Sun, Sparkles, Zap, Smartphone } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call with a premium delay
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'user@gmail.com' && password === 'user@123') {
        onLogin();
      } else {
        alert('Authentication failed. Check your Quantum Key.');
      }
    }, 2000);
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-4 lg:p-8 relative font-sans transition-colors duration-700 bg-cover bg-center overflow-y-auto"
      style={{ backgroundImage: 'url("/Background.png")' }}
    >
      {/* Light Overlay for readability and premium feel */}
      <div className="absolute inset-0 bg-white/40 dark:bg-[#020617]/40 backdrop-blur-[2px] transition-colors" />

      {/* --- ANTIGRAVITY DYNAMIC BACKGROUND ELEMENTS --- */}
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-blue-500/10 dark:bg-indigo-500/15 rounded-full blur-[150px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-purple-500/10 dark:bg-fuchsia-500/15 rounded-full blur-[180px] animate-pulse pointer-events-none duration-[7000ms]" />
      
      {/* Floating Orbital Elements */}
      <div className="absolute top-[10%] right-[10%] animate-[bounce_6s_infinite] opacity-50 dark:opacity-70 group hidden lg:block">
        <div className="w-20 h-20 bg-white/40 dark:bg-indigo-950/20 backdrop-blur-3xl rounded-[28px] border border-white/50 dark:border-indigo-500/20 shadow-2xl flex items-center justify-center transform rotate-12 relative overflow-hidden group-hover:scale-110 transition-transform">
           <Zap className="text-indigo-600 dark:text-indigo-400" size={28} />
        </div>
      </div>

      <div className="absolute bottom-[10%] left-[8%] animate-[bounce_8s_infinite] opacity-50 dark:opacity-70 group hidden lg:block">
        <div className="w-16 h-16 bg-white/40 dark:bg-purple-950/20 backdrop-blur-3xl rounded-[24px] border border-white/50 dark:border-purple-500/20 shadow-2xl flex items-center justify-center transform -rotate-12 group-hover:scale-110 transition-transform">
           <Smartphone className="text-purple-600 dark:text-purple-400" size={24} />
        </div>
      </div>

      {/* --- MAIN INTERFACE SECTION --- */}
      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* LEFT COMPONENT: BRAND & HOLOGRAPHIC MOCKUP */}
        <div className="w-full lg:w-1/2 space-y-8 lg:pr-12 text-center lg:text-left">
          <div className="space-y-8">
            {/* Holographic Logo */}
            <div className="flex items-center justify-center lg:justify-start gap-4 group cursor-default">
              <div className="relative w-14 h-14 bg-[#5D5FEF] rounded-[20px] flex items-center justify-center text-white font-black text-3xl shadow-2xl shadow-indigo-300 dark:shadow-indigo-900/50 transform group-hover:rotate-6 transition-transform">
                <div className="absolute inset-0 bg-white/20 rounded-inherit opacity-0 group-hover:opacity-100 transition-opacity" />
                FF
              </div>
              <div className="space-y-0 text-left">
                 <span className="block font-black text-3xl text-slate-800 dark:text-white tracking-tighter transition-colors leading-none">FINFLOW</span>
                 <span className="block text-indigo-500 font-bold text-[10px] tracking-[0.3em] uppercase mt-1">Future Intelligence</span>
              </div>
            </div>

            {/* Premium Headers */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-8xl font-black text-[#1E293B] dark:text-white tracking-tighter lg:leading-[0.8] leading-[1]">
                Sign <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-indigo-400 dark:to-fuchsia-400 drop-shadow-sm">In</span>
              </h1>
              <p className="text-[#64748B] dark:text-slate-400 text-lg lg:text-xl font-medium tracking-tight max-w-sm mx-auto lg:mx-0 leading-tight">
                Unlock your potential. <br className="hidden lg:block"/> Elevate your experience.
              </p>
            </div>
          </div>

          {/* Holographic Dash Mockup (Slightly smaller) */}
          <div className="relative group max-w-lg lg:block hidden animate-fade-in delay-300 transition-all">
            <div className="absolute -inset-10 bg-indigo-500/20 dark:bg-indigo-600/10 blur-[100px] rounded-full opacity-50" />
            <div 
              className="relative bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl border border-white/80 dark:border-slate-800 rounded-[40px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] overflow-hidden transform group-hover:translate-x-1 transition-all duration-1000 h-80 bg-cover bg-center"
              style={{ backgroundImage: 'url("/Background.png")' }}
            >
              {/* Optional: Dark gradient overlay for extreme glossiness */}
              <div className="absolute inset-0 bg-white/10 dark:bg-black/20" />
            </div>

            {/* NEON CREDENTIALS DISPLAY (Slightly smaller) */}
            <div className="absolute top-1/2 -right-6 transform translate-y-[-50%] bg-[#5D5FEF] dark:bg-indigo-600 text-white p-6 rounded-[32px] shadow-[0_24px_48px_-10px_rgba(93,95,239,0.5)] border-2 border-white/20 dark:border-indigo-400/30 backdrop-blur-xl z-20 hover:scale-105 transition-all duration-500 group-hover:rotate-1">
               <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 bg-white/20 rounded-lg">
                      <Shield size={16} strokeWidth={2.5} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-100">Sync Access</span>
               </div>
               <div className="space-y-2">
                  <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-indigo-200 tracking-wider">Identificator</span>
                      <p className="text-base font-bold">user@gmail.com</p>
                  </div>
                  <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-bold text-indigo-200 tracking-wider">Secure Key</span>
                      <p className="text-base font-bold">user@123</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* RIGHT COMPONENT: LOGIN HUB */}
        <div className="w-full lg:w-[420px] relative my-4 lg:my-0">
          {/* Enhanced Dark Glow Behind Card */}
          <div className="absolute inset-0 bg-indigo-600/10 dark:bg-indigo-500/15 blur-[100px] rounded-full" />
          
          <div className="bg-white/95 dark:bg-[#020617]/85 backdrop-blur-[60px] rounded-[56px] p-8 lg:p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] border border-white/60 dark:border-white/10 transition-all duration-700 animate-fade-in relative z-10 overflow-hidden ring-1 ring-black/[0.03] dark:ring-white/[0.05]">
            
            {/* Background Texture for Card - Premium Dark Texture */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/[0.07] dark:bg-indigo-400/[0.08] rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

            <div className="space-y-6 relative">
              <div className="space-y-2">
                 <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight leading-tight transition-colors">Welcome <span className="text-indigo-600 dark:text-indigo-400">Back.</span></h2>
                 <p className="text-slate-400 dark:text-slate-500 font-bold tracking-tight text-[11px] uppercase tracking-[0.1em] opacity-80">Quantum sync protocol active</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-4">
                  {/* Neon Email Field */}
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-7 flex items-center pointer-events-none group-focus-within:text-indigo-500 text-slate-400 dark:text-slate-500 transition-colors">
                      <Mail size={22} strokeWidth={2.5} />
                    </div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-16 pr-7 py-4 bg-slate-50/50 dark:bg-indigo-950/20 border border-slate-200/60 dark:border-white/10 rounded-[28px] outline-none focus:bg-white dark:focus:bg-indigo-900/30 focus:ring-8 focus:ring-indigo-500/5 dark:focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-slate-800 dark:text-white font-bold text-lg placeholder:text-slate-300 dark:placeholder:text-slate-600 shadow-sm"
                    />
                  </div>

                  {/* Neon Password Field */}
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-7 flex items-center pointer-events-none group-focus-within:text-indigo-500 text-slate-400 dark:text-slate-500 transition-colors">
                      <Lock size={22} strokeWidth={2.5} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Secure Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-16 pr-16 py-4 bg-slate-50/50 dark:bg-indigo-950/20 border border-slate-200/60 dark:border-white/10 rounded-[28px] outline-none focus:bg-white dark:focus:bg-indigo-900/30 focus:ring-8 focus:ring-indigo-500/5 dark:focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-slate-800 dark:text-white font-bold text-lg placeholder:text-slate-300 dark:placeholder:text-slate-600 shadow-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-7 flex items-center text-slate-400 hover:text-indigo-500 transition-colors focus:outline-none"
                    >
                      {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end pr-2">
                  <button type="button" className="text-xs font-black text-indigo-500 hover:text-indigo-400 decoration-indigo-500/30 underline decoration-2 underline-offset-4 transition-all uppercase tracking-tighter">
                    Forgot Key?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full group relative py-5 px-10 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-black rounded-[30px] shadow-2xl shadow-indigo-300 dark:shadow-indigo-900/50 transition-all transform active:scale-95 flex items-center justify-center overflow-hidden disabled:opacity-80 text-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  {isLoading ? (
                    <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <div className="flex items-center gap-3">
                        Launch Access <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </button>
              </form>

              {/* Advanced UI Separator */}
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-100 dark:border-white/5" />
                </div>
                <div className="relative flex justify-center text-sm font-black">
                  <span className="px-6 bg-white dark:bg-[#020617] border border-slate-100 dark:border-white/10 rounded-full text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em] text-[10px]">Neural Sync</span>
                </div>
              </div>

              {/* Futuristic Social Logins */}
              <div className="grid grid-cols-3 gap-4">
                   <button type="button" className="group flex items-center justify-center p-4 bg-slate-50/50 dark:bg-indigo-950/20 border border-slate-200/60 dark:border-white/10 rounded-[28px] hover:bg-white dark:hover:bg-indigo-900/30 hover:shadow-xl transition-all">
                      <svg viewBox="0 0 48 48" width="22" height="22" className="group-hover:scale-110 transition-transform">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                      </svg>
                   </button>
                   <button type="button" className="group flex items-center justify-center p-4 bg-slate-50/50 dark:bg-indigo-950/20 border border-slate-200/60 dark:border-white/10 rounded-[28px] hover:bg-white dark:hover:bg-indigo-900/30 hover:shadow-xl transition-all">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="#1877F2" className="group-hover:scale-110 transition-transform">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                   </button>
                   <button type="button" className="group flex items-center justify-center p-4 bg-slate-50/50 dark:bg-indigo-950/20 border border-slate-200/60 dark:border-white/10 rounded-[28px] hover:bg-white dark:hover:bg-indigo-900/30 hover:shadow-xl transition-all">
                      <svg viewBox="0 0 384 512" width="18" height="18" fill="currentColor" className="text-slate-800 dark:text-white group-hover:scale-110 transition-transform">
                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.1-77.5-19.1-59.9 0-110 46.3-110 113.2 0 54.4 20.8 141.4 69.5 211.2 24.3 34.8 54.6 73.5 91.8 72.3 35.4-1.1 46.2-22.6 88.9-22.6 42.4 0 53 22.6 90.2 21.8 37.8-.7 64.9-35.2 89-70l32.7-47.2c-73.4-33-87.7-104-87.7-104.9zM181 123.6c24-28.7 39.5-68.5 35.1-108.3-34.9 1.4-77.6 23.3-102.7 52.8-22.6 26.2-42.3 67.2-37.1 106.1 39.2 3.1 77.8-21.9 104.7-50.6z"/>
                      </svg>
                   </button>
              </div>

              <p className="text-center text-slate-400 dark:text-slate-500 font-bold text-xs transition-colors">
                New on the hub?{' '}
                <button type="button" className="text-indigo-500 font-black hover:text-indigo-400 transition-colors">Request Access</button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="relative mt-auto lg:mt-0 lg:absolute lg:bottom-12 text-slate-400 dark:text-slate-600 font-black text-xs tracking-[0.4em] uppercase transition-colors">
        &copy; 2026 FinFlow Dynamics &bull; Established Intelligence
      </footer>

      {/* Futuristic Demo Display for Mobile */}
      <div className="lg:hidden mt-10 w-full max-w-sm bg-indigo-600 p-8 rounded-[40px] text-center shadow-3xl">
         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-200 mb-3">Neural Core Overload</p>
         <div className="space-y-1">
            <p className="text-white font-black text-lg underline decoration-white/20">user@gmail.com</p>
            <p className="text-white font-black text-lg underline decoration-white/20">user@123</p>
         </div>
      </div>
    </div>
  );
};

export default Login;
