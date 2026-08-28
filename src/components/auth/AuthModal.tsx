import React, { useState } from 'react';
import { useVexa } from '../../context/VexaContext';
import { Lock, Mail, User as UserIcon, Phone, ArrowRight, ShieldCheck, Eye, EyeOff, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export const AuthModal: React.FC = () => {
  const { login, register } = useVexa();
  const [authMode, setAuthMode] = useState<'splash' | 'welcome' | 'login' | 'register'>('splash');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAccelerating, setIsAccelerating] = useState(false);

  // Helper to capitalize first letter of each word
  const capitalizeWords = (str: string) => {
    return str.replace(/(?:^|\s|-)\S/g, (char) => char.toUpperCase());
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(capitalizeWords(e.target.value));
  };

  const handleStartEngine = () => {
    setIsAccelerating(true);
    setTimeout(() => {
      setAuthMode('welcome');
      setIsAccelerating(false);
    }, 900);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter your email and password');
      return;
    }
    setIsLoading(true);
    try {
      const res = await login(email, password);
      if (!res.success) {
        toast.error(res.error || 'Invalid email or password. Please try again.');
      } else {
        toast.success('Welcome back to Vexa!');
      }
    } catch (err: any) {
      toast.error(err?.message || 'Sign in failed. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setIsLoading(true);
    try {
      const res = await register(name, email, phone, password);
      if (!res.success) {
        toast.error(res.error || 'Could not create account. Please try again.');
      } else {
        if (res.error) {
          toast.info(res.error, { duration: 6000 });
        } else {
          toast.success('Account created! Welcome to Vexa.');
        }
      }
    } catch (err: any) {
      toast.error(err?.message || 'Registration failed. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    'w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-xl p-3 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-2xl text-slate-900 dark:text-slate-100 relative overflow-hidden my-auto max-h-[95dvh] flex flex-col justify-center">

        {/* Decorative background glows */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* ── 1. ANIMATED CAR SPLASH SCREEN ── */}
        {authMode === 'splash' && (
          <div className="py-4 text-center space-y-5 animate-fadeIn">
            
            {/* Vexa Title & Tagline */}
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Smart Auto-Renewal Tracker</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                Vexa
              </h1>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                “Never miss your car insurance renewal.”
              </p>
            </div>

            {/* ANIMATED DRIVING CAR SCENE */}
            <div className="relative w-full h-36 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-inner flex flex-col justify-end p-2 select-none">
              
              {/* Starry Night / Skyline Silhouette */}
              <div className="absolute inset-x-0 top-2 flex justify-around opacity-30">
                <div className="w-1 h-1 bg-white rounded-full animate-ping" />
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                <div className="w-1 h-1 bg-white rounded-full" />
                <div className="w-1.5 h-1.5 bg-teal-300 rounded-full animate-ping" />
              </div>

              {/* Speed / Wind Streaks */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-6 -left-20 w-32 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent animate-speed-streak-1" />
                <div className="absolute top-12 -left-16 w-40 h-[1px] bg-gradient-to-r from-transparent via-teal-300/30 to-transparent animate-speed-streak-2" />
                <div className="absolute top-18 -left-24 w-28 h-[1px] bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent animate-speed-streak-3" />
              </div>

              {/* Moving Car Container */}
              <div className={`relative z-10 mx-auto transition-transform duration-700 ease-in ${
                isAccelerating ? 'translate-x-48 scale-110 opacity-70' : 'animate-car-drive'
              }`}>
                
                {/* SVG Car Graphic */}
                <div className="relative w-36 h-20 mx-auto">
                  
                  {/* Headlight Beam Glow */}
                  <div className="absolute top-8 right-0 w-24 h-8 bg-gradient-to-r from-amber-300/40 via-amber-200/20 to-transparent rounded-r-full blur-[3px] pointer-events-none transform -rotate-3" />
                  
                  {/* Car Body SVG */}
                  <svg viewBox="0 0 160 80" className="w-full h-full drop-shadow-[0_4px_10px_rgba(16,185,129,0.35)]">
                    <defs>
                      <linearGradient id="carPaint" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#059669" />
                        <stop offset="50%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                      <linearGradient id="windowGlass" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>

                    {/* Roof & Cabin */}
                    <path d="M40 38 L60 18 L105 18 L125 38 Z" fill="url(#carPaint)" />
                    {/* Windshield & Windows */}
                    <path d="M62 21 L102 21 L120 37 L45 37 Z" fill="url(#windowGlass)" stroke="#064e3b" strokeWidth="1" />
                    {/* Window Pillar */}
                    <line x1="82" y1="21" x2="82" y2="37" stroke="#047857" strokeWidth="2.5" />
                    
                    {/* Car Lower Chassis */}
                    <path d="M15 48 C15 40, 22 38, 30 38 L138 38 C148 38, 154 44, 154 50 L152 58 C152 61, 148 62, 144 62 L132 62 C130 52, 114 52, 112 62 L56 62 C54 52, 38 52, 36 62 L18 62 C14 62, 15 56, 15 48 Z" fill="url(#carPaint)" />
                    
                    {/* Headlight */}
                    <polygon points="152,44 156,48 152,52 148,46" fill="#fef08a" />
                    {/* Taillight */}
                    <polygon points="15,44 18,44 18,52 15,52" fill="#ef4444" />
                    
                    {/* Door Handle */}
                    <rect x="74" y="42" width="8" height="2" rx="1" fill="#065f46" />
                    
                    {/* Wheels */}
                    {/* Rear Wheel */}
                    <g transform="translate(46, 62)">
                      <circle cx="0" cy="0" r="11" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                      <circle cx="0" cy="0" r="6" fill="#cbd5e1" />
                      <circle cx="0" cy="0" r="2.5" fill="#0f172a" />
                      {/* Rim Spokes */}
                      <line x1="-5" y1="0" x2="5" y2="0" stroke="#64748b" strokeWidth="1.5" className="animate-spin origin-center" />
                      <line x1="0" y1="-5" x2="0" y2="5" stroke="#64748b" strokeWidth="1.5" className="animate-spin origin-center" />
                    </g>

                    {/* Front Wheel */}
                    <g transform="translate(122, 62)">
                      <circle cx="0" cy="0" r="11" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                      <circle cx="0" cy="0" r="6" fill="#cbd5e1" />
                      <circle cx="0" cy="0" r="2.5" fill="#0f172a" />
                      {/* Rim Spokes */}
                      <line x1="-5" y1="0" x2="5" y2="0" stroke="#64748b" strokeWidth="1.5" className="animate-spin origin-center" />
                      <line x1="0" y1="-5" x2="0" y2="5" stroke="#64748b" strokeWidth="1.5" className="animate-spin origin-center" />
                    </g>
                  </svg>

                  {/* Exhaust Smoke Puff */}
                  <div className="absolute bottom-2 -left-2 flex space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400/40 animate-ping" />
                    <span className="w-2 h-2 rounded-full bg-slate-500/30 animate-pulse" />
                  </div>

                </div>

              </div>

              {/* Asphalt Road with Moving Dashed Center Line */}
              <div className="w-full h-5 bg-slate-900 border-t border-slate-700 relative overflow-hidden flex items-center">
                <div className="w-[200%] h-1 border-b-2 border-dashed border-amber-400/80 animate-road-move" />
              </div>

            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
              Scan your policy once, extract expiry dates automatically, and get timely reminders before your cover runs out.
            </p>

            {/* Launch / Get Started Button */}
            <button
              onClick={handleStartEngine}
              disabled={isAccelerating}
              className="w-full flex items-center justify-center space-x-2 py-3.5 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all transform active:scale-95 text-sm"
            >
              <span>{isAccelerating ? 'Starting Engine...' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

        {/* ── 2. WELCOME SCREEN ── */}
        {authMode === 'welcome' && (
          <div className="py-4 text-center space-y-6 animate-fadeIn">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Welcome to Vexa</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage all your vehicle insurance policies effortlessly</p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => setAuthMode('login')}
                className="w-full py-3.5 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-500/25 transition-all"
              >
                Sign In
              </button>

              <button
                onClick={() => setAuthMode('register')}
                className="w-full py-3.5 px-6 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-2xl border border-slate-200 dark:border-slate-700 transition-all"
              >
                Create Account
              </button>
            </div>
          </div>
        )}

        {/* ── 3. LOGIN SCREEN ── */}
        {authMode === 'login' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Sign In</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Access your saved insurance policies</p>
            </div>

            <form onSubmit={handleSignIn} className="space-y-3.5">
              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    style={{ paddingRight: '2.5rem' }}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-60 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center space-x-2 mt-2"
              >
                {isLoading ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Don't have an account?{' '}
                <button
                  onClick={() => setAuthMode('register')}
                  className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                >
                  Create Account
                </button>
              </p>
            </div>
          </div>
        )}

        {/* ── 4. CREATE ACCOUNT SCREEN ── */}
        {authMode === 'register' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Create Account</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Start tracking your car insurance renewals</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-3">
              {/* Full Name with Auto Capitalization */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    autoCapitalize="words"
                    placeholder="e.g. John Doe"
                    value={name}
                    onChange={handleNameChange}
                    className={inputClass}
                    style={{ paddingRight: '2.5rem' }}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    style={{ paddingRight: '2.5rem' }}
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Phone Number <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    placeholder="e.g. 0712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass}
                    style={{ paddingRight: '2.5rem' }}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Min. 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    placeholder="Repeat password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-60 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center space-x-2 mt-2"
              >
                {isLoading ? (
                  <span>Creating Account...</span>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Already have an account?{' '}
                <button
                  onClick={() => setAuthMode('login')}
                  className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
