import React from 'react';
import { useVexa } from '../../context/VexaContext';
import {
  Car,
  Calendar,
  Plus,
  Camera,
  Upload,
  ChevronRight,
  Eye,
  AlertCircle
} from 'lucide-react';

interface Props {
  onOpenPolicyDetail: (vehicleId: string) => void;
}

export const HomeDashboard: React.FC<Props> = ({ onOpenPolicyDetail }) => {
  const {
    user,
    vehicles,
    searchQuery,
    setIsScanModalOpen,
    getDaysRemaining,
    calculateStatus,
    getCurrentPolicyForVehicle,
    t,
    language
  } = useVexa();

  // Filter vehicles based on search query
  const filteredVehicles = vehicles.filter(v => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const policy = getCurrentPolicyForVehicle(v.id);
    return (
      v.registrationNumber.toLowerCase().includes(q) ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      (policy && policy.provider.toLowerCase().includes(q))
    );
  });

  // Pick the primary vehicle for the Hero Featured Card
  const primaryVehicle = filteredVehicles[0] || vehicles[0];
  const primaryPolicy = primaryVehicle ? getCurrentPolicyForVehicle(primaryVehicle.id) : null;
  const primaryDays = primaryPolicy ? getDaysRemaining(primaryPolicy.expiryDate) : 0;
  const primaryStatus = primaryPolicy ? calculateStatus(primaryPolicy.expiryDate) : 'active';

  const userName = user?.name ? user.name.split(' ')[0] : 'Driver';
  const greeting = t.helloUser.replace('{name}', userName);

  const dateLocale = language === 'sw' ? 'sw-KE' : language === 'fr' ? 'fr-FR' : 'en-GB';

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      
      {/* 1. HEADER GREETING */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              {greeting}
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              {t.vexaProtected}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t.dashboardSubheader}
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setIsScanModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-500/20 transition-all transform active:scale-95 text-xs sm:text-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ {t.addInsurance}</span>
        </button>
      </div>

      {/* 2. FEATURED PRIMARY INSURANCE STATUS CARD */}
      {primaryVehicle && primaryPolicy ? (
        <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-lg dark:shadow-2xl text-slate-900 dark:text-slate-100 transition-colors group">
          
          {/* Ambient Glow Pill depending on status */}
          <div className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none ${
            primaryStatus === 'expired' ? 'bg-rose-500' : primaryStatus === 'expiring_soon' ? 'bg-amber-500' : 'bg-emerald-500'
          }`}></div>

          <div className="relative z-10 space-y-6">
            
            {/* Card Top Row: Vehicle Reg & Status Pill */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-slate-800/80 border border-emerald-100 dark:border-slate-700 text-emerald-600 dark:text-emerald-400">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {primaryVehicle.make} {primaryVehicle.model}
                  </h2>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tracking-wider bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-300 dark:border-emerald-500/30">
                      🚗 {primaryVehicle.registrationNumber}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{primaryPolicy.provider}</span>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="text-right">
                {primaryStatus === 'active' && (
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>{t.statusActive}</span>
                  </span>
                )}
                {primaryStatus === 'expiring_soon' && (
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                    <span>{t.statusExpiringSoon}</span>
                  </span>
                )}
                {primaryStatus === 'expired' && (
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/30">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                    <span>{t.statusExpired}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Middle Row: Big Countdown Metric & Expiry Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 backdrop-blur-md">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  {t.insuranceExpiresIn}
                </span>
                <div className="flex items-baseline space-x-2">
                  {primaryDays >= 0 ? (
                    <>
                      <span className={`text-3xl sm:text-4xl font-black ${
                        primaryDays <= 7 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {primaryDays}
                      </span>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.days}</span>
                    </>
                  ) : (
                    <span className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400">
                      {t.expiredDaysAgo.replace('{days}', Math.abs(primaryDays).toString())}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1 sm:border-l sm:border-slate-200 dark:sm:border-slate-800 sm:pl-6">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  {t.policyExpiryDate}
                </span>
                <div className="flex items-center space-x-2 text-slate-900 dark:text-slate-100">
                  <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-lg font-bold">
                    📅 {new Date(primaryPolicy.expiryDate).toLocaleDateString(dateLocale, { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row Actions */}
            <div className="flex items-center justify-between pt-2">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.policyNumberLabel}: <span className="font-mono font-bold text-slate-900 dark:text-slate-200">{primaryPolicy.policyNumber}</span>
              </div>

              <button
                onClick={() => onOpenPolicyDetail(primaryVehicle.id)}
                className="inline-flex items-center space-x-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 transition-colors"
              >
                <Eye className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.viewInsuranceDetails}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>

          </div>
        </div>
      ) : (
        <div className="p-8 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3 shadow-sm">
          <Car className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t.noVehiclesTitle}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.noVehiclesSub}</p>
          <button
            onClick={() => setIsScanModalOpen(true)}
            className="px-5 py-2.5 bg-emerald-500 text-white rounded-xl text-xs font-semibold"
          >
            {t.addFirstVehicle}
          </button>
        </div>
      )}

      {/* 3. QUICK ACTIONS GRID */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {t.quickActions}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <button
            onClick={() => setIsScanModalOpen(true)}
            className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all text-left shadow-sm group"
          >
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{t.addInsurance}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.myVehiclesSub}</p>
            </div>
          </button>

          <button
            onClick={() => setIsScanModalOpen(true)}
            className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all text-left shadow-sm group"
          >
            <div className="p-3 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 group-hover:scale-110 transition-transform">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{t.scanDocument}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.scanPolicyCamera}</p>
            </div>
          </button>

          <button
            onClick={() => setIsScanModalOpen(true)}
            className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all text-left shadow-sm group"
          >
            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{t.uploadDocument}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.uploadFormatSupport}</p>
            </div>
          </button>

        </div>
      </div>

      {/* 4. OTHER CARS FLEET SUMMARY */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {t.allRegisteredVehicles} ({filteredVehicles.length})
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.sortedByExpiry}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVehicles.map((v) => {
            const pol = getCurrentPolicyForVehicle(v.id);
            const days = pol ? getDaysRemaining(pol.expiryDate) : 0;
            const status = pol ? calculateStatus(pol.expiryDate) : 'active';

            return (
              <div
                key={v.id}
                onClick={() => onOpenPolicyDetail(v.id)}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer space-y-4 shadow-sm group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{v.make} {v.model}</h4>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{v.registrationNumber}</p>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  {status === 'active' && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                      {t.expiresInDays.replace('{days}', days.toString())}
                    </span>
                  )}
                  {status === 'expiring_soon' && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 animate-pulse">
                      {t.expiresInDays.replace('{days}', days.toString())}
                    </span>
                  )}
                  {status === 'expired' && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                      {t.statusExpired}
                    </span>
                  )}
                </div>

                {/* Expiry alert box if expired */}
                {status === 'expired' && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-xl flex items-center justify-between text-xs text-rose-800 dark:text-rose-300">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      <span>{t.insuranceExpiredOn.replace('{date}', pol?.expiryDate || '')}</span>
                    </div>
                    <span className="font-bold underline text-rose-900 dark:text-white">{t.renew}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/60">
                  <span>{t.provider}: <strong className="text-slate-800 dark:text-slate-200">{pol?.provider || 'N/A'}</strong></span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center">
                    {t.details} <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
