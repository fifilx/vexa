export type Language = 'en' | 'sw' | 'fr';

export interface Translations {
  // Navigation & Header
  appName: string;
  appTagline: string;
  homeDashboard: string;
  myVehicles: string;
  documents: string;
  profileSettings: string;
  addInsurance: string;
  searchPlaceholder: string;
  clear: string;
  notifications: string;
  newNotifications: string;
  noNotifications: string;
  toggleTheme: string;
  signOut: string;
  navHome: string;
  navVehicles: string;
  navDocs: string;
  navProfile: string;

  // Home Dashboard
  helloUser: string;
  vexaProtected: string;
  dashboardSubheader: string;
  insuranceExpiresIn: string;
  days: string;
  expiredDaysAgo: string;
  policyExpiryDate: string;
  policyNumberLabel: string;
  viewInsuranceDetails: string;
  noVehiclesTitle: string;
  noVehiclesSub: string;
  addFirstVehicle: string;
  quickActions: string;
  scanDocument: string;
  scanPolicyCamera: string;
  uploadDocument: string;
  uploadFormatSupport: string;
  allRegisteredVehicles: string;
  sortedByExpiry: string;
  provider: string;
  details: string;
  renew: string;
  insuranceExpiredOn: string;
  statusActive: string;
  statusExpiringSoon: string;
  statusExpired: string;
  expiresInDays: string;

  // My Vehicles
  myVehiclesTitle: string;
  myVehiclesSub: string;
  addVehicleBtn: string;
  year: string;
  removeVehicleConfirm: string;
  vehicleRemoved: string;
  currentInsurance: string;
  noActivePolicy: string;
  scanAttachInsurance: string;
  updatePolicy: string;
  viewDetails: string;
  addNewVehicleModalTitle: string;
  registrationNumberLabel: string;
  makeLabel: string;
  modelLabel: string;
  yearLabel: string;
  nicknameLabel: string;
  attachPolicyNow: string;
  policyHolderLabel: string;
  startDateLabel: string;
  expiryDateLabel: string;
  cancel: string;
  saveVehicle: string;
  fillRequiredFields: string;

  // Documents
  myDocumentsTitle: string;
  myDocumentsSub: string;
  allVehiclesFilter: string;
  downloadingDoc: string;
  viewDoc: string;
  downloadDoc: string;
  verifiedDigitalCopy: string;

  // Policy Detail Modal
  insuranceStatus: string;
  activeStatusBadge: string;
  expiringStatusBadge: string;
  expiredStatusBadge: string;
  insuranceExpiredBannerTitle: string;
  insuranceExpiredBannerSub: string;
  uploadNewCertBtn: string;
  insuranceProvider: string;
  policyStartDate: string;
  coverageType: string;
  viewDocument: string;
  downloadDocument: string;
  insuranceHistoryTimeline: string;
  currentPolicyBadge: string;
  expiredBadge: string;
  verifiedDigitalCertBadge: string;

  // Scanner Modal
  addCarInsuranceTitle: string;
  scanOrUploadSub: string;
  liveCameraTab: string;
  uploadFileTab: string;
  alignDocumentPrompt: string;
  snapPhotoBtn: string;
  selectGalleryBtn: string;
  demoScanBtn: string;
  clickOrDragFile: string;
  fileSupportHint: string;
  autoDetectHint: string;
  analyzingDocTitle: string;
  analyzingDocSub: string;
  readingDoc: string;
  extractingPolicyNum: string;
  identifyingReg: string;
  extractingExpiry: string;
  reviewExtractedTitle: string;
  reviewExtractedSub: string;
  assignToVehicle: string;
  createNewVehicleOpt: string;
  policyDetailsSummary: string;
  doneEdit: string;
  editDetails: string;
  saveAndTrackBtn: string;
  policyAddedSuccess: string;

  // Profile & Settings
  profileMemberBadge: string;
  logOutBtn: string;
  tabMyProfile: string;
  tabReminders: string;
  tabAppSettings: string;
  tabHelpFaq: string;
  accountInfoTitle: string;
  editProfile: string;
  fullNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  accountStatusLabel: string;
  verifiedProtected: string;
  saveChanges: string;
  profileUpdatedSuccess: string;
  reminderScheduleTitle: string;
  reminderScheduleSub: string;
  thirtyDaysBefore: string;
  fourteenDaysBefore: string;
  sevenDaysBefore: string;
  threeDaysBefore: string;
  onExpiryDateDay: string;
  pushPreviewTitle: string;
  pushPreviewText: string;
  justNow: string;
  preferencesSecurityTitle: string;
  appLanguageLabel: string;
  themeModeLabel: string;
  darkTheme: string;
  lightTheme: string;
  biometricLockLabel: string;
  faqTitle: string;
  needHelpTitle: string;
  support247: string;
  contactSupportBtn: string;
  supportChatInitiated: string;

