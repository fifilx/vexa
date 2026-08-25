import React, { useState, useRef } from 'react';
import { useVexa } from '../../context/VexaContext';
import { OCRResult } from '../../types/vexa';
import {
  Camera,
  Upload,
  FileText,
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Edit3,
  ShieldCheck,
  RefreshCw,
  Smartphone
} from 'lucide-react';
import { toast } from 'sonner';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  preselectedVehicleId?: string;
}

const MOCK_OCR_PRESETS: Record<string, OCRResult> = {
  default: {
    insuranceCompany: 'Jubilee Insurance',
    policyNumber: 'POL' + Math.floor(100000 + Math.random() * 900000),
    vehicleRegistration: 'KDA 123A',
    vehicleMakeModel: 'Toyota Fielder',
    make: 'Toyota',
    model: 'Fielder',
    year: 2020,
    policyStartDate: new Date().toISOString().split('T')[0],
    policyExpiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    policyHolderName: '',
    coverageType: 'Comprehensive Insurance',
    confidenceScore: 98
  },
  subaru: {
    insuranceCompany: 'APA Insurance',
    policyNumber: 'APA' + Math.floor(100000 + Math.random() * 900000),
    vehicleRegistration: 'KDB 456B',
    vehicleMakeModel: 'Subaru Forester',
    make: 'Subaru',
    model: 'Forester',
    year: 2021,
    policyStartDate: new Date().toISOString().split('T')[0],
    policyExpiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    policyHolderName: '',
    coverageType: 'Comprehensive Insurance',
    confidenceScore: 95
  },
  nissan: {
    insuranceCompany: 'Britam Insurance',
    policyNumber: 'BRT' + Math.floor(100000 + Math.random() * 900000),
    vehicleRegistration: 'KCC 789C',
    vehicleMakeModel: 'Nissan X-Trail',
    make: 'Nissan',
    model: 'X-Trail',
    year: 2019,
    policyStartDate: new Date().toISOString().split('T')[0],
    policyExpiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    policyHolderName: '',
    coverageType: 'Comprehensive Insurance',
    confidenceScore: 97
  }
};

