import React, { useState } from 'react';
import { useVexa } from '../../context/VexaContext';
import {
  FileText,
  Download,
  Eye,
  Plus,
  X
} from 'lucide-react';
import { toast } from 'sonner';

export const DocumentsRepo: React.FC = () => {
  const { documents, vehicles, searchQuery, setIsScanModalOpen, t } = useVexa();
  const [selectedVehicleFilter, setSelectedVehicleFilter] = useState<string>('all');
  const [previewDocTitle, setPreviewDocTitle] = useState<string | null>(null);

  const filteredDocs = documents.filter(doc => {
    const matchesVehicle = selectedVehicleFilter === 'all' || doc.vehicleId === selectedVehicleFilter;
    const matchesSearch = !searchQuery || (
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.vehicleReg.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesVehicle && matchesSearch;
  });

  const handleDownloadDoc = (docTitle: string) => {
    toast.success(t.downloadingDoc.replace('{title}', docTitle));
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-6xl mx-auto">
      
      {/* Header & Filter Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.myDocumentsTitle} ({documents.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t.myDocumentsSub}
          </p>
        </div>

        <button
          onClick={() => setIsScanModalOpen(true)}
          className="inline-flex items-center justify-center space-x-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-500/20 transition-all text-xs sm:text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>{t.uploadDocument}</span>
        </button>
      </div>

      {/* Vehicle Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedVehicleFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            selectedVehicleFilter === 'all'
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {t.allVehiclesFilter} ({documents.length})
        </button>
        {vehicles.map(v => (
          <button
            key={v.id}
            onClick={() => setSelectedVehicleFilter(v.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedVehicleFilter === v.id
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            🚗 {v.make} {v.model} ({v.registrationNumber})
          </button>
        ))}
      </div>

      {/* Documents List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-200 dark:border-emerald-500/20 group-hover:scale-105 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{doc.title}</h4>
                <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">{doc.vehicleReg}</span>
                  <span>•</span>
                  <span>{t.expiryDateLabel}: {doc.expiryDate}</span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] text-slate-400 dark:text-slate-500">
                  <span>Size: {doc.fileSize}</span>
                  <span>•</span>
                  <span>Uploaded: {doc.uploadDate}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-2">
              {doc.status === 'active' && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  {t.statusActive}
                </span>
              )}
              {doc.status === 'expiring_soon' && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                  {t.statusExpiringSoon}
                </span>
              )}
              {doc.status === 'expired' && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                  {t.statusExpired}
                </span>
              )}

              <div className="flex items-center space-x-1 pt-1">
                <button
                  onClick={() => setPreviewDocTitle(doc.title)}
                  className="p-2 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  title={t.viewDoc}
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDownloadDoc(doc.title)}
                  className="p-2 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  title={t.downloadDoc}
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PREVIEW MODAL */}
      {previewDocTitle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 text-slate-900 dark:text-slate-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="font-bold text-sm text-slate-900 dark:text-white">{previewDocTitle}</span>
              <button onClick={() => setPreviewDocTitle(null)} className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <FileText className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto animate-bounce" />
              <p className="text-sm font-bold text-slate-900 dark:text-white">{previewDocTitle}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.verifiedDigitalCopy}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
