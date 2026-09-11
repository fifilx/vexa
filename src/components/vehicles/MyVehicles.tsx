import React, { useState } from 'react';
import { useVexa } from '../../context/VexaContext';
import {
  Car,
  Plus,
  Eye,
  Trash2,
  ChevronRight,
  FilePlus,
  X
} from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  onOpenPolicyDetail: (vehicleId: string) => void;
}

export const MyVehicles: React.FC<Props> = ({ onOpenPolicyDetail }) => {
  const {
    vehicles,
    user,
    addVehicle,
    addInsurancePolicy,
    deleteVehicle,
    searchQuery,
    setIsScanModalOpen,
    getCurrentPolicyForVehicle,
    getDaysRemaining,
    calculateStatus,
    t
  } = useVexa();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form fields
  const [regNumber, setRegNumber] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('2020');
  const [nickname, setNickname] = useState('');
  
  // Optional insurance details
  const [attachPolicy, setAttachPolicy] = useState(false);
  const [provider, setProvider] = useState('Jubilee Insurance');
  const [policyNum, setPolicyNum] = useState('');
  const [expiryDate, setExpiryDate] = useState('2027-08-31');

  const filteredVehicles = vehicles.filter(v => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      v.registrationNumber.toLowerCase().includes(q) ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      (v.nickname && v.nickname.toLowerCase().includes(q))
    );
  });

  const handleCreateVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regNumber || !make || !model) {
      toast.error(t.fillRequiredFields);
      return;
    }

    const created = addVehicle({
      registrationNumber: regNumber.toUpperCase(),
      make,
      model,
      year: parseInt(year) || 2020,
      nickname: nickname || `${make} ${model}`
    });

    if (attachPolicy && policyNum) {
      addInsurancePolicy({
        vehicleId: created.id,
        provider,
        policyNumber: policyNum,
        startDate: new Date().toISOString().split('T')[0],
        expiryDate: expiryDate || '2027-08-31',
        policyHolderName: user?.name || 'Driver',
        coverageType: 'Comprehensive Insurance'
      });
    }

    toast.success(`${make} ${model} added to your garage!`);
    setIsAddModalOpen(false);
    // Reset form
    setRegNumber('');
    setMake('');
    setModel('');
    setNickname('');
    setPolicyNum('');
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-6xl mx-auto">
      
      {/* Header & Add Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.myVehiclesTitle} ({vehicles.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t.myVehiclesSub}
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-500/20 transition-all text-xs sm:text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addVehicleBtn}</span>
        </button>
      </div>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredVehicles.map((vehicle) => {
          const policy = getCurrentPolicyForVehicle(vehicle.id);
          const days = policy ? getDaysRemaining(policy.expiryDate) : 0;
          const status = policy ? calculateStatus(policy.expiryDate) : 'active';

          return (
            <div
              key={vehicle.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-md dark:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all group relative overflow-hidden text-slate-900 dark:text-slate-100"
            >
              {/* Header: Name, Reg, Delete */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                    <Car className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                      {vehicle.make} {vehicle.model}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.year}: {vehicle.year} {vehicle.nickname ? `• "${vehicle.nickname}"` : ''}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-3 py-1 rounded-lg border border-emerald-300 dark:border-emerald-500/30">
                    {vehicle.registrationNumber}
                  </span>
                  <button
                    onClick={() => {
                      const confirmPrompt = t.removeVehicleConfirm
                        .replace('{name}', `${vehicle.make} ${vehicle.model}`)
                        .replace('{reg}', vehicle.registrationNumber);
                      if (confirm(confirmPrompt)) {
                        deleteVehicle(vehicle.id);
                        toast.info(t.vehicleRemoved);
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    title="Remove Vehicle"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Insurance Summary Card */}
              {policy ? (
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {t.currentInsurance}
                    </span>

                    {status === 'active' && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        {t.statusActive}
                      </span>
                    )}
                    {status === 'expiring_soon' && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                        {t.statusExpiringSoon}
                      </span>
                    )}
                    {status === 'expired' && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                        {t.statusExpired}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">{t.provider}:</span>
                      <span className="font-semibold text-slate-900 dark:text-slate-200">{policy.provider}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">{t.policyNumberLabel}:</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">{policy.policyNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">{t.startDateLabel}:</span>
                      <span className="text-slate-700 dark:text-slate-300">{policy.startDate}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">{t.expiryDateLabel}:</span>
                      <span className={`font-semibold ${days <= 7 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                        {policy.expiryDate}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.noActivePolicy}</p>
                  <button
                    onClick={() => setIsScanModalOpen(true)}
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                  >
                    {t.scanAttachInsurance}
                  </button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => setIsScanModalOpen(true)}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium flex items-center space-x-1"
                >
                  <FilePlus className="w-3.5 h-3.5" />
                  <span>{t.updatePolicy}</span>
                </button>

                <button
                  onClick={() => onOpenPolicyDetail(vehicle.id)}
                  className="inline-flex items-center space-x-1 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{t.viewDetails}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* ADD VEHICLE MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl text-slate-900 dark:text-slate-100 relative">
            
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-200 dark:border-emerald-500/20">
                  <Car className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t.addNewVehicleModalTitle}</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateVehicle} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.registrationNumberLabel}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. KDA 123A"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white font-mono uppercase focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">{t.makeLabel}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Toyota"
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">{t.modelLabel}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Fielder"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">{t.yearLabel}</label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">{t.nicknameLabel}</label>
                  <input
                    type="text"
                    placeholder="e.g. Family Car"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Attach Policy Checkbox */}
              <div className="pt-2">
                <label className="flex items-center space-x-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={attachPolicy}
                    onChange={(e) => setAttachPolicy(e.target.checked)}
                    className="rounded text-emerald-500 focus:ring-emerald-500"
                  />
                  <span>{t.attachPolicyNow}</span>
                </label>
              </div>

              {attachPolicy && (
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                  <div>
                    <label className="text-slate-500 dark:text-slate-400 block mb-1">{t.provider}</label>
                    <input
                      type="text"
                      value={provider}
                      onChange={(e) => setProvider(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 dark:text-slate-400 block mb-1">{t.policyNumberLabel}</label>
                    <input
                      type="text"
                      placeholder="POL123456"
                      value={policyNum}
                      onChange={(e) => setPolicyNum(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 dark:text-slate-400 block mb-1">{t.expiryDateLabel}</label>
                    <input
                      type="date"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl"
                >
                  {t.cancel}
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 text-white text-xs font-semibold rounded-xl shadow-lg shadow-emerald-500/20"
                >
                  {t.saveVehicle}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