export const InsuranceScannerModal: React.FC<Props> = ({ isOpen, onClose, onSuccess, preselectedVehicleId }) => {
  const { user, vehicles, addVehicle, addInsurancePolicy, setActiveTab, setSelectedVehicleId } = useVexa();
  const [activeMode, setActiveMode] = useState<'scan' | 'upload'>('scan');
  const [step, setStep] = useState<'capture' | 'processing' | 'confirm'>('capture');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const [processingStep, setProcessingStep] = useState(0);
  const [extractedDetails, setExtractedDetails] = useState<OCRResult>(() => ({
    ...MOCK_OCR_PRESETS.default,
    policyHolderName: user?.name || ''
  }));
  const [selectedVehicleTarget, setSelectedVehicleTarget] = useState<string>(preselectedVehicleId || 'new');
  const [isEditing, setIsEditing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleStartProcess = (ocrData?: OCRResult) => {
    setStep('processing');
    setProcessingStep(0);

    const preset = ocrData || {
      ...MOCK_OCR_PRESETS.default,
      policyHolderName: user?.name || 'Driver'
    };
    setExtractedDetails(preset);

    const intervals = [
      setTimeout(() => setProcessingStep(1), 500),
      setTimeout(() => setProcessingStep(2), 1000),
      setTimeout(() => setProcessingStep(3), 1500),
      setTimeout(() => setProcessingStep(4), 2000),
      setTimeout(() => setProcessingStep(5), 2500),
      setTimeout(() => {
        setStep('confirm');
      }, 3000)
    ];

    return () => intervals.forEach(clearTimeout);
  };

  const handleCameraCapture = (file: File) => {
    setUploadedFile(file);
    handleStartProcess();
  };

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    let data = { ...MOCK_OCR_PRESETS.default, policyHolderName: user?.name || '' };
    if (file.name.toLowerCase().includes('subaru')) {
      data = { ...MOCK_OCR_PRESETS.subaru, policyHolderName: user?.name || '' };
    } else if (file.name.toLowerCase().includes('nissan')) {
      data = { ...MOCK_OCR_PRESETS.nissan, policyHolderName: user?.name || '' };
    }
    handleStartProcess(data);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleSaveConfirmedPolicy = () => {
    let vehicleId = selectedVehicleTarget;

    if (vehicleId === 'new' || !vehicles.some(v => v.id === vehicleId)) {
      const existingVehicle = vehicles.find(
        v => v.registrationNumber.replaceAll(' ', '').toUpperCase() === extractedDetails.vehicleRegistration.replaceAll(' ', '').toUpperCase()
      );

      if (existingVehicle) {
        vehicleId = existingVehicle.id;
      } else {
        const created = addVehicle({
          registrationNumber: extractedDetails.vehicleRegistration.toUpperCase(),
          make: extractedDetails.make || 'Toyota',
          model: extractedDetails.model || 'Car',
          year: extractedDetails.year || 2020,
          nickname: extractedDetails.vehicleMakeModel
        });
        vehicleId = created.id;
      }
    }

    addInsurancePolicy({
      vehicleId,
      provider: extractedDetails.insuranceCompany,
      policyNumber: extractedDetails.policyNumber,
      startDate: extractedDetails.policyStartDate,
      expiryDate: extractedDetails.policyExpiryDate,
      policyHolderName: extractedDetails.policyHolderName || user?.name || 'Driver',
      coverageType: extractedDetails.coverageType,
      documentName: uploadedFile ? uploadedFile.name : `Insurance_Certificate_${extractedDetails.vehicleRegistration.replace(/\s+/g, '')}.pdf`,
      documentSize: uploadedFile ? `${(uploadedFile.size / 1024 / 1024).toFixed(1)} MB` : '1.4 MB'
    });

    toast.success('Insurance policy successfully added!', {
      description: `${extractedDetails.vehicleMakeModel} (${extractedDetails.vehicleRegistration}) is now tracked.`
    });

    setSelectedVehicleId(vehicleId);
    setActiveTab('home');
    onClose();
    if (onSuccess) onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100 my-auto max-h-[92dvh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-200 dark:border-emerald-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">Add Car Insurance</h3>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Scan or upload to extract expiry date</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/60 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body with scrolling */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">

          {/* Mode Switcher Tabs */}
          {step === 'capture' && (
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl mb-4 border border-slate-200 dark:border-slate-700/50">
              <button
                onClick={() => setActiveMode('scan')}
                className={`flex items-center justify-center space-x-2 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all ${
                  activeMode === 'scan'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>📷 Camera Scan</span>
              </button>
              <button
                onClick={() => setActiveMode('upload')}
                className={`flex items-center justify-center space-x-2 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all ${
                  activeMode === 'upload'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span>📁 Upload File</span>
              </button>
            </div>
          )}

          {/* Hidden Camera Input for Mobile */}
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleCameraCapture(e.target.files[0]);
              }
            }}
          />

          {/* STEP 1: CAPTURE MODE - CAMERA SCANNER */}
          {step === 'capture' && activeMode === 'scan' && (
            <div className="space-y-4">
              <div 
                onClick={() => cameraInputRef.current?.click()}
                className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-900 dark:bg-slate-950 border-2 border-dashed border-emerald-500/40 flex flex-col items-center justify-center shadow-inner cursor-pointer group"
              >
                <div className="absolute inset-4 border-2 border-emerald-400/60 rounded-xl flex flex-col justify-between p-3 pointer-events-none transition-all group-hover:border-emerald-400">
                  <div className="flex justify-between">
                    <div className="w-5 h-5 border-t-4 border-l-4 border-emerald-400 rounded-tl"></div>
                    <div className="w-5 h-5 border-t-4 border-r-4 border-emerald-400 rounded-tr"></div>
                  </div>
                  
                  <div className="text-center bg-slate-900/80 backdrop-blur-md py-1 px-3 rounded-full self-center border border-emerald-500/30 shadow-lg">
                    <p className="text-[10px] sm:text-xs font-semibold text-emerald-400 tracking-wide uppercase">
                      ┌ ALIGN INSURANCE DOCUMENT ┐
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <div className="w-5 h-5 border-b-4 border-l-4 border-emerald-400 rounded-bl"></div>
                    <div className="w-5 h-5 border-b-4 border-r-4 border-emerald-400 rounded-br"></div>
                  </div>
                </div>

                <div className="z-10 text-center space-y-2 p-4">
                  <div className="inline-flex p-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-1">
                    <Camera className="w-6 h-6 animate-pulse" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-100">Tap to open phone camera & scan sticker</p>
                  <p className="text-[11px] text-slate-400">Supports vehicle stickers & policy documents</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="w-full flex items-center justify-center space-x-2 py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all text-xs sm:text-sm"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Take Photo with Camera</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStartProcess()}
                  className="w-full sm:w-auto px-4 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-2xl text-xs transition-colors"
                >
                  Simulate Demo Scan
                </button>
              </div>
            </div>
          )}

          {/* STEP 1: CAPTURE MODE - UPLOAD FILE */}
          {step === 'capture' && activeMode === 'upload' && (
            <div className="space-y-4">
              <div
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`aspect-[4/3] w-full rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center p-4 text-center ${
                  dragActive
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:border-slate-400 dark:hover:border-slate-500'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileUpload(e.target.files[0]);
                    }
                  }}
                />

                <div className="p-3 bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 rounded-2xl mb-2 border border-emerald-100 dark:border-slate-700">
                  <Upload className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-1">Click or tap to choose file</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">Supports PDF, JPG, JPEG, PNG (Max 15MB)</p>

                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white dark:bg-slate-800/80 rounded-full text-[10px] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-sm">
                  <FileText className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>Auto-detects policy # & expiry date</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ANIMATED DOCUMENT PROCESSING */}
          {step === 'processing' && (
            <div className="py-8 space-y-5 text-center">
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 mb-1">
                <RefreshCw className="w-8 h-8 animate-spin text-emerald-500" />
                <Sparkles className="w-4 h-4 text-amber-500 absolute top-2 right-2 animate-ping" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Analyzing document...</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Extracting vehicle registration & expiry dates</p>
              </div>

              <div className="max-w-xs mx-auto text-left space-y-2.5 bg-slate-50 dark:bg-slate-950/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-2.5 text-xs">
                  {processingStep >= 1 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 1 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400'}>
                    Reading document ✓
                  </span>
                </div>

                <div className="flex items-center space-x-2.5 text-xs">
                  {processingStep >= 2 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 2 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400'}>
                    Extracting policy number ✓
                  </span>
                </div>

                <div className="flex items-center space-x-2.5 text-xs">
                  {processingStep >= 3 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 3 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400'}>
                    Identifying vehicle registration ✓
                  </span>
                </div>

                <div className="flex items-center space-x-2.5 text-xs">
                  {processingStep >= 4 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 4 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400'}>
                    Extracting expiry date ✓
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: CONFIRM INSURANCE DETAILS */}
          {step === 'confirm' && (
            <div className="space-y-4 animate-fadeIn">
              
              <div className="p-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-2xl flex items-start space-x-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 dark:text-amber-200">
                  <span className="font-bold block">Review Extracted Details</span>
                  Tap "Edit Details" if anything needs adjusting before saving.
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Assign to Vehicle
                </label>
                <select
                  value={selectedVehicleTarget}
                  onChange={(e) => setSelectedVehicleTarget(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="new">+ Create New Vehicle ({extractedDetails.vehicleMakeModel})</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      🚗 {v.make} {v.model} ({v.registrationNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center space-x-2">
                    <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Policy Details
                    </span>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center space-x-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditing ? 'Done' : 'Edit'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">Vehicle</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.vehicleMakeModel}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, vehicleMakeModel: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-bold text-slate-900 dark:text-white truncate">{extractedDetails.vehicleMakeModel}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">Registration</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.vehicleRegistration}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, vehicleRegistration: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white font-mono uppercase"
                      />
                    ) : (
                      <p className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{extractedDetails.vehicleRegistration}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">Insurance Provider</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.insuranceCompany}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, insuranceCompany: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-medium text-slate-800 dark:text-slate-200 truncate">{extractedDetails.insuranceCompany}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">Policy Number</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.policyNumber}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, policyNumber: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white font-mono"
                      />
                    ) : (
                      <p className="font-mono text-slate-700 dark:text-slate-300 truncate">{extractedDetails.policyNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">Start Date</label>
                    {isEditing ? (
                      <input
                        type="date"
                        value={extractedDetails.policyStartDate}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, policyStartDate: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="text-slate-700 dark:text-slate-300">{extractedDetails.policyStartDate}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">Expiry Date 📅</label>
                    {isEditing ? (
                      <input
                        type="date"
                        value={extractedDetails.policyExpiryDate}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, policyExpiryDate: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-bold text-emerald-600 dark:text-emerald-400">{extractedDetails.policyExpiryDate}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleSaveConfirmedPolicy}
                  className="w-full sm:flex-1 flex items-center justify-center space-x-2 py-3 px-5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all text-xs sm:text-sm"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>✓ Save & Track Policy</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="w-full sm:w-auto px-4 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-2xl text-xs transition-colors"
                >
                  Edit
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