  // Auth / Splash
  splashTagline: string;
  splashDescription: string;
  getStartedBtn: string;
  welcomeTitle: string;
  welcomeSub: string;
  signInBtn: string;
  createAccountBtn: string;
  signInTitle: string;
  signInSub: string;
  passwordLabel: string;
  repeatPasswordLabel: string;
  dontHaveAccount: string;
  alreadyHaveAccount: string;
  creatingAccountBtn: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: 'Vexa',
    appTagline: 'Never miss your car insurance renewal.',
    homeDashboard: 'Home Dashboard',
    myVehicles: 'My Vehicles',
    documents: 'Documents',
    profileSettings: 'Profile & Settings',
    addInsurance: 'Add Insurance',
    searchPlaceholder: 'Search vehicle reg (KDA 123A), provider (Jubilee)...',
    clear: 'Clear',
    notifications: 'Notifications',
    newNotifications: 'new',
    noNotifications: 'No notifications yet',
    toggleTheme: 'Toggle Theme',
    signOut: 'Sign out',
    navHome: 'Home',
    navVehicles: 'Vehicles',
    navDocs: 'Docs',
    navProfile: 'Profile',

    helloUser: 'Hello, {name} 👋',
    vexaProtected: 'Vexa Protected',
    dashboardSubheader: 'Keep track of your car insurance policies and expiry dates in one place.',
    insuranceExpiresIn: 'Insurance Expires In',
    days: 'days',
    expiredDaysAgo: 'Expired {days} days ago',
    policyExpiryDate: 'Policy Expiry Date',
    policyNumberLabel: 'Policy #',
    viewInsuranceDetails: 'View Insurance Details',
    noVehiclesTitle: 'No Vehicles Registered Yet',
    noVehiclesSub: 'Add your first vehicle and upload your insurance certificate to start tracking.',
    addFirstVehicle: '+ Add Vehicle Insurance',
    quickActions: 'Quick Actions',
    scanDocument: 'Scan Document',
    scanPolicyCamera: 'Scan policy with camera OCR',
    uploadDocument: 'Upload Document',
    uploadFormatSupport: 'PDF, JPG, JPEG, PNG support',
    allRegisteredVehicles: 'All Registered Vehicles',
    sortedByExpiry: 'Sorted by expiry date',
    provider: 'Provider',
    details: 'Details',
    renew: 'Renew',
    insuranceExpiredOn: '🚨 Insurance Expired on {date}',
    statusActive: '🟢 Active',
    statusExpiringSoon: '🟠 Expiring Soon',
    statusExpired: '🔴 Expired',
    expiresInDays: 'Expires in {days} days',

    myVehiclesTitle: 'My Vehicles',
    myVehiclesSub: 'Registered vehicles in your Vexa account',
    addVehicleBtn: '+ Add Vehicle',
    year: 'Year',
    removeVehicleConfirm: 'Remove {name} ({reg})?',
    vehicleRemoved: 'Vehicle removed',
    currentInsurance: 'Current Insurance',
    noActivePolicy: 'No active insurance certificate attached',
    scanAttachInsurance: '+ Scan / Attach Insurance',
    updatePolicy: 'Update Policy',
    viewDetails: 'View Details',
    addNewVehicleModalTitle: 'Add New Vehicle',
    registrationNumberLabel: 'Registration Number *',
    makeLabel: 'Make *',
    modelLabel: 'Model *',
    yearLabel: 'Year',
    nicknameLabel: 'Optional Nickname',
    attachPolicyNow: 'Attach Insurance Policy Details Now',
    policyHolderLabel: 'Policy Holder',
    startDateLabel: 'Start Date',
    expiryDateLabel: 'Expiry Date 📅',
    cancel: 'Cancel',
    saveVehicle: 'Save Vehicle',
    fillRequiredFields: 'Please enter registration, make, and model',

    myDocumentsTitle: 'My Documents',
    myDocumentsSub: 'Access and download your uploaded vehicle insurance certificates anytime',
    allVehiclesFilter: 'All Vehicles',
    downloadingDoc: 'Downloading {title}...',
    viewDoc: 'View Document',
    downloadDoc: 'Download File',
    verifiedDigitalCopy: 'Digital Copy Verified by Vexa',

