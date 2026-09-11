import React, { useState } from 'react';
import { useVexa } from '../../context/VexaContext';
import { Language } from '../../i18n/translations';
import { Lock, Mail, User as UserIcon, Phone, ArrowRight, ShieldCheck, Eye, EyeOff, Sparkles, Globe } from 'lucide-react';
import { toast } from 'sonner';

export const AuthModal: React.FC = () => {
  const { login, register, t, language, setLanguage } = useVexa();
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
        toast.success(language === 'sw' ? 'Karibu tena Vexa!' : language === 'fr' ? 'Bienvenue à nouveau sur Vexa !' : 'Welcome back to Vexa!');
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
      toast.error(t.fillRequiredFields);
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
          toast.success(language === 'sw' ? 'Akaunti imeundwa! Karibu Vexa.' : language === 'fr' ? 'Compte créé ! Bienvenue sur Vexa.' : 'Account created! Welcome to Vexa.');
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

        {/* Top Language Switcher Bar */}
        <div className="absolute top-4 right-4 z-20 flex items-center space-x-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60">
          <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 ml-1.5 mr-0.5" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="bg-transparent text-[11px] font-bold text-slate-700 dark:text-slate-300 focus:outline-none pr-1 py-0.5"
          >
            <option value="en" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">EN 🇬🇧</option>
            <option value="sw" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">SW 🇰🇪</option>
            <option value="fr" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">FR 🇫🇷</option>
          </select>
        </div>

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
                <span>{t.appName} Tracker</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                {t.appName}
              </h1>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {t.splashTagline}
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
                isAccelerating ? 'translate-x-48 scale-95 opacity-80' : 'animate-car-drive'
              }`}>
                
                <div className="relative w-44 h-20">
                  
                  {/* Car SVG Graphic */}
                  <svg viewBox="0 0 160 70" className="w-full h-full drop-shadow-xl">
                    {/* Headlight Beam */}
                    <polygon points="146,46 160,40 160,56 146,50" fill="url(#headlight-grad)" opacity="0.6" />

                    <defs>
                      <linearGradient id="headlight-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="car-paint" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="50%" stopColor="#059669" />
                        <stop offset="100%" stopColor="#047857" />
                      </linearGradient>
                      <linearGradient id="glass" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.7" />
                      </linearGradient>
                    </defs>

                    {/* Shadow under car */}
                    <ellipse cx="80" cy="65" rx="65" ry="4" fill="#000" opacity="0.4" />

                    {/* Car Body Base */}
                    <path
                      d="M 12 52 
                         L 24 52 
                         A 14 14 0 0 1 50 52 
                         L 110 52 
                         A 14 14 0 0 1 136 52 
                         L 150 52 
                         Q 154 52 153 46 
                         L 148 38 
                         Q 146 36 138 35 
                         L 114 34 
                         L 96 16 
                         Q 94 14 86 14 
                         L 48 14 
                         Q 40 14 34 22 
                         L 20 36 
                         L 12 40 
                         Q 8 44 12 52 Z"
                      fill="url(#car-paint)"
                      stroke="#065f46"
                      strokeWidth="1.5"
                    />

                    {/* Roof & Windows */}
                    <path
                      d="M 50 17 L 84 17 Q 88 17 92 20 L 108 34 L 54 34 Z"
                      fill="url(#glass)"
                    />
                    <path
                      d="M 36 34 L 46 22 Q 48 18 50 17 L 50 34 Z"
                      fill="url(#glass)"
                    />
                    {/* Window Divider Pillar */}
                    <line x1="72" y1="17" x2="72" y2="34" stroke="#047857" strokeWidth="2.5" />

                    {/* Headlights (glow yellow) */}
                    <circle cx="148" cy="44" r="3.5" fill="#fef08a" />
                    <circle cx="148" cy="44" r="1.5" fill="#ffffff" />

                    {/* Taillights (glow red) */}
                    <rect x="10" y="42" width="3" height="6" rx="1.5" fill="#ef4444" />

                    {/* Door Handle */}
                    <rect x="76" y="38" width="8" height="2" rx="1" fill="#047857" />

                    {/* Back Wheel */}
                    <g transform="translate(37, 62)">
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
              {t.splashDescription}
            </p>

            {/* Launch / Get Started Button */}
            <button
              onClick={handleStartEngine}
              disabled={isAccelerating}
              className="w-full flex items-center justify-center space-x-2 py-3.5 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all transform active:scale-95 text-sm"
            >
              <span>{isAccelerating ? '🚀 ...' : t.getStartedBtn}</span>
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
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.welcomeTitle}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t.welcomeSub}</p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => setAuthMode('login')}
                className="w-full py-3.5 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-500/25 transition-all"
              >
                {t.signInBtn}
              </button>

              <button
                onClick={() => setAuthMode('register')}
                className="w-full py-3.5 px-6 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-2xl border border-slate-200 dark:border-slate-700 transition-all"
              >
                {t.createAccountBtn}
              </button>
            </div>
          </div>
        )}

        {/* ── 3. LOGIN SCREEN ── */}
        {authMode === 'login' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.signInTitle}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.signInSub}</p>
            </div>

            <form onSubmit={handleSignIn} className="space-y-3.5">
              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.emailLabel}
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
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t.passwordLabel}</label>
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
                className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-60 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center space-x-2 mt-2"
              >
                {isLoading ? (
                  <span>...</span>
                ) : (
                  <>
                    <span>{t.signInBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.dontHaveAccount}{' '}
                <button
                  onClick={() => setAuthMode('register')}
                  className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                >
                  {t.createAccountBtn}
                </button>
              </p>
            </div>
          </div>
        )}

        {/* ── 4. REGISTER SCREEN ── */}
        {authMode === 'register' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{t.createAccountBtn}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.welcomeSub}</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-3">
              {/* Full Name */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.fullNameLabel} *
                </label>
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
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.emailLabel} *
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

              {/* Phone */}
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.phoneLabel}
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
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">{t.passwordLabel}</label>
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
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">{t.repeatPasswordLabel}</label>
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
                  <span>{t.creatingAccountBtn}</span>
                ) : (
                  <>
                    <span>{t.createAccountBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center pt-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.alreadyHaveAccount}{' '}
                <button
                  onClick={() => setAuthMode('login')}
                  className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                >
                  {t.signInBtn}
                </button>
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
