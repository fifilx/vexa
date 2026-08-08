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
  RefreshCw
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
    year: 2018,
    policyStartDate: '2025-09-01',
    policyExpiryDate: '2026-08-31',
    policyHolderName: 'Fiona Mbae',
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
    year: 2020,
    policyStartDate: '2025-08-14',
    policyExpiryDate: '2026-08-13',
    policyHolderName: 'Fiona Mbae',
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
    year: 2017,
    policyStartDate: '2026-08-08',
    policyExpiryDate: '2027-08-07',
    policyHolderName: 'Fiona Mbae',
    coverageType: 'Comprehensive Insurance',
    confidenceScore: 97
  }
};

export const InsuranceScannerModal: React.FC<Props> = ({ isOpen, onClose, onSuccess, preselectedVehicleId }) => {
  const { vehicles, addVehicle, addInsurancePolicy, setActiveTab, setSelectedVehicleId } = useVexa();
  const [activeMode, setActiveMode] = useState<'scan' | 'upload'>('scan');
  const [step, setStep] = useState<'capture' | 'processing' | 'confirm'>('capture');
  const [isCapturing, setIsCapturing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const [processingStep, setProcessingStep] = useState(0);
  const [extractedDetails, setExtractedDetails] = useState<OCRResult>(MOCK_OCR_PRESETS.default);
  const [selectedVehicleTarget, setSelectedVehicleTarget] = useState<string>(preselectedVehicleId || 'new');
  const [isEditing, setIsEditing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleStartProcess = (ocrData?: OCRResult) => {
    setStep('processing');
    setProcessingStep(0);

    const preset = ocrData || MOCK_OCR_PRESETS.default;
    setExtractedDetails(preset);

    const intervals = [
      setTimeout(() => setProcessingStep(1), 600),
      setTimeout(() => setProcessingStep(2), 1200),
      setTimeout(() => setProcessingStep(3), 1800),
      setTimeout(() => setProcessingStep(4), 2400),
      setTimeout(() => setProcessingStep(5), 3000),
      setTimeout(() => {
        setStep('confirm');
      }, 3600)
    ];

    return () => intervals.forEach(clearTimeout);
  };

  const handleCaptureShutter = () => {
    setIsCapturing(true);
    setTimeout(() => {
      setIsCapturing(false);
      handleStartProcess();
    }, 800);
  };

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    let data = MOCK_OCR_PRESETS.default;
    if (file.name.toLowerCase().includes('subaru')) {
      data = MOCK_OCR_PRESETS.subaru;
    } else if (file.name.toLowerCase().includes('nissan')) {
      data = MOCK_OCR_PRESETS.nissan;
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
          registrationNumber: extractedDetails.vehicleRegistration,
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
      policyHolderName: extractedDetails.policyHolderName,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-200 dark:border-emerald-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Add Car Insurance</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Scan or upload to automatically extract expiry date</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/60 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">

          {/* Mode Switcher Tabs */}
          {step === 'capture' && (
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl mb-6 border border-slate-200 dark:border-slate-700/50">
              <button
                onClick={() => setActiveMode('scan')}
                className={`flex items-center justify-center space-x-2 py-3 rounded-xl font-medium text-sm transition-all ${
                  activeMode === 'scan'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>📷 Scan Document</span>
              </button>
              <button
                onClick={() => setActiveMode('upload')}
                className={`flex items-center justify-center space-x-2 py-3 rounded-xl font-medium text-sm transition-all ${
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

          {/* STEP 1: CAPTURE MODE - CAMERA SCANNER */}
          {step === 'capture' && activeMode === 'scan' && (
            <div className="space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-900 dark:bg-slate-950 border-2 border-dashed border-emerald-500/40 flex flex-col items-center justify-center shadow-inner group">
                
                <div className="absolute inset-4 border-2 border-emerald-400/60 rounded-xl flex flex-col justify-between p-3 pointer-events-none transition-all group-hover:border-emerald-400">
                  <div className="flex justify-between">
                    <div className="w-6 h-6 border-t-4 border-l-4 border-emerald-400 rounded-tl"></div>
                    <div className="w-6 h-6 border-t-4 border-r-4 border-emerald-400 rounded-tr"></div>
                  </div>
                  
                  <div className="text-center bg-slate-900/80 backdrop-blur-md py-1.5 px-4 rounded-full self-center border border-emerald-500/30 shadow-lg">
                    <p className="text-xs font-semibold text-emerald-400 tracking-wide uppercase">
                      ┌ DOCUMENT HERE ┐
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <div className="w-6 h-6 border-b-4 border-l-4 border-emerald-400 rounded-bl"></div>
                    <div className="w-6 h-6 border-b-4 border-r-4 border-emerald-400 rounded-br"></div>
                  </div>
                </div>

                <div className="absolute inset-x-4 top-1/4 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10b981] animate-pulse"></div>

                <div className="z-10 text-center space-y-2 p-6">
                  <div className="inline-flex p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2">
                    <Camera className="w-8 h-8 animate-bounce" />
                  </div>
                  <p className="text-sm font-medium text-slate-100">Point camera at your insurance sticker or policy document</p>
                  <p className="text-xs text-slate-400">Keep document flat, clear, and well-lit</p>
                </div>

                {isCapturing && (
                  <div className="absolute inset-0 bg-white animate-ping opacity-75"></div>
                )}
              </div>

              <div className="flex items-center justify-center pt-2">
                <button
                  onClick={handleCaptureShutter}
                  disabled={isCapturing}
                  className="flex items-center justify-center space-x-3 px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all transform active:scale-95"
                >
                  <div className="w-4 h-4 rounded-full bg-white animate-pulse"></div>
                  <span>● Capture & Extract OCR</span>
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
                className={`aspect-[4/3] w-full rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center p-6 text-center ${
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

                <div className="p-4 bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 rounded-2xl mb-3 border border-emerald-100 dark:border-slate-700">
                  <Upload className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">Click or drag insurance document here</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Supports PDF, JPG, JPEG, PNG (Max 15MB)</p>

                <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white dark:bg-slate-800/80 rounded-full text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-sm">
                  <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Auto-detects provider, policy # & expiry date</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ANIMATED DOCUMENT PROCESSING */}
          {step === 'processing' && (
            <div className="py-10 space-y-6 text-center">
              <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 mb-2">
                <RefreshCw className="w-10 h-10 animate-spin text-emerald-500" />
                <Sparkles className="w-5 h-5 text-amber-500 absolute top-2 right-2 animate-ping" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Analyzing your insurance document...</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Extracting key vehicle policy parameters</p>
              </div>

              <div className="max-w-xs mx-auto text-left space-y-3 bg-slate-50 dark:bg-slate-950/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-3 text-sm">
                  {processingStep >= 1 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 1 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400 dark:text-slate-500'}>
                    Uploading document ✓
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  {processingStep >= 2 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 2 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400 dark:text-slate-500'}>
                    Reading document ✓
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  {processingStep >= 3 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 3 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400 dark:text-slate-500'}>
                    Finding policy number ✓
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  {processingStep >= 4 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 4 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400 dark:text-slate-500'}>
                    Finding vehicle registration ✓
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  {processingStep >= 5 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-700 shrink-0"></div>
                  )}
                  <span className={processingStep >= 5 ? 'text-slate-900 dark:text-slate-200 font-medium' : 'text-slate-400 dark:text-slate-500'}>
                    Finding expiry date ✓
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: CONFIRM INSURANCE DETAILS */}
          {step === 'confirm' && (
            <div className="space-y-5 animate-fadeIn">
              
              <div className="p-3.5 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-2xl flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 dark:text-amber-200">
                  <span className="font-bold block text-amber-950 dark:text-amber-300">We've extracted these details using OCR</span>
                  Please review carefully. If anything looks incorrect, tap "Edit Details" below to adjust before saving.
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Assign to Vehicle
                </label>
                <select
                  value={selectedVehicleTarget}
                  onChange={(e) => setSelectedVehicleTarget(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="new">+ Create New Vehicle ({extractedDetails.vehicleMakeModel})</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      🚗 {v.make} {v.model} ({v.registrationNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center space-x-2">
                    <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Extracted Policy Summary
                    </span>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center space-x-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditing ? 'Done Editing' : 'Edit Details'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Vehicle</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.vehicleMakeModel}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, vehicleMakeModel: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-bold text-slate-900 dark:text-white">{extractedDetails.vehicleMakeModel}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Registration</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.vehicleRegistration}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, vehicleRegistration: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{extractedDetails.vehicleRegistration}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Insurance Provider</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.insuranceCompany}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, insuranceCompany: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-medium text-slate-800 dark:text-slate-200">{extractedDetails.insuranceCompany}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Policy Number</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={extractedDetails.policyNumber}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, policyNumber: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-mono text-slate-700 dark:text-slate-300">{extractedDetails.policyNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Start Date</label>
                    {isEditing ? (
                      <input
                        type="date"
                        value={extractedDetails.policyStartDate}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, policyStartDate: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="text-slate-700 dark:text-slate-300">{extractedDetails.policyStartDate}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Expiry Date 📅</label>
                    {isEditing ? (
                      <input
                        type="date"
                        value={extractedDetails.policyExpiryDate}
                        onChange={(e) => setExtractedDetails({ ...extractedDetails, policyExpiryDate: e.target.value })}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <p className="font-bold text-emerald-600 dark:text-emerald-400">{extractedDetails.policyExpiryDate}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  onClick={handleSaveConfirmedPolicy}
                  className="w-full sm:w-auto flex-1 flex items-center justify-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>✓ Everything is correct</span>
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full sm:w-auto px-5 py-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-2xl border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  Edit Details
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
