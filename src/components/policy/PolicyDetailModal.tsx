import React, { useState } from 'react';
import { useVexa } from '../../context/VexaContext';
import {
  FileText,
  Download,
  Eye,
  History,
  AlertTriangle,
  Upload,
  ChevronLeft,
  X
} from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  vehicleId: string | null;
  onClose: () => void;
}

export const PolicyDetailModal: React.FC<Props> = ({ vehicleId, onClose }) => {
  const {
    getVehicleById,
    getPoliciesForVehicle,
    getCurrentPolicyForVehicle,
    getDaysRemaining,
    calculateStatus,
    setIsScanModalOpen,
    t
  } = useVexa();

  const [previewDocUrl, setPreviewDocUrl] = useState<string | null>(null);

  if (!vehicleId) return null;

  const vehicle = getVehicleById(vehicleId);
  if (!vehicle) return null;

  const currentPolicy = getCurrentPolicyForVehicle(vehicleId);
  const allPolicies = getPoliciesForVehicle(vehicleId);

  const daysRemaining = currentPolicy ? getDaysRemaining(currentPolicy.expiryDate) : 0;
  const status = currentPolicy ? calculateStatus(currentPolicy.expiryDate) : 'expired';

  const handleDownloadCertificate = () => {
    toast.success(`${t.downloadingDoc.replace('{title}', vehicle.registrationNumber)}...`);
    const content = `VEXA CAR INSURANCE CERTIFICATE
-------------------------------------
Vehicle: ${vehicle.make} ${vehicle.model}
Registration: ${vehicle.registrationNumber}
Provider: ${currentPolicy?.provider || 'Jubilee Insurance'}
Policy #: ${currentPolicy?.policyNumber || 'POL123456'}
Start Date: ${currentPolicy?.startDate || '2025-09-01'}
Expiry Date: ${currentPolicy?.expiryDate || '2026-08-31'}
Status: ${status.toUpperCase()}
Policy Holder: ${currentPolicy?.policyHolderName || 'Driver'}
-------------------------------------
Verified by Vexa Car Insurance Tracker`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Vexa_Insurance_${vehicle.registrationNumber.replace(/\s+/g, '')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 sticky top-0 z-10">
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 rounded-xl"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                {vehicle.make} {vehicle.model}
              </h3>
              <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                🚗 {vehicle.registrationNumber}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/60 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* EXPIRED ALERT BANNER */}
          {status === 'expired' && (
            <div className="p-4 bg-rose-50 dark:bg-rose-500/10 border-2 border-rose-200 dark:border-rose-500/30 rounded-2xl space-y-3 animate-pulse">
              <div className="flex items-center space-x-3 text-rose-800 dark:text-rose-300">
                <AlertTriangle className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-rose-900 dark:text-rose-200">{t.insuranceExpiredBannerTitle}</h4>
                  <p className="text-xs text-rose-700 dark:text-rose-300/90">
                    {t.insuranceExpiredBannerSub.replace('{date}', currentPolicy?.expiryDate || '')}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  setIsScanModalOpen(true);
                }}
                className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-rose-500 to-amber-600 hover:from-rose-400 text-white font-semibold text-xs rounded-xl shadow-lg"
              >
                <Upload className="w-4 h-4" />
                <span>{t.uploadNewCertBtn}</span>
              </button>
            </div>
          )}

          {/* MAIN STATUS HERO CARD */}
          <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.insuranceStatus}
              </span>

              {status === 'active' && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                  {t.activeStatusBadge.replace('{days}', daysRemaining.toString())}
                </span>
              )}
              {status === 'expiring_soon' && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                  {t.expiringStatusBadge.replace('{days}', daysRemaining.toString())}
                </span>
              )}
              {status === 'expired' && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/30">
                  {t.expiredStatusBadge.replace('{days}', Math.abs(daysRemaining).toString())}
                </span>
              )}
            </div>

            {currentPolicy && (
              <div className="grid grid-cols-2 gap-4 pt-2 text-sm">
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.insuranceProvider}</span>
                  <span className="font-bold text-slate-900 dark:text-white text-base">{currentPolicy.provider}</span>
                </div>

                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.policyNumberLabel}</span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-base">{currentPolicy.policyNumber}</span>
                </div>

                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.policyStartDate}</span>
                  <span className="text-slate-700 dark:text-slate-300">{currentPolicy.startDate}</span>
                </div>

                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.policyExpiryDate}</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">📅 {currentPolicy.expiryDate}</span>
                </div>

                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.policyHolderLabel}</span>
                  <span className="text-slate-800 dark:text-slate-200">{currentPolicy.policyHolderName || 'Driver'}</span>
                </div>

                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">{t.coverageType}</span>
                  <span className="text-slate-800 dark:text-slate-200">{currentPolicy.coverageType || 'Comprehensive'}</span>
                </div>
              </div>
            )}

            {/* Document Actions */}
            <div className="flex items-center space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setPreviewDocUrl(currentPolicy?.documentName || 'Certificate.pdf')}
                className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 transition-colors shadow-sm"
              >
                <Eye className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.viewDocument}</span>
              </button>

              <button
                onClick={handleDownloadCertificate}
                className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 transition-colors shadow-sm"
              >
                <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.downloadDocument}</span>
              </button>
            </div>
          </div>

          {/* INSURANCE HISTORY ARCHIVE */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <History className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.insuranceHistoryTimeline}
              </h4>
            </div>

            <div className="space-y-2.5">
              {allPolicies.map((pol) => (
                <div
                  key={pol.id}
                  className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 font-bold">
                      <span className="text-slate-900 dark:text-white">{pol.yearPeriod}</span>
                      <span className="text-slate-500 dark:text-slate-400">• {pol.provider}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-500 font-mono">Policy: {pol.policyNumber} ({pol.startDate} to {pol.expiryDate})</p>
                  </div>

                  <div>
                    {pol.status === 'active' ? (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        {t.currentPolicyBadge}
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
                        {t.expiredBadge}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* DOCUMENT PREVIEW MODAL */}
        {previewDocUrl && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 text-slate-900 dark:text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-semibold text-sm">{previewDocUrl}</span>
                </div>
                <button onClick={() => setPreviewDocUrl(null)} className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 bg-slate-50 dark:bg-white text-slate-900 rounded-2xl space-y-4 text-xs shadow-inner">
                <div className="text-center border-b pb-3 border-slate-200">
                  <h3 className="font-black text-lg text-emerald-800 tracking-wider">MOTOR VEHICLE INSURANCE CERTIFICATE</h3>
                  <p className="text-[10px] text-slate-500">Issued under the Motor Vehicles Insurance Act</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div><strong className="text-slate-600 block">{t.registrationNumberLabel}:</strong> {vehicle.registrationNumber}</div>
                  <div><strong className="text-slate-600 block">{t.makeLabel}/{t.modelLabel}:</strong> {vehicle.make} {vehicle.model}</div>
                  <div><strong className="text-slate-600 block">{t.insuranceProvider}:</strong> {currentPolicy?.provider}</div>
                  <div><strong className="text-slate-600 block">{t.policyNumberLabel}:</strong> {currentPolicy?.policyNumber}</div>
                  <div><strong className="text-slate-600 block">{t.policyStartDate}:</strong> {currentPolicy?.startDate}</div>
                  <div><strong className="text-slate-600 block">{t.policyExpiryDate}:</strong> {currentPolicy?.expiryDate}</div>
                </div>

                <div className="pt-2 text-center text-[10px] text-emerald-700 font-bold border-t border-slate-200">
                  {t.verifiedDigitalCertBadge}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleDownloadCertificate}
                  className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-semibold"
                >
                  {t.downloadDoc}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
