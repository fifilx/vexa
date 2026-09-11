import React, { useState } from 'react';
import { useVexa } from '../../context/VexaContext';
import { Language } from '../../i18n/translations';
import {
  Bell,
  Globe,
  Lock,
  Moon,
  Sun,
  LogOut,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Sparkles,
  Save
} from 'lucide-react';
import { toast } from 'sonner';

export const ProfileSettings: React.FC = () => {
  const {
    user,
    notificationSettings,
    updateNotificationSettings,
    theme,
    toggleTheme,
    logout,
    language,
    setLanguage,
    t
  } = useVexa();

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'notifications' | 'settings' | 'help'>('profile');

  // Edit Profile state
  const [name, setName] = useState(user?.name || 'Driver');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Settings states
  const [biometricEnabled, setBiometricEnabled] = useState(true);

  // FAQ Accordion open states
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const getFaqs = () => {
    if (language === 'sw') {
      return [
        {
          q: 'Je, ninawezaje kuongeza bima?',
          a: 'Bofya kitufe cha "+ Ongeza Bima" kwenye dashibodi au pau ya chini. Unaweza kupiga picha ya stika/cheti chako kwa kamera ya simu au kupakia faili ya PDF/Picha.'
        },
        {
          q: 'Je, Vexa inatambuaje tarehe ya kuisha kwa bima?',
          a: 'Vexa inachambua hati ya bima na kupata kampuni ya bima, namba ya usajili wa gari, na tarehe ya kuisha kwa bima kiotomatiki.'
        },
        {
          q: 'Nini kinatokea bima yangu inapoisha?',
          a: 'Vexa inaweka alama ya 🔴 IMEISHA kwenye gari lako na kuonyesha bango la tahadhari kwenye dashibodi ili kukuelekeza kupakia cheti kipya.'
        },
        {
          q: 'Je, ninaweza kuongeza magari mengi?',
          a: 'Ndio! Vexa inaruhusu kusajili magari mengi bila kikomo. Kila gari lina vikumbusho vyake na hifadhi ya nyaraka.'
        },
        {
          q: 'Ninawezaje kubadilisha cheti cha zamani cha bima?',
          a: 'Bima yako inapofanywa upya, skani au pakia cheti kipya. Vexa itasasisha bima ya sasa na kuhifadhi ya zamani kwenye historia ya bima.'
        }
      ];
    }
    if (language === 'fr') {
      return [
        {
          q: 'Comment ajouter une assurance ?',
          a: 'Appuyez sur le bouton "+ Ajouter une Assurance" sur le tableau de bord. Vous pouvez prendre une photo avec votre appareil photo ou téléverser un fichier PDF/Image.'
        },
        {
          q: 'Comment Vexa détecte-t-il la date d’échéance ?',
          a: 'Vexa analyse les certificats de police et extrait automatiquement l’assureur, l’immatriculation du véhicule et la date d’échéance.'
        },
        {
          q: 'Que se passe-t-il lorsque mon assurance expire ?',
          a: 'Vexa marque votre véhicule avec un statut 🔴 EXPIRÉE et affiche une alerte de renouvellement sur votre tableau de bord pour vous inviter à téléverser un nouveau certificat.'
        },
        {
          q: 'Puis-je ajouter plusieurs véhicules ?',
          a: 'Oui ! Vexa prend en charge un nombre illimité de véhicules. Chaque voiture a son propre compte à rebours et son coffre-fort de documents.'
        },
        {
          q: 'Comment remplacer un ancien document d’assurance ?',
          a: 'Lors du renouvellement de votre police, scannez ou téléversez simplement le nouveau certificat. Vexa met à jour votre police active tout en conservant l’historique.'
        }
      ];
    }
    return [
      {
        q: 'How do I add insurance?',
        a: 'Tap the "+ Add Insurance" button on the dashboard or bottom bar. You can take a photo of your certificate/sticker with your phone camera or upload a PDF/Image file.'
      },
      {
        q: 'How does Vexa detect my expiry date?',
        a: 'Vexa analyzes policy certificates and automatically finds the provider, vehicle registration, and policy expiry date.'
      },
      {
        q: 'What happens when my insurance expires?',
        a: 'Vexa marks your vehicle with a 🔴 EXPIRED status and displays a renewal alert banner on your dashboard, guiding you to upload a new certificate.'
      },
      {
        q: 'Can I add multiple cars?',
        a: 'Yes! Vexa supports unlimited vehicles in your garage. Each car has its own policy countdown, document vault, and historical records.'
      },
      {
        q: 'How do I replace an old insurance document?',
        a: 'When your policy renews, simply scan or upload the new certificate. Vexa updates your current active policy while keeping your past certificate safely in your Insurance History.'
      }
    ];
  };

  const faqs = getFaqs();

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t.profileUpdatedSuccess);
    setIsEditingProfile(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto text-slate-900 dark:text-slate-100">
      
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 shadow-md dark:shadow-xl">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white font-black text-xl sm:text-2xl flex items-center justify-center border-2 border-emerald-500/50 shadow-lg">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">{user?.name || 'Driver'}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email || 'driver@vexa.app'}</p>
            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 mt-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              <Sparkles className="w-3 h-3" />
              <span>{t.profileMemberBadge}</span>
            </span>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full sm:w-auto justify-center px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-slate-200 dark:border-slate-700 hover:border-rose-500/40 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.logOutBtn}</span>
        </button>
      </div>

      {/* Navigation Sub-Tabs (Horizontally scrollable on mobile) */}
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveSubTab('profile')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'profile'
              ? 'bg-emerald-500 text-white shadow-lg'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
          }`}
        >
          {t.tabMyProfile}
        </button>
        <button
          onClick={() => setActiveSubTab('notifications')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'notifications'
              ? 'bg-emerald-500 text-white shadow-lg'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
          }`}
        >
          {t.tabReminders}
        </button>
        <button
          onClick={() => setActiveSubTab('settings')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'settings'
              ? 'bg-emerald-500 text-white shadow-lg'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
          }`}
        >
          {t.tabAppSettings}
        </button>
        <button
          onClick={() => setActiveSubTab('help')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'help'
              ? 'bg-emerald-500 text-white shadow-lg'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
          }`}
        >
          {t.tabHelpFaq}
        </button>
      </div>

      {/* SUB-TAB 1: MY PROFILE */}
      {activeSubTab === 'profile' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-6 shadow-md dark:shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.accountInfoTitle}</h3>
            <button
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
            >
              {isEditingProfile ? t.cancel : t.editProfile}
            </button>
          </div>

          {isEditingProfile ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.fullNameLabel}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.emailLabel}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.phoneLabel}</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{t.saveChanges}</span>
              </button>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 block">{t.fullNameLabel}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{user?.name || name}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 block">{t.emailLabel}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{user?.email || email}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 block">{t.phoneLabel}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{user?.phone || phone || 'Not specified'}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 block">{t.accountStatusLabel}</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">{t.verifiedProtected}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: NOTIFICATION & REMINDER SCHEDULE */}
      {activeSubTab === 'notifications' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5 shadow-md dark:shadow-xl">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.reminderScheduleTitle}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.reminderScheduleSub}</p>
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.thirtyDays}
                  onChange={(e) => updateNotificationSettings({ thirtyDays: e.target.checked })}
                  className="rounded text-emerald-500 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.thirtyDaysBefore}</span>
              </label>

              <label className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.fourteenDays}
                  onChange={(e) => updateNotificationSettings({ fourteenDays: e.target.checked })}
                  className="rounded text-emerald-500 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.fourteenDaysBefore}</span>
              </label>

              <label className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.sevenDays}
                  onChange={(e) => updateNotificationSettings({ sevenDays: e.target.checked })}
                  className="rounded text-emerald-500 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.sevenDaysBefore}</span>
              </label>

              <label className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.threeDays}
                  onChange={(e) => updateNotificationSettings({ threeDays: e.target.checked })}
                  className="rounded text-emerald-500 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.threeDaysBefore}</span>
              </label>

              <label className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.onExpiryDate}
                  onChange={(e) => updateNotificationSettings({ onExpiryDate: e.target.checked })}
                  className="rounded text-emerald-500 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.onExpiryDateDay}</span>
              </label>
            </div>
          </div>

          {/* SAMPLE REMINDER PREVIEW */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-3 shadow-md dark:shadow-xl">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {t.pushPreviewTitle}
            </h4>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-emerald-500/30 text-xs space-y-2">
              <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400 font-bold">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 animate-bounce" />
                  <span>🚗 {t.statusExpiringSoon}</span>
                </div>
                <span className="text-[10px] text-slate-500">{t.justNow}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                {t.pushPreviewText}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: APP SETTINGS */}
      {activeSubTab === 'settings' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-6 shadow-md dark:shadow-xl">
          <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-200 dark:border-slate-800 pb-3">{t.preferencesSecurityTitle}</h3>

          <div className="space-y-4 text-sm">
            {/* Real Language Switcher */}
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-slate-800 dark:text-slate-200 font-medium">{t.appLanguageLabel}</span>
              </div>
              <select
                value={language}
                onChange={(e) => {
                  const newLang = e.target.value as Language;
                  setLanguage(newLang);
                  toast.success(newLang === 'sw' ? 'Lugha imebadilishwa kuwa Kiswahili' : newLang === 'fr' ? 'Langue changée en Français' : 'Language switched to English');
                }}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 font-semibold"
              >
                <option value="en">English 🇬🇧</option>
                <option value="sw">Kiswahili 🇰🇪 / 🇹🇿</option>
                <option value="fr">Français 🇫🇷</option>
              </select>
            </div>

            {/* Theme Mode Toggle */}
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                {theme === 'dark' ? <Moon className="w-5 h-5 text-amber-400" /> : <Sun className="w-5 h-5 text-indigo-600" />}
                <span className="text-slate-800 dark:text-slate-200 font-medium">{t.themeModeLabel}</span>
              </div>
              <button
                onClick={toggleTheme}
                className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 text-xs font-bold rounded-xl text-slate-900 dark:text-emerald-400"
              >
                {theme === 'dark' ? t.darkTheme : t.lightTheme}
              </button>
            </div>

            {/* Biometric Lock Toggle */}
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <Lock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-slate-800 dark:text-slate-200 font-medium">{t.biometricLockLabel}</span>
              </div>
              <input
                type="checkbox"
                checked={biometricEnabled}
                onChange={(e) => setBiometricEnabled(e.target.checked)}
                className="rounded text-emerald-500 w-4 h-4 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: HELP & FAQ */}
      {activeSubTab === 'help' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-md dark:shadow-xl">
            <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-200 dark:border-slate-800 pb-3">{t.faqTitle}</h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between font-semibold text-xs sm:text-sm text-slate-900 dark:text-slate-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {openFaqIndex === idx ? <ChevronUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md dark:shadow-xl">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-200 dark:border-emerald-500/20">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">{t.needHelpTitle}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.support247}</p>
              </div>
            </div>
            <button
              onClick={() => toast.info(t.supportChatInitiated)}
              className="w-full sm:w-auto px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl text-xs shadow-lg shadow-emerald-500/20 text-center"
            >
              {t.contactSupportBtn}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