    insuranceStatus: 'Insurance Status',
    activeStatusBadge: '🟢 ACTIVE ({days} days remaining)',
    expiringStatusBadge: '🟠 EXPIRING SOON ({days} days remaining)',
    expiredStatusBadge: '🔴 EXPIRED ({days} days ago)',
    insuranceExpiredBannerTitle: '🚨 Your insurance has expired!',
    insuranceExpiredBannerSub: 'Expired on {date}. Renew your cover now to stay legally protected on the road.',
    uploadNewCertBtn: 'Upload New Insurance Certificate',
    insuranceProvider: 'Insurance Provider',
    policyStartDate: 'Policy Start Date',
    coverageType: 'Coverage Type',
    viewDocument: 'View Document',
    downloadDocument: 'Download Document',
    insuranceHistoryTimeline: 'Insurance History Timeline',
    currentPolicyBadge: '🟢 Current Policy',
    expiredBadge: '⚪ Expired',
    verifiedDigitalCertBadge: '✓ VERIFIED DIGITAL INSURANCE CERTIFICATE • VEXA',

    addCarInsuranceTitle: 'Add Car Insurance',
    scanOrUploadSub: 'Live camera scan or document upload',
    liveCameraTab: '📷 Live Camera',
    uploadFileTab: '📁 Upload File',
    alignDocumentPrompt: '┌ ALIGN STICKER / POLICY HERE ┐',
    snapPhotoBtn: '● Snap Photo & Extract Details',
    selectGalleryBtn: 'Select Photo from Gallery',
    demoScanBtn: 'Demo Scan',
    clickOrDragFile: 'Click or tap to choose file',
    fileSupportHint: 'Supports PDF, JPG, JPEG, PNG (Max 15MB)',
    autoDetectHint: 'Auto-detects policy # & expiry date',
    analyzingDocTitle: 'Analyzing document...',
    analyzingDocSub: 'Extracting vehicle registration & expiry dates',
    readingDoc: 'Reading document ✓',
    extractingPolicyNum: 'Extracting policy number ✓',
    identifyingReg: 'Identifying vehicle registration ✓',
    extractingExpiry: 'Extracting expiry date ✓',
    reviewExtractedTitle: 'Review Extracted Details',
    reviewExtractedSub: 'Tap "Edit" if anything needs adjusting before saving.',
    assignToVehicle: 'Assign to Vehicle',
    createNewVehicleOpt: '+ Create New Vehicle ({name})',
    policyDetailsSummary: 'Policy Details',
    doneEdit: 'Done',
    editDetails: 'Edit',
    saveAndTrackBtn: '✓ Save & Track Policy',
    policyAddedSuccess: 'Insurance policy successfully added!',

    profileMemberBadge: 'Vexa Car Protection Member',
    logOutBtn: 'Log Out',
    tabMyProfile: '👤 My Profile',
    tabReminders: '🔔 Reminders',
    tabAppSettings: '⚙️ App Settings',
    tabHelpFaq: '🆘 Help & FAQ',
    accountInfoTitle: 'Account Information',
    editProfile: 'Edit Profile',
    fullNameLabel: 'Full Name',
    emailLabel: 'Email Address',
    phoneLabel: 'Phone Number',
    accountStatusLabel: 'Account Status',
    verifiedProtected: '🟢 Verified & Protected',
    saveChanges: 'Save Changes',
    profileUpdatedSuccess: 'Profile updated successfully!',
    reminderScheduleTitle: 'Reminder Schedule',
    reminderScheduleSub: 'Choose when Vexa reminds you before your car insurance expires',
    thirtyDaysBefore: '☑️ 30 days before expiry',
    fourteenDaysBefore: '☑️ 14 days before expiry',
    sevenDaysBefore: '☑️ 7 days before expiry',
    threeDaysBefore: '☑️ 3 days before expiry',
    onExpiryDateDay: '☑️ On expiry date',
    pushPreviewTitle: 'Push Notification Preview',
    pushPreviewText: 'Your vehicle insurance expires in 7 days. Open Vexa to view your policy and renew on time.',
    justNow: 'Just now',
    preferencesSecurityTitle: 'Preferences & Security',
    appLanguageLabel: 'App Language',
    themeModeLabel: 'Theme Mode',
    darkTheme: 'Dark Theme 🌙',
    lightTheme: 'Light Theme ☀️',
    biometricLockLabel: 'Biometric / Passcode Lock',
    faqTitle: 'Frequently Asked Questions',
    needHelpTitle: 'Need help with your insurance policy?',
    support247: 'Our support team is available 24/7',
    contactSupportBtn: 'Contact Support',
    supportChatInitiated: 'Support chat initiated! Response team notified.',

