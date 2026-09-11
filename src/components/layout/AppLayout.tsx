import React, { useState } from 'react';
import { useVexa } from '../../context/VexaContext';
import {
  Home,
  Car,
  FileText,
  User,
  Plus,
  Search,
  Bell,
  Sun,
  Moon,
  LogOut,
  AlertTriangle,
  X
} from 'lucide-react';
import { InsuranceScannerModal } from '../scanner/InsuranceScannerModal';

interface Props {
  children: React.ReactNode;
}

export const AppLayout: React.FC<Props> = ({ children }) => {
  const {
    user,
    activeTab,
    setActiveTab,
    notifications,
    searchQuery,
    setSearchQuery,
    theme,
    toggleTheme,
    logout,
    isScanModalOpen,
    setIsScanModalOpen,
    t
  } = useVexa();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      
      {/* GLOBAL SCANNER MODAL */}
      <InsuranceScannerModal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
      />

      <div className="flex h-screen overflow-hidden">
        
        {/* DESKTOP SIDEBAR NAVIGATION */}
        <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-5 justify-between transition-colors shadow-sm dark:shadow-none">
          <div className="space-y-8">
            
            {/* Logo */}
            <div className="flex items-center space-x-3 px-2">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
                <Car className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                  {t.appName}
                </span>
                <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 block tracking-widest uppercase">
                  Insurance Tracker
                </span>
              </div>
            </div>

            {/* Quick Add Action CTA */}
            <button
              onClick={() => setIsScanModalOpen(true)}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-500/20 transition-all transform active:scale-95"
            >
              <Plus className="w-5 h-5" />
              <span>{t.addInsurance}</span>
            </button>

            {/* Nav Menu */}
            <nav className="space-y-1.5">
              <button
                onClick={() => setActiveTab('home')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium text-sm transition-all ${
                  activeTab === 'home'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <Home className="w-5 h-5" />
                <span>{t.homeDashboard}</span>
              </button>

              <button
                onClick={() => setActiveTab('vehicles')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium text-sm transition-all ${
                  activeTab === 'vehicles'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <Car className="w-5 h-5" />
                <span>{t.myVehicles}</span>
              </button>

              <button
                onClick={() => setActiveTab('documents')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium text-sm transition-all ${
                  activeTab === 'documents'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>{t.documents}</span>
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium text-sm transition-all ${
                  activeTab === 'profile'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <User className="w-5 h-5" />
                <span>{t.profileSettings}</span>
              </button>
            </nav>
          </div>

          {/* User Profile Card Footer */}
          {user && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center border border-emerald-500/30 text-xs">
                  {user.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="truncate">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                title={t.signOut}
                className="p-2 text-slate-500 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </aside>

        {/* MAIN BODY AREA */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          
          {/* HEADER BAR */}
          <header className="h-16 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-3 sm:px-6 flex items-center justify-between z-20 transition-colors">
            
            {/* Mobile Header Left: Logo or Active Search */}
            {isMobileSearchOpen ? (
              <div className="flex-1 flex items-center space-x-2 md:hidden">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-full pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  onClick={() => {
                    setIsMobileSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 md:hidden">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-sm">
                  <Car className="w-4 h-4" />
                </div>
                <span className="font-extrabold text-base text-slate-900 dark:text-white">{t.appName}</span>
              </div>
            )}

            {/* Desktop Global Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-full pl-10 pr-4 py-2 text-xs md:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.clear}
                  </button>
                )}
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center space-x-1.5 sm:space-x-3 ml-auto">
              
              {/* Mobile Search Toggle */}
              {!isMobileSearchOpen && (
                <button
                  onClick={() => setIsMobileSearchOpen(true)}
                  className="md:hidden p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/60 rounded-xl transition-colors"
                  title="Search"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}

              {/* Theme Switcher */}
              <button
                onClick={toggleTheme}
                className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors"
                title={t.toggleTheme}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              </button>

              {/* Notification Bell Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsNotifOpen(!isNotifOpen)}
                  className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors relative"
                  title={t.notifications}
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Drawer */}
                {isNotifOpen && (
                  <div className="absolute right-0 mt-3 w-72 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl z-50 p-4 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{t.notifications}</h4>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">{unreadCount} {t.newNotifications}</span>
                    </div>

                    <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-3 rounded-2xl border text-xs space-y-1 ${
                              n.type === 'alert'
                                ? 'bg-rose-50 border-rose-200 dark:bg-rose-500/10 dark:border-rose-500/30 text-rose-900 dark:text-rose-200'
                                : n.type === 'warning'
                                ? 'bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/30 text-amber-900 dark:text-amber-200'
                                : 'bg-slate-50 border-slate-200 dark:bg-slate-800/60 dark:border-slate-700/50 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between font-semibold">
                              <div className="flex items-center space-x-1.5">
                                {n.type === 'alert' && <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />}
                                <span>{n.title}</span>
                              </div>
                              <span className="text-[10px] opacity-75">{n.dateSent}</span>
                            </div>
                            <p className="opacity-90">{n.message}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-4">{t.noNotifications}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* PAGE CONTENT CONTAINER WITH MOBILE SAFE AREA */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 pb-28 md:pb-8 bg-slate-100 dark:bg-slate-950 transition-colors">
            {children}
          </main>

          {/* MOBILE BOTTOM NAVIGATION BAR */}
          <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pt-2 pb-[max(env(safe-area-inset-bottom,0px),0.5rem)] px-4 flex items-center justify-around z-40 shadow-2xl transition-colors">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
                activeTab === 'home' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{t.navHome}</span>
            </button>

            <button
              onClick={() => setActiveTab('vehicles')}
              className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
                activeTab === 'vehicles' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Car className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{t.navVehicles}</span>
            </button>

            {/* Prominent Floating Center Action Button */}
            <button
              onClick={() => setIsScanModalOpen(true)}
              aria-label={t.addInsurance}
              className="-mt-5 p-3.5 bg-gradient-to-tr from-emerald-500 to-teal-400 text-white rounded-2xl shadow-xl shadow-emerald-500/40 border-4 border-slate-100 dark:border-slate-950 transform active:scale-95 transition-all"
            >
              <Plus className="w-6 h-6" />
            </button>

            <button
              onClick={() => setActiveTab('documents')}
              className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
                activeTab === 'documents' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <FileText className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{t.navDocs}</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
                activeTab === 'profile' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{t.navProfile}</span>
            </button>
          </nav>

        </div>

      </div>
    </div>
  );
};