    splashTagline: '“Never miss your car insurance renewal.”',
    splashDescription: 'Scan your policy once, extract expiry dates automatically, and get timely reminders before your cover runs out.',
    getStartedBtn: 'Get Started',
    welcomeTitle: 'Welcome to Vexa',
    welcomeSub: 'Manage all your vehicle insurance policies effortlessly',
    signInBtn: 'Sign In',
    createAccountBtn: 'Create Account',
    signInTitle: 'Sign In',
    signInSub: 'Access your saved insurance policies',
    passwordLabel: 'Password',
    repeatPasswordLabel: 'Confirm Password',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    creatingAccountBtn: 'Creating Account...'
  },

  sw: {
    appName: 'Vexa',
    appTagline: 'Usiwahi kusahau kufanya upya bima ya gari lako.',
    homeDashboard: 'Dashibodi Kuu',
    myVehicles: 'Magari Yangu',
    documents: 'Nyaraka',
    profileSettings: 'Wasifu na Mipangilio',
    addInsurance: 'Ongeza Bima',
    searchPlaceholder: 'Tafuta namba ya gari (KDA 123A), bima (Jubilee)...',
    clear: 'Futa',
    notifications: 'Taarifa',
    newNotifications: 'mpya',
    noNotifications: 'Hakuna taarifa bado',
    toggleTheme: 'Badili Mandhari',
    signOut: 'Toka',
    navHome: 'Mwanzo',
    navVehicles: 'Magari',
    navDocs: 'Nyaraka',
    navProfile: 'Wasifu',

    helloUser: 'Hujambo, {name} 👋',
    vexaProtected: 'Inalindwa na Vexa',
    dashboardSubheader: 'Fuatilia sera za bima ya gari lako na tarehe za mwisho sehemu moja.',
    insuranceExpiresIn: 'Bima Inaisha Baada Ya',
    days: 'siku',
    expiredDaysAgo: 'Iliisha siku {days} zilizopita',
    policyExpiryDate: 'Tarehe ya Kuisha kwa Bima',
    policyNumberLabel: 'Sera #',
    viewInsuranceDetails: 'Tazama Maelezo ya Bima',
    noVehiclesTitle: 'Bado Hakuna Gari Lililosajiliwa',
    noVehiclesSub: 'Ongeza gari lako la kwanza na upakie cheti cha bima kuanza kufuatilia.',
    addFirstVehicle: '+ Ongeza Bima ya Gari',
    quickActions: 'Hatua za Haraka',
    scanDocument: 'Skani Hati',
    scanPolicyCamera: 'Skani sera kwa kamera ya OCR',
    uploadDocument: 'Pakia Hati',
    uploadFormatSupport: 'Inakubali PDF, JPG, JPEG, PNG',
    allRegisteredVehicles: 'Magari Yote Yaliyosajiliwa',
    sortedByExpiry: 'Yamepangwa kwa tarehe ya mwisho',
    provider: 'Kampuni',
    details: 'Maelezo',
    renew: 'Fanya Upya',
    insuranceExpiredOn: '🚨 Bima Iliisha tarehe {date}',
    statusActive: '🟢 Inafanya Kazi',
    statusExpiringSoon: '🟠 Inaisha Karibuni',
    statusExpired: '🔴 Imeisha',
    expiresInDays: 'Inaisha baada ya siku {days}',

    myVehiclesTitle: 'Magari Yangu',
    myVehiclesSub: 'Magari yaliyosajiliwa kwenye akaunti yako ya Vexa',
    addVehicleBtn: '+ Ongeza Gari',
    year: 'Mwaka',
    removeVehicleConfirm: 'Ondoa {name} ({reg})?',
    vehicleRemoved: 'Gari limeondolewa',
    currentInsurance: 'Bima ya Sasa',
    noActivePolicy: 'Hakuna cheti cha bima kilichoambatanishwa',
    scanAttachInsurance: '+ Skani / Ambatanisha Bima',
    updatePolicy: 'Sasisha Sera',
    viewDetails: 'Tazama Maelezo',
    addNewVehicleModalTitle: 'Ongeza Gari Jipya',
    registrationNumberLabel: 'Namba ya Usajili *',
    makeLabel: 'Aina ya Gari (Make) *',
    modelLabel: 'Mfano (Model) *',
    yearLabel: 'Mwaka',
    nicknameLabel: 'Jina la Utani (Hiari)',
    attachPolicyNow: 'Ambatanisha Maelezo ya Bima Sasa',
    policyHolderLabel: 'Mwenye Bima',
    startDateLabel: 'Tarehe ya Kuanza',
    expiryDateLabel: 'Tarehe ya Kuisha 📅',
    cancel: 'Ghairi',
    saveVehicle: 'Hifadhi Gari',
    fillRequiredFields: 'Tafadhali jaza usajili, make, na model',

    myDocumentsTitle: 'Nyaraka Zangu',
    myDocumentsSub: 'Tazama na pakua vyeti vya bima ya gari lako wakati wowote',
    allVehiclesFilter: 'Magari Yote',
    downloadingDoc: 'Inapakua {title}...',
    viewDoc: 'Tazama Hati',
    downloadDoc: 'Pakua Faili',
    verifiedDigitalCopy: 'Nakala ya Kidijitali Imethibitishwa na Vexa',

    insuranceStatus: 'Hali ya Bima',
    activeStatusBadge: '🟢 INAFANYA KAZI (zimesalia siku {days})',
    expiringStatusBadge: '🟠 INAISHA KARIBUNI (zimesalia siku {days})',
    expiredStatusBadge: '🔴 IMEISHA (siku {days} zilizopita)',
    insuranceExpiredBannerTitle: '🚨 Bima yako imeisha!',
    insuranceExpiredBannerSub: 'Iliisha tarehe {date}. Fanya upya bima sasa ili uwe salama barabarani kisheria.',
    uploadNewCertBtn: 'Pakia Cheti Kipya cha Bima',
    insuranceProvider: 'Kampuni ya Bima',
    policyStartDate: 'Tarehe ya Kuanza Bima',
    coverageType: 'Aina ya Bima',
    viewDocument: 'Tazama Hati',
    downloadDocument: 'Pakua Hati',
    insuranceHistoryTimeline: 'Historia ya Bima Zilizopita',
    currentPolicyBadge: '🟢 Bima ya Sasa',
    expiredBadge: '⚪ Imeisha',
    verifiedDigitalCertBadge: '✓ CHETI CHA BIMA YA KIDIJITALI KIMETHIBITISHWA • VEXA',

    addCarInsuranceTitle: 'Ongeza Bima ya Gari',
    scanOrUploadSub: 'Skani kwa kamera au pakia hati',
    liveCameraTab: '📷 Kamera Moja kwa Moja',
    uploadFileTab: '📁 Pakia Faili',
    alignDocumentPrompt: '┌ WEKA STIKA / SERA HAPA ┐',
    snapPhotoBtn: '● Piga Picha na Chambua Maelezo',
    selectGalleryBtn: 'Chagua Picha Kutoka Gallery',
    demoScanBtn: 'Jaribio la Kuskani',
    clickOrDragFile: 'Bofya au gusa kuchagua faili',
    fileSupportHint: 'Inakubali PDF, JPG, JPEG, PNG (Upeo 15MB)',
    autoDetectHint: 'Inatambua namba ya sera na tarehe ya kuisha kiotomatiki',
    analyzingDocTitle: 'Inachambua hati...',
    analyzingDocSub: 'Inatoa namba ya gari na tarehe ya kuisha',
    readingDoc: 'Inasoma hati ✓',
    extractingPolicyNum: 'Inatoa namba ya sera ✓',
    identifyingReg: 'Inatambua namba ya usajili wa gari ✓',
    extractingExpiry: 'Inatoa tarehe ya kuisha ✓',
    reviewExtractedTitle: 'Kagua Maelezo Yaliyotolewa',
    reviewExtractedSub: 'Gusa "Hariri" kama kuna chochote kinachohitaji marekebisho.',
    assignToVehicle: 'Weka kwa Gari',
    createNewVehicleOpt: '+ Unda Gari Jipya ({name})',
    policyDetailsSummary: 'Muhtasari wa Sera',
    doneEdit: 'Nimemaliza',
    editDetails: 'Hariri',
    saveAndTrackBtn: '✓ Hifadhi na Fuatilia Sera',
    policyAddedSuccess: 'Sera ya bima imeongezwa kikamilifu!',

    profileMemberBadge: 'Mwanachama wa Ulinzi wa Vexa',
    logOutBtn: 'Toka kwenye Akaunti',
    tabMyProfile: '👤 Wasifu Wangu',
    tabReminders: '🔔 Vikumbusho',
    tabAppSettings: '⚙️ Mipangilio',
    tabHelpFaq: '🆘 Msaada na Maswali',
    accountInfoTitle: 'Taarifa za Akaunti',
    editProfile: 'Hariri Wasifu',
    fullNameLabel: 'Jina Kamili',
    emailLabel: 'Barua Pepe',
    phoneLabel: 'Nambari ya Simu',
    accountStatusLabel: 'Hali ya Akaunti',
    verifiedProtected: '🟢 Imethibitishwa na Kulindwa',
    saveChanges: 'Hifadhi Mabadiliko',
    profileUpdatedSuccess: 'Wasifu umesasishwa kikamilifu!',
    reminderScheduleTitle: 'Ratiba ya Vikumbusho',
    reminderScheduleSub: 'Chagua lini Vexa ikukumbushe kabla ya bima ya gari lako kuisha',
    thirtyDaysBefore: '☑️ Siku 30 kabla ya kuisha',
    fourteenDaysBefore: '☑️ Siku 14 kabla ya kuisha',
    sevenDaysBefore: '☑️ Siku 7 kabla ya kuisha',
    threeDaysBefore: '☑️ Siku 3 kabla ya kuisha',
    onExpiryDateDay: '☑️ Siku ya kuisha yenyewe',
    pushPreviewTitle: 'Mfano wa Taarifa ya Simu',
    pushPreviewText: 'Bima ya gari lako inaisha baada ya siku 7. Fungua Vexa kutazama sera yako na kuifanya upya kwa wakati.',
    justNow: 'Sasa hivi',
    preferencesSecurityTitle: 'Mapendeleo na Usalama',
    appLanguageLabel: 'Lugha ya Programu',
    themeModeLabel: 'Mfumo wa Mandhari',
    darkTheme: 'Mandhari ya Giza 🌙',
    lightTheme: 'Mandhari ya Mwangaza ☀️',
    biometricLockLabel: 'Kufunga kwa Alama ya Kidole / Nambari ya Siri',
    faqTitle: 'Maswali Yanayoulizwa Mara kwa Mara',
    needHelpTitle: 'Je, unahitaji usaidizi kuhusu bima yako?',
    support247: 'Timu yetu ya usaidizi inapatikana 24/7',
    contactSupportBtn: 'Wasiliana na Usaidizi',
    supportChatInitiated: 'Mazungumzo ya usaidizi yameanzishwa! Timu imearifiwa.',

    splashTagline: '“Usiwahi kusahau kufanya upya bima ya gari lako.”',
    splashDescription: 'Skani sera yako mara moja, pata tarehe za kuisha kiotomatiki, na upate vikumbusho kwa wakati kabla bima haijaisha.',
    getStartedBtn: 'Anza Sasa',
    welcomeTitle: 'Karibu Vexa',
    welcomeSub: 'Simamia sera zote za bima za magari yako kwa urahisi',
    signInBtn: 'Ingia',
    createAccountBtn: 'Fungua Akaunti',
    signInTitle: 'Ingia kwenye Akaunti',
    signInSub: 'Tazama sera zako za bima zilizohifadhiwa',
    passwordLabel: 'Nenosiri',
    repeatPasswordLabel: 'Thibitisha Nenosiri',
    dontHaveAccount: 'Huna akaunti bado?',
    alreadyHaveAccount: 'Tayari una akaunti?',
    creatingAccountBtn: 'Inaunda akaunti...'
  },

  fr: {
    appName: 'Vexa',
    appTagline: 'Ne manquez plus jamais le renouvellement de votre assurance automobile.',
    homeDashboard: 'Tableau de Bord',
    myVehicles: 'Mes Véhicules',
    documents: 'Documents',
    profileSettings: 'Profil & Paramètres',
    addInsurance: 'Ajouter une Assurance',
    searchPlaceholder: 'Rechercher immatriculation (KDA 123A), assureur...',
    clear: 'Effacer',
    notifications: 'Notifications',
    newNotifications: 'nouveaux',
    noNotifications: 'Aucune notification pour le moment',
    toggleTheme: 'Changer de Thème',
    signOut: 'Se déconnecter',
    navHome: 'Accueil',
    navVehicles: 'Véhicules',
    navDocs: 'Docs',
    navProfile: 'Profil',

    helloUser: 'Bonjour, {name} 👋',
    vexaProtected: 'Protégé par Vexa',
    dashboardSubheader: 'Suivez vos contrats d’assurance automobile et vos dates d’échéance en un seul endroit.',
    insuranceExpiresIn: 'L’assurance expire dans',
    days: 'jours',
    expiredDaysAgo: 'Expirée depuis {days} jours',
    policyExpiryDate: 'Date d’échéance du contrat',
    policyNumberLabel: 'N° de police',
    viewInsuranceDetails: 'Voir les Détails de l’Assurance',
    noVehiclesTitle: 'Aucun Véhicule Enregistré',
    noVehiclesSub: 'Ajoutez votre premier véhicule et téléchargez votre certificat d’assurance pour commencer.',
    addFirstVehicle: '+ Ajouter une Assurance Véhicule',
    quickActions: 'Actions Rapides',
    scanDocument: 'Scanner le Document',
    scanPolicyCamera: 'Scanner la police par OCR caméra',
    uploadDocument: 'Téléverser un Fichier',
    uploadFormatSupport: 'Prend en charge PDF, JPG, JPEG, PNG',
    allRegisteredVehicles: 'Tous les Véhicules Enregistrés',
    sortedByExpiry: 'Triés par date d’échéance',
    provider: 'Assureur',
    details: 'Détails',
    renew: 'Renouveler',
    insuranceExpiredOn: '🚨 Assurance Expirée le {date}',
    statusActive: '🟢 Active',
    statusExpiringSoon: '🟠 Expire Bientôt',
    statusExpired: '🔴 Expirée',
    expiresInDays: 'Expire dans {days} jours',

    myVehiclesTitle: 'Mes Véhicules',
    myVehiclesSub: 'Véhicules enregistrés sur votre compte Vexa',
    addVehicleBtn: '+ Ajouter un Véhicule',
    year: 'Année',
    removeVehicleConfirm: 'Supprimer {name} ({reg}) ?',
    vehicleRemoved: 'Véhicule supprimé',
    currentInsurance: 'Assurance Actuelle',
    noActivePolicy: 'Aucun certificat d’assurance actif joint',
    scanAttachInsurance: '+ Scanner / Joindre l’Assurance',
    updatePolicy: 'Mettre à Jour la Police',
    viewDetails: 'Voir les Détails',
    addNewVehicleModalTitle: 'Ajouter un Nouveau Véhicule',
    registrationNumberLabel: 'Numéro d’Immatriculation *',
    makeLabel: 'Marque *',
    modelLabel: 'Modèle *',
    yearLabel: 'Année',
    nicknameLabel: 'Surnom Optionnel',
    attachPolicyNow: 'Joindre les détails de l’assurance maintenant',
    policyHolderLabel: 'Souscripteur',
    startDateLabel: 'Date de Début',
    expiryDateLabel: 'Date d’Échéance 📅',
    cancel: 'Annuler',
    saveVehicle: 'Enregistrer le Véhicule',
    fillRequiredFields: 'Veuillez saisir l’immatriculation, la marque et le modèle',

    myDocumentsTitle: 'Mes Documents',
    myDocumentsSub: 'Consultez et téléchargez vos certificats d’assurance à tout moment',
    allVehiclesFilter: 'Tous les Véhicules',
    downloadingDoc: 'Téléchargement de {title}...',
    viewDoc: 'Voir le Document',
    downloadDoc: 'Télécharger le Fichier',
    verifiedDigitalCopy: 'Copie Numérique Vérifiée par Vexa',

    insuranceStatus: 'Statut de l’Assurance',
    activeStatusBadge: '🟢 ACTIVE ({days} jours restants)',
    expiringStatusBadge: '🟠 EXPIRE BIENTÔT ({days} jours restants)',
    expiredStatusBadge: '🔴 EXPIRÉE (depuis {days} jours)',
    insuranceExpiredBannerTitle: '🚨 Votre assurance a expiré !',
    insuranceExpiredBannerSub: 'A expiré le {date}. Renouvelez votre couverture pour rester en conformité légale.',
    uploadNewCertBtn: 'Téléverser un Nouveau Certificat',
    insuranceProvider: 'Compagnie d’Assurance',
    policyStartDate: 'Date d’Effet de la Police',
    coverageType: 'Type de Couverture',
    viewDocument: 'Voir le Document',
    downloadDocument: 'Télécharger le Document',
    insuranceHistoryTimeline: 'Historique des Assurances',
    currentPolicyBadge: '🟢 Police Actuelle',
    expiredBadge: '⚪ Expirée',
    verifiedDigitalCertBadge: '✓ CERTIFICAT D’ASSURANCE NUMÉRIQUE VÉRIFIÉ • VEXA',

    addCarInsuranceTitle: 'Ajouter une Assurance',
    scanOrUploadSub: 'Scan caméra en direct ou téléversement de fichier',
    liveCameraTab: '📷 Caméra en Direct',
    uploadFileTab: '📁 Téléverser un Fichier',
    alignDocumentPrompt: '┌ ALIGNER LA VIGNETTE / LE CONTRAT ICI ┐',
    snapPhotoBtn: '● Prendre la Photo & Extraire les Données',
    selectGalleryBtn: 'Sélectionner depuis la Galerie',
    demoScanBtn: 'Scan de Démonstration',
    clickOrDragFile: 'Cliquez ou appuyez pour choisir un fichier',
    fileSupportHint: 'Prend en charge PDF, JPG, JPEG, PNG (Max 15 Mo)',
    autoDetectHint: 'Détecte automatiquement le n° de police et la date d’échéance',
    analyzingDocTitle: 'Analyse du document...',
    analyzingDocSub: 'Extraction de l’immatriculation et de la date d’échéance',
    readingDoc: 'Lecture du document ✓',
    extractingPolicyNum: 'Extraction du numéro de police ✓',
    identifyingReg: 'Identification de l’immatriculation ✓',
    extractingExpiry: 'Extraction de la date d’échéance ✓',
    reviewExtractedTitle: 'Vérifier les Détails Extraits',
    reviewExtractedSub: 'Appuyez sur "Modifier" si des corrections sont nécessaires avant d’enregistrer.',
    assignToVehicle: 'Attribuer au Véhicule',
    createNewVehicleOpt: '+ Créer un Nouveau Véhicule ({name})',
    policyDetailsSummary: 'Résumé de la Police',
    doneEdit: 'Terminé',
    editDetails: 'Modifier',
    saveAndTrackBtn: '✓ Enregistrer & Suivre la Police',
    policyAddedSuccess: 'Police d’assurance ajoutée avec succès !',

    profileMemberBadge: 'Membre Protection Auto Vexa',
    logOutBtn: 'Se Déconnecter',
    tabMyProfile: '👤 Mon Profil',
    tabReminders: '🔔 Rappels',
    tabAppSettings: '⚙️ Paramètres',
    tabHelpFaq: '🆘 Aide & FAQ',
    accountInfoTitle: 'Informations du Compte',
    editProfile: 'Modifier le Profil',
    fullNameLabel: 'Nom Complet',
    emailLabel: 'Adresse E-mail',
    phoneLabel: 'Numéro de Téléphone',
    accountStatusLabel: 'Statut du Compte',
    verifiedProtected: '🟢 Vérifié & Protégé',
    saveChanges: 'Enregistrer les Modifications',
    profileUpdatedSuccess: 'Profil mis à jour avec succès !',
    reminderScheduleTitle: 'Calendrier des Rappels',
    reminderScheduleSub: 'Choisissez quand Vexa doit vous rappeler avant l’expiration de votre assurance',
    thirtyDaysBefore: '☑️ 30 jours avant l’échéance',
    fourteenDaysBefore: '☑️ 14 jours avant l’échéance',
    sevenDaysBefore: '☑️ 7 jours avant l’échéance',
    threeDaysBefore: '☑️ 3 jours avant l’échéance',
    onExpiryDateDay: '☑️ Le jour de l’échéance',
    pushPreviewTitle: 'Aperçu de la Notification Push',
    pushPreviewText: 'L’assurance de votre véhicule expire dans 7 jours. Ouvrez Vexa pour renouveler à temps.',
    justNow: 'À l’instant',
    preferencesSecurityTitle: 'Préférences & Sécurité',
    appLanguageLabel: 'Langue de l’Application',
    themeModeLabel: 'Mode de Thème',
    darkTheme: 'Thème Sombre 🌙',
    lightTheme: 'Thème Clair ☀️',
    biometricLockLabel: 'Verrouillage Biométrique / Code',
    faqTitle: 'Foire Aux Questions',
    needHelpTitle: 'Besoin d’aide pour votre assurance ?',
    support247: 'Notre équipe de support est disponible 24h/24 et 7j/7',
    contactSupportBtn: 'Contacter le Support',
    supportChatInitiated: 'Chat de support ouvert ! Équipe alertée.',

    splashTagline: '« Ne manquez plus jamais le renouvellement de votre assurance automobile. »',
    splashDescription: 'Scannez votre contrat une seule fois, extrayez les dates automatiquement et recevez des rappels avant l’échéance.',
    getStartedBtn: 'Commencer',
    welcomeTitle: 'Bienvenue sur Vexa',
    welcomeSub: 'Gérez toutes vos polices d’assurance automobile sans effort',
    signInBtn: 'Se Connecter',
    createAccountBtn: 'Créer un Compte',
    signInTitle: 'Connexion',
    signInSub: 'Accédez à vos polices d’assurance enregistrées',
    passwordLabel: 'Mot de passe',
    repeatPasswordLabel: 'Confirmer le mot de passe',
    dontHaveAccount: 'Vous n’avez pas de compte ?',
    alreadyHaveAccount: 'Vous avez déjà un compte ?',
    creatingAccountBtn: 'Création du compte...'
  }
};
