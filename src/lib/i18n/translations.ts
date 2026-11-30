export type LanguageCode = "id" | "en" | "ms" | "ja" | "de";

export type LanguageInfo = {
  code: LanguageCode;
  name: string;
  nativeName: string;
  currencies: string;
  locale: string;
};

export const LANGUAGE_COOKIE_NAME = "cflow_language";

export const LANGUAGES: Record<LanguageCode, LanguageInfo> = {
  id: {
    code: "id",
    name: "Indonesian",
    nativeName: "Bahasa Indonesia",
    currencies: "IDR",
    locale: "id-ID",
  },
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    currencies: "USD · SGD · AUD · GBP",
    locale: "en-US",
  },
  ms: {
    code: "ms",
    name: "Malay",
    nativeName: "Bahasa Melayu",
    currencies: "MYR",
    locale: "ms-MY",
  },
  ja: {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    currencies: "JPY",
    locale: "ja-JP",
  },
  de: {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    currencies: "EUR",
    locale: "de-DE",
  },
};

export function isValidLanguage(value: string | undefined | null): value is LanguageCode {
  return Boolean(value && value in LANGUAGES);
}

export type Translations = {
  // Sidebar
  groupWorkspace: string;
  groupPlanning: string;
  groupOther: string;
  navDashboard: string;
  navSummary: string;
  navTransactions: string;
  navReports: string;
  navBudget: string;
  navSavings: string;
  navCategories: string;
  navSettings: string;
  promoTitle: string;
  promoCta: string;

  // Header
  searchPlaceholder: string;
  addTransaction: string;
  addShort: string;
  quickShortcuts: string;
  navMenusHeading: string;
  thisMonth: string;
  close: string;

  // Dashboard
  hello: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  healthTitle: string;
  healthSubtitle: string;
  totalBalance: string;
  income: string;
  expense: string;
  remainingBudget: string;
  noLastMonthComparison: string;
  fromLastMonth: string;

  // Charts & Widgets
  moneyFlow: string;
  moneyFlowSubtitle: string;
  all: string;
  noMoneyFlowActivity: string;
  expenseByCategory: string;
  incomeByCategory: string;
  expenseDistSubtitle: string;
  incomeDistSubtitle: string;
  noExpenseThisMonth: string;
  noIncomeThisMonth: string;
  topCategories: string;
  topExpenseSubtitle: string;
  topIncomeSubtitle: string;
  recentTransactions: string;
  recentTransactionsSubtitle: string;
  viewAll: string;
  noTransactionsYet: string;
  colDescription: string;
  colCategory: string;
  colDate: string;
  colAmount: string;
  colType: string;
  colReceipt: string;
  colActions: string;

  // Summary Page (Ringkasan)
  summaryEyebrow: string;
  summaryTitlePrefix: string;
  summarySubtitle: string;
  printExport: string;
  addRecord: string;
  totalIncome: string;
  totalExpense: string;
  netMoneyFlow: string;
  surplusLabel: string;
  deficitLabel: string;
  largestExpense: string;
  expenseDistTitle: string;
  incomeDistTitle: string;
  fullTransactionList: string;
  allRecordsForMonth: string;
  searchInMonthPlaceholder: string;
  allCategories: string;
  sortDateNewest: string;
  sortDateOldest: string;
  sortAmountHighest: string;
  sortAmountLowest: string;
  transactionsCountSuffix: string;

  // Transactions Page (Transaksi)
  transactionsEyebrow: string;
  transactionsTitle: string;
  transactionsSubtitle: string;
  transactionsThisMonthSuffix: string;
  searchDescriptionPlaceholder: string;
  allTypes: string;
  applyFilter: string;
  resetFilter: string;

  // Reports Page (Laporan)
  reportEyebrow: string;
  reportSubtitle: string;
  exportCsv: string;
  dailyIncomeExpense: string;
  dailyMovementPrefix: string;
  expenseComposition: string;
  incomeComposition: string;
  byCategory: string;
  transactionDetails: string;
  inOutShortExpense: string;
  inOutShortIncome: string;

  // Budget Page (Anggaran)
  budgetEyebrow: string;
  budgetTitle: string;
  budgetSubtitle: string;
  totalBudgetLimit: string;
  overBudgetCategories: string;
  categoryUnit: string;
  colSpentVsLimit: string;
  colUsageProgress: string;
  colSetLimit: string;
  notSet: string;
  overLimitLabel: string;
  usedSuffix: string;
  noBudgetLimitBadge: string;

  // Savings Page (Target Tabungan)
  savingsEyebrow: string;
  savingsTitle: string;
  savingsSubtitle: string;
  totalSavingsTarget: string;
  totalSaved: string;
  createTarget: string;
  collectedLabel: string;
  targetLabel: string;
  targetReached: string;
  remainingPrefix: string;
  depositButton: string;
  deadlinePrefix: string;

  // Categories Page (Kategori)
  categoriesEyebrow: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  categoriesToolbarHint: string;
  addCategory: string;

  // Settings
  settingsEyebrow: string;
  settingsTitle: string;
  settingsSubtitle: string;
  tabProfile: string;
  tabSecurity: string;
  tabPreferences: string;
  tabLanguage: string;
  languageSectionTitle: string;
  languageSectionSubtitle: string;
  languageActiveBadge: string;
  languageCurrenciesPrefix: string;
  languageSavedToast: string;
  logoutButton: string;

  // Common Form / Modal Actions
  cancel: string;
  saving: string;
  saveChanges: string;
  quickAdd: string;
  reset: string;
  today: string;
  selectDate: string;

  // Transaction Modal & Form
  editTransaction: string;
  txModalSubtitle: string;
  txDescriptionPlaceholder: string;
  txTypeLabel: string;
  txExpenseOption: string;
  txIncomeOption: string;
  selectCategory: string;
  noCategoryForType: string;
  nominalRp: string;
  txReceiptLabel: string;
  txReceiptAttached: string;
  txReceiptReady: string;
  txReceiptUploadPrompt: string;
  txReceiptFormats: string;
  saveTransaction: string;

  // Savings Goal Modal & Form
  goalModalTitle: string;
  goalModalSubtitle: string;
  goalNameLabel: string;
  goalNamePlaceholder: string;
  goalTargetNominalLabel: string;
  goalDeadlineLabel: string;
  goalDeadlinePlaceholder: string;
  depositPlaceholder: string;

  // Category Modal & Form
  editCategory: string;
  categoryModalSubtitle: string;
  categoryNameLabel: string;
  categoryNamePlaceholder: string;
  categoryTypeLabel: string;
  categoryIconLabel: string;
  categoryColorLabel: string;
  pickCustomColor: string;
  categoryPreviewPlaceholder: string;

  // Settings Details
  profileSectionTitle: string;
  profileSectionSubtitle: string;
  changePhoto: string;
  uploadPhoto: string;
  deleteLabel: string;
  verifiedBadge: string;
  fullNameLabel: string;
  emailAddressLabel: string;
  emailManagedHint: string;
  saveProfileButton: string;
  securitySectionTitle: string;
  securitySectionSubtitle: string;
  newPasswordLabel: string;
  newPasswordPlaceholder: string;
  confirmNewPasswordLabel: string;
  confirmNewPasswordPlaceholder: string;
  updatingLabel: string;
  updatePasswordButton: string;
  prefsSectionSubtitle: string;
  totalRecordedTransactions: string;
  registeredCategories: string;
  displayCurrencyLabel: string;
  displayCurrencyHint: string;
  liveRateBadge: string;
  estimatedRateBadge: string;
  currentLiveRate: string;
  strengthensLabel: string;
  idrStrengthensLabel: string;
  stableLabel: string;
  liveFxBoardTitle: string;
  loadingLabel: string;
  refreshLabel: string;
  dateFormatLabel: string;
  dateFormatSubtitle: string;

  // Auth (Login & Register)
  authHeroBadge: string;
  authHeroTitleLine1: string;
  authHeroTitleLine2: string;
  authHeroDesc: string;
  authLiveRatesTitle: string;
  authFeature1: string;
  authFeature2: string;
  authFeature3: string;
  authMobileCaption: string;
  lightModeLabel: string;
  darkModeLabel: string;
  authRegisterBadge: string;
  authLoginBadge: string;
  authRegisterTitle: string;
  authLoginTitle: string;
  authRegisterSubtitle: string;
  authLoginSubtitle: string;
  authPasswordLabel: string;
  authPasswordPlaceholderRegister: string;
  authPasswordPlaceholderLogin: string;
  authConfirmPasswordLabel: string;
  authConfirmPasswordPlaceholder: string;
  authRegisterButton: string;
  authLoginButton: string;
  authHasAccount: string;
  authNoAccount: string;
  authLoginNow: string;
  authRegisterFree: string;
  authSecurityFooter: string;
};

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  id: {
    groupWorkspace: "RUANG KERJA",
    groupPlanning: "PERENCANAAN",
    groupOther: "LAINNYA",
    navDashboard: "Dasbor",
    navSummary: "Ringkasan",
    navTransactions: "Transaksi",
    navReports: "Laporan",
    navBudget: "Anggaran",
    navSavings: "Target tabungan",
    navCategories: "Kategori",
    navSettings: "Pengaturan",
    promoTitle: "Kelola keuangan lebih cerdas bersama CFlow!",
    promoCta: "Pelajari lebih lanjut",

    searchPlaceholder: "Cari menu, laporan, atau transaksi...",
    addTransaction: "Tambah Transaksi",
    addShort: "Tambah",
    quickShortcuts: "Menu Pintasan",
    navMenusHeading: "Navigasi Menu",
    thisMonth: "Bulan Ini",
    close: "Tutup",

    hello: "Halo",
    heroTitleLine1: "Atur arus uangmu",
    heroTitleLine2: "dengan lebih mudah",
    heroSubtitle: "Pantau saldo, atur anggaran, dan capai tujuan finansialmu.",
    healthTitle: "Finansial sehat,",
    healthSubtitle: "hidup lebih tenang",
    totalBalance: "Total Saldo",
    income: "Pemasukan",
    expense: "Pengeluaran",
    remainingBudget: "Sisa Anggaran",
    noLastMonthComparison: "Belum ada pembanding bulan lalu",
    fromLastMonth: "dari bulan lalu",

    moneyFlow: "Arus Uang",
    moneyFlowSubtitle: "Perbandingan pemasukan dan pengeluaran dalam satu periode",
    all: "Semua",
    noMoneyFlowActivity: "Belum ada aktivitas arus uang pada periode ini.",
    expenseByCategory: "Pengeluaran per Kategori",
    incomeByCategory: "Pemasukan per Kategori",
    expenseDistSubtitle: "Distribusi pengeluaranmu berdasarkan kategori",
    incomeDistSubtitle: "Distribusi pemasukanmu berdasarkan kategori",
    noExpenseThisMonth: "Belum ada pengeluaran yang tercatat pada bulan ini.",
    noIncomeThisMonth: "Belum ada pemasukan yang tercatat pada bulan ini.",
    topCategories: "Kategori Teratas",
    topExpenseSubtitle: "Kategori dengan pengeluaran terbesar",
    topIncomeSubtitle: "Kategori dengan pemasukan terbesar",
    recentTransactions: "Transaksi terbaru",
    recentTransactionsSubtitle: "Aktivitas keuangan terakhir",
    viewAll: "Lihat semua",
    noTransactionsYet: "Belum ada transaksi yang tercatat.",
    colDescription: "Keterangan",
    colCategory: "Kategori",
    colDate: "Tanggal",
    colAmount: "Nominal",
    colType: "Jenis",
    colReceipt: "Bukti",
    colActions: "Aksi",

    summaryEyebrow: "Ringkasan Keuangan Bulanan",
    summaryTitlePrefix: "Rincian Arus Uang",
    summarySubtitle: "Tinjauan lengkap seluruh pemasukan dan pengeluaran pada bulan terpilih.",
    printExport: "Cetak / Ekspor",
    addRecord: "Tambah Catatan",
    totalIncome: "Total Pemasukan",
    totalExpense: "Total Pengeluaran",
    netMoneyFlow: "Sisa Arus Uang Bulan Ini",
    surplusLabel: "Surplus / Sisa tabungan",
    deficitLabel: "Defisit pengeluaran",
    largestExpense: "Pengeluaran Terbesar",
    expenseDistTitle: "Distribusi Kategori Pengeluaran",
    incomeDistTitle: "Distribusi Kategori Pemasukan",
    fullTransactionList: "Rincian Transaksi Lengkap",
    allRecordsForMonth: "Semua catatan arus uang untuk bulan",
    searchInMonthPlaceholder: "Cari dalam rincian bulan ini...",
    allCategories: "Semua Kategori",
    sortDateNewest: "Tanggal: Terbaru",
    sortDateOldest: "Tanggal: Terlama",
    sortAmountHighest: "Nominal: Terbesar",
    sortAmountLowest: "Nominal: Terkecil",
    transactionsCountSuffix: "transaksi",

    transactionsEyebrow: "Pencatatan Arus Uang",
    transactionsTitle: "Transaksi",
    transactionsSubtitle: "Lihat, cari, dan kelola seluruh catatan pemasukan serta pengeluaranmu.",
    transactionsThisMonthSuffix: "transaksi bulan ini",
    searchDescriptionPlaceholder: "Cari keterangan...",
    allTypes: "Semua jenis",
    applyFilter: "Terapkan",
    resetFilter: "Reset",

    reportEyebrow: "Laporan Keuangan Bulanan",
    reportSubtitle: "Analisis tren harian, distribusi kategori, dan ekspor data transaksi bulanan.",
    exportCsv: "Ekspor CSV",
    dailyIncomeExpense: "Pemasukan dan pengeluaran harian",
    dailyMovementPrefix: "Pergerakan nominal sepanjang",
    expenseComposition: "Komposisi pengeluaran",
    incomeComposition: "Komposisi pemasukan",
    byCategory: "Berdasarkan kategori",
    transactionDetails: "Rincian transaksi",
    inOutShortExpense: "Keluar",
    inOutShortIncome: "Masuk",

    budgetEyebrow: "Rencana Pengeluaran",
    budgetTitle: "Anggaran",
    budgetSubtitle: "Tetapkan batas per kategori dan pantau pemakaian bulan ini.",
    totalBudgetLimit: "Total Batas Anggaran",
    overBudgetCategories: "Kategori Melewati Batas",
    categoryUnit: "kategori",
    colSpentVsLimit: "Terpakai / Batas",
    colUsageProgress: "Progres Pemakaian",
    colSetLimit: "Atur Batas (Rp)",
    notSet: "Belum diatur",
    overLimitLabel: "Melewati batas",
    usedSuffix: "terpakai",
    noBudgetLimitBadge: "Belum ada batas anggaran",

    savingsEyebrow: "Rencana Masa Depan",
    savingsTitle: "Target Tabungan",
    savingsSubtitle: "Buat tujuan, pantau progres, dan catat setoran tabunganmu.",
    totalSavingsTarget: "Total Target Tabungan",
    totalSaved: "Total Terkumpul",
    createTarget: "Buat Target",
    collectedLabel: "Terkumpul",
    targetLabel: "Target",
    targetReached: "Target tabungan tercapai!",
    remainingPrefix: "Kurang",
    depositButton: "Setor",
    deadlinePrefix: "Tenggat",

    categoriesEyebrow: "Pengelompokan Transaksi",
    categoriesTitle: "Kategori",
    categoriesSubtitle: "Sesuaikan kategori untuk mencatat arus uangmu.",
    categoriesToolbarHint: "Kelompokkan pemasukan dan pengeluaranmu dengan ikon serta warna khusus.",
    addCategory: "Tambah Kategori",

    settingsEyebrow: "Pengaturan Akun & Preferensi",
    settingsTitle: "Pengaturan",
    settingsSubtitle: "Kelola profil, foto akun, kata sandi, bahasa, serta preferensi mata uang CFlow Anda.",
    tabProfile: "Profil Pengguna",
    tabSecurity: "Keamanan & Password",
    tabPreferences: "Data & Kurs",
    tabLanguage: "Bahasa",
    languageSectionTitle: "Bahasa Tampilan",
    languageSectionSubtitle: "Pilih bahasa antarmuka yang sesuai dengan wilayah dan mata uang pilihan Anda.",
    languageActiveBadge: "Aktif",
    languageCurrenciesPrefix: "Kurs terkait",
    languageSavedToast: "Bahasa berhasil diubah ke",
    logoutButton: "Keluar dari Akun CFlow",

    cancel: "Batal",
    saving: "Menyimpan...",
    saveChanges: "Simpan perubahan",
    quickAdd: "Tambah cepat:",
    reset: "Reset",
    today: "Hari Ini",
    selectDate: "Pilih tanggal",

    editTransaction: "Ubah transaksi",
    txModalSubtitle: "Lengkapi detail transaksi di bawah ini.",
    txDescriptionPlaceholder: "Contoh: Belanja bulanan / Gaji",
    txTypeLabel: "Jenis Transaksi",
    txExpenseOption: "Pengeluaran (Keluar)",
    txIncomeOption: "Pemasukan (Masuk)",
    selectCategory: "Pilih kategori",
    noCategoryForType: "Belum ada kategori untuk jenis ini.",
    nominalRp: "Nominal (Rp)",
    txReceiptLabel: "Bukti Transaksi (Struk / Nota / Bukti Transfer)",
    txReceiptAttached: "Bukti terlampir",
    txReceiptReady: "Gambar siap disimpan bersama transaksi ini.",
    txReceiptUploadPrompt: "Klik untuk unggah foto struk / nota",
    txReceiptFormats: "Format JPG, PNG, atau WebP",
    saveTransaction: "Simpan transaksi",

    goalModalTitle: "Buat target tabungan",
    goalModalSubtitle: "Tentukan nominal dan tenggat yang ingin dicapai.",
    goalNameLabel: "Nama target",
    goalNamePlaceholder: "Contoh: Dana darurat / Liburan",
    goalTargetNominalLabel: "Nominal target (Rp)",
    goalDeadlineLabel: "Target tercapai pada",
    goalDeadlinePlaceholder: "Pilih tanggal tenggat",
    depositPlaceholder: "Nominal setoran (Rp)",

    editCategory: "Ubah kategori",
    categoryModalSubtitle: "Pilih ikon dan warna agar mudah dikenali.",
    categoryNameLabel: "Nama kategori",
    categoryNamePlaceholder: "Contoh: Transportasi",
    categoryTypeLabel: "Jenis",
    categoryIconLabel: "Ikon",
    categoryColorLabel: "Warna",
    pickCustomColor: "Pilih Warna Sendiri",
    categoryPreviewPlaceholder: "Pratinjau kategori",

    profileSectionTitle: "Informasi Profil",
    profileSectionSubtitle: "Perbarui foto profil, nama pengguna, dan identitas akun Anda di CFlow.",
    changePhoto: "Ganti Foto",
    uploadPhoto: "Unggah Foto",
    deleteLabel: "Hapus",
    verifiedBadge: "Terverifikasi",
    fullNameLabel: "Nama Lengkap / Username",
    emailAddressLabel: "Alamat Email",
    emailManagedHint: "Email akun dikelola oleh sistem autentikasi.",
    saveProfileButton: "Simpan Perubahan Profil",
    securitySectionTitle: "Ganti Kata Sandi",
    securitySectionSubtitle: "Pastikan kata sandi Anda kuat untuk melindungi data finansial Anda.",
    newPasswordLabel: "Kata Sandi Baru",
    newPasswordPlaceholder: "Minimal 6 karakter",
    confirmNewPasswordLabel: "Konfirmasi Kata Sandi Baru",
    confirmNewPasswordPlaceholder: "Ulangi kata sandi baru",
    updatingLabel: "Mengubah...",
    updatePasswordButton: "Perbarui Kata Sandi",
    prefsSectionSubtitle: "Ringkasan data akun dan pengaturan mata uang tampilan CFlow Anda.",
    totalRecordedTransactions: "Total Transaksi Tercatat",
    registeredCategories: "Kategori Terdaftar",
    displayCurrencyLabel: "Mata Uang Tampilan",
    displayCurrencyHint: "Nominal IDR otomatis menyesuaikan kurs pasar secara live.",
    liveRateBadge: "Kurs Live",
    estimatedRateBadge: "Estimasi",
    currentLiveRate: "Kurs Live Saat Ini",
    strengthensLabel: "Menguat",
    idrStrengthensLabel: "IDR Menguat",
    stableLabel: "Stabil (0%)",
    liveFxBoardTitle: "Papan Kurs Live terhadap IDR",
    loadingLabel: "Memuat...",
    refreshLabel: "Perbarui",
    dateFormatLabel: "Format Tanggal",
    dateFormatSubtitle: "Standar Indonesia",

    authHeroBadge: "KELOLA FINANSIAL LEBIH RINGAN",
    authHeroTitleLine1: "Kendalikan pengeluaranmu,",
    authHeroTitleLine2: "amankan akhir bulanmu.",
    authHeroDesc: "Tak ada lagi cerita saldo habis tanpa jejak sebelum waktunya. CFlow membantumu melacak setiap transaksi dalam hitungan detik, membatasi pos boros, dan menyisihkan tabungan secara konsisten.",
    authLiveRatesTitle: "Kurs Mata Uang Live (IDR)",
    authFeature1: "Pencatatan instan & rapi",
    authFeature2: "Grafik arus uang otomatis",
    authFeature3: "Privasi data terlindungi",
    authMobileCaption: "Kelola arus uangmu dengan lebih cerdas dan terarah.",
    lightModeLabel: "Mode Terang",
    darkModeLabel: "Mode Gelap",
    authRegisterBadge: "Registrasi Akun Baru",
    authLoginBadge: "Selamat Datang Kembali",
    authRegisterTitle: "Mulai akun CFlow",
    authLoginTitle: "Masuk ke akunmu",
    authRegisterSubtitle: "Daftar gratis dan mulai kelola arus uangmu secara terstruktur.",
    authLoginSubtitle: "Lanjutkan memantau dan mengatur tujuan finansialmu.",
    authPasswordLabel: "Kata Sandi",
    authPasswordPlaceholderRegister: "Minimal 8 karakter",
    authPasswordPlaceholderLogin: "Masukkan kata sandi",
    authConfirmPasswordLabel: "Konfirmasi Kata Sandi",
    authConfirmPasswordPlaceholder: "Ulangi kata sandi",
    authRegisterButton: "Daftar Akun Baru",
    authLoginButton: "Masuk ke Akun",
    authHasAccount: "Sudah memiliki akun?",
    authNoAccount: "Belum memiliki akun?",
    authLoginNow: "Masuk sekarang",
    authRegisterFree: "Daftar gratis",
    authSecurityFooter: "Data terlindungi dengan enkripsi aman Supabase Auth",
  },
  en: {
    groupWorkspace: "WORKSPACE",
    groupPlanning: "PLANNING",
    groupOther: "OTHER",
    navDashboard: "Dashboard",
    navSummary: "Summary",
    navTransactions: "Transactions",
    navReports: "Reports",
    navBudget: "Budget",
    navSavings: "Savings Goals",
    navCategories: "Categories",
    navSettings: "Settings",
    promoTitle: "Manage your finances smarter with CFlow!",
    promoCta: "Learn more",

    searchPlaceholder: "Search menus, reports, or transactions...",
    addTransaction: "Add Transaction",
    addShort: "Add",
    quickShortcuts: "Quick Shortcuts",
    navMenusHeading: "Navigation",
    thisMonth: "This Month",
    close: "Close",

    hello: "Hello",
    heroTitleLine1: "Manage your money flow",
    heroTitleLine2: "with greater clarity",
    heroSubtitle: "Track balances, set budgets, and achieve your financial goals.",
    healthTitle: "Healthy finances,",
    healthSubtitle: "peaceful living",
    totalBalance: "Total Balance",
    income: "Income",
    expense: "Expenses",
    remainingBudget: "Remaining Budget",
    noLastMonthComparison: "No previous month comparison",
    fromLastMonth: "vs last month",

    moneyFlow: "Money Flow",
    moneyFlowSubtitle: "Comparison of income and expenses in a period",
    all: "All",
    noMoneyFlowActivity: "No money flow activity in this period.",
    expenseByCategory: "Expenses by Category",
    incomeByCategory: "Income by Category",
    expenseDistSubtitle: "Your expense distribution by category",
    incomeDistSubtitle: "Your income distribution by category",
    noExpenseThisMonth: "No expenses recorded for this month.",
    noIncomeThisMonth: "No income recorded for this month.",
    topCategories: "Top Categories",
    topExpenseSubtitle: "Categories with the highest spending",
    topIncomeSubtitle: "Categories with the highest income",
    recentTransactions: "Recent Transactions",
    recentTransactionsSubtitle: "Latest financial activity",
    viewAll: "View all",
    noTransactionsYet: "No transactions recorded yet.",
    colDescription: "Description",
    colCategory: "Category",
    colDate: "Date",
    colAmount: "Amount",
    colType: "Type",
    colReceipt: "Receipt",
    colActions: "Actions",

    summaryEyebrow: "Monthly Financial Summary",
    summaryTitlePrefix: "Money Flow Breakdown",
    summarySubtitle: "Complete overview of all income and expenses for the selected month.",
    printExport: "Print / Export",
    addRecord: "Add Record",
    totalIncome: "Total Income",
    totalExpense: "Total Expenses",
    netMoneyFlow: "Net Money Flow",
    surplusLabel: "Surplus / Net savings",
    deficitLabel: "Spending deficit",
    largestExpense: "Largest Expense",
    expenseDistTitle: "Expense Category Distribution",
    incomeDistTitle: "Income Category Distribution",
    fullTransactionList: "Full Transaction Details",
    allRecordsForMonth: "All money flow records for",
    searchInMonthPlaceholder: "Search in this month's records...",
    allCategories: "All Categories",
    sortDateNewest: "Date: Newest",
    sortDateOldest: "Date: Oldest",
    sortAmountHighest: "Amount: Highest",
    sortAmountLowest: "Amount: Lowest",
    transactionsCountSuffix: "transactions",

    transactionsEyebrow: "Money Flow Records",
    transactionsTitle: "Transactions",
    transactionsSubtitle: "View, search, and manage all your income and expense entries.",
    transactionsThisMonthSuffix: "transactions this month",
    searchDescriptionPlaceholder: "Search description...",
    allTypes: "All types",
    applyFilter: "Apply",
    resetFilter: "Reset",

    reportEyebrow: "Monthly Financial Report",
    reportSubtitle: "Daily trend analysis, category breakdown, and monthly CSV export.",
    exportCsv: "Export CSV",
    dailyIncomeExpense: "Daily income and expenses",
    dailyMovementPrefix: "Daily movement throughout",
    expenseComposition: "Expense breakdown",
    incomeComposition: "Income breakdown",
    byCategory: "By category",
    transactionDetails: "Transaction details",
    inOutShortExpense: "Out",
    inOutShortIncome: "In",

    budgetEyebrow: "Spending Plan",
    budgetTitle: "Budget",
    budgetSubtitle: "Set monthly limits per category and track your spending.",
    totalBudgetLimit: "Total Budget Limit",
    overBudgetCategories: "Over-Budget Categories",
    categoryUnit: "categories",
    colSpentVsLimit: "Spent / Limit",
    colUsageProgress: "Usage Progress",
    colSetLimit: "Set Limit (IDR)",
    notSet: "Not set",
    overLimitLabel: "Over limit",
    usedSuffix: "used",
    noBudgetLimitBadge: "No budget limit set",

    savingsEyebrow: "Future Planning",
    savingsTitle: "Savings Goals",
    savingsSubtitle: "Create goals, monitor progress, and record your deposits.",
    totalSavingsTarget: "Total Savings Target",
    totalSaved: "Total Saved",
    createTarget: "Create Goal",
    collectedLabel: "Saved",
    targetLabel: "Target",
    targetReached: "Savings goal reached!",
    remainingPrefix: "Remaining",
    depositButton: "Deposit",
    deadlinePrefix: "Due",

    categoriesEyebrow: "Transaction Grouping",
    categoriesTitle: "Categories",
    categoriesSubtitle: "Customize categories to organize your money flow.",
    categoriesToolbarHint: "Group your income and expenses with custom icons and colors.",
    addCategory: "Add Category",

    settingsEyebrow: "Account & Preferences",
    settingsTitle: "Settings",
    settingsSubtitle: "Manage your profile, avatar, password, language, and currency preferences.",
    tabProfile: "User Profile",
    tabSecurity: "Security & Password",
    tabPreferences: "Data & Rates",
    tabLanguage: "Language",
    languageSectionTitle: "Display Language",
    languageSectionSubtitle: "Choose an interface language matched to your preferred currency region.",
    languageActiveBadge: "Active",
    languageCurrenciesPrefix: "Related currencies",
    languageSavedToast: "Language changed to",
    logoutButton: "Sign Out of CFlow",

    cancel: "Cancel",
    saving: "Saving...",
    saveChanges: "Save changes",
    quickAdd: "Quick add:",
    reset: "Reset",
    today: "Today",
    selectDate: "Select date",

    editTransaction: "Edit transaction",
    txModalSubtitle: "Fill in the transaction details below.",
    txDescriptionPlaceholder: "Example: Monthly groceries / Salary",
    txTypeLabel: "Transaction Type",
    txExpenseOption: "Expense (Out)",
    txIncomeOption: "Income (In)",
    selectCategory: "Select category",
    noCategoryForType: "No categories available for this type.",
    nominalRp: "Amount (Rp)",
    txReceiptLabel: "Transaction Receipt (Bill / Invoice / Transfer Proof)",
    txReceiptAttached: "Receipt attached",
    txReceiptReady: "Image is ready to be saved with this transaction.",
    txReceiptUploadPrompt: "Click to upload receipt photo",
    txReceiptFormats: "JPG, PNG, or WebP format",
    saveTransaction: "Save transaction",

    goalModalTitle: "Create savings goal",
    goalModalSubtitle: "Set the target amount and deadline you want to achieve.",
    goalNameLabel: "Goal name",
    goalNamePlaceholder: "Example: Emergency fund / Vacation",
    goalTargetNominalLabel: "Target amount (Rp)",
    goalDeadlineLabel: "Target date",
    goalDeadlinePlaceholder: "Select deadline date",
    depositPlaceholder: "Deposit amount (Rp)",

    editCategory: "Edit category",
    categoryModalSubtitle: "Pick an icon and color so it is easy to recognize.",
    categoryNameLabel: "Category name",
    categoryNamePlaceholder: "Example: Transportation",
    categoryTypeLabel: "Type",
    categoryIconLabel: "Icon",
    categoryColorLabel: "Color",
    pickCustomColor: "Pick Custom Color",
    categoryPreviewPlaceholder: "Category preview",

    profileSectionTitle: "Profile Information",
    profileSectionSubtitle: "Update your profile photo, display name, and account identity in CFlow.",
    changePhoto: "Change Photo",
    uploadPhoto: "Upload Photo",
    deleteLabel: "Remove",
    verifiedBadge: "Verified",
    fullNameLabel: "Full Name / Username",
    emailAddressLabel: "Email Address",
    emailManagedHint: "Account email is managed by the authentication system.",
    saveProfileButton: "Save Profile Changes",
    securitySectionTitle: "Change Password",
    securitySectionSubtitle: "Make sure your password is strong to protect your financial data.",
    newPasswordLabel: "New Password",
    newPasswordPlaceholder: "Minimum 6 characters",
    confirmNewPasswordLabel: "Confirm New Password",
    confirmNewPasswordPlaceholder: "Repeat new password",
    updatingLabel: "Updating...",
    updatePasswordButton: "Update Password",
    prefsSectionSubtitle: "Account data summary and display currency settings for CFlow.",
    totalRecordedTransactions: "Total Recorded Transactions",
    registeredCategories: "Registered Categories",
    displayCurrencyLabel: "Display Currency",
    displayCurrencyHint: "IDR amounts automatically convert using live market rates.",
    liveRateBadge: "Live Rate",
    estimatedRateBadge: "Estimated",
    currentLiveRate: "Current Live Rate",
    strengthensLabel: "Strengthens",
    idrStrengthensLabel: "IDR Strengthens",
    stableLabel: "Stable (0%)",
    liveFxBoardTitle: "Live Exchange Rates vs IDR",
    loadingLabel: "Loading...",
    refreshLabel: "Refresh",
    dateFormatLabel: "Date Format",
    dateFormatSubtitle: "Standard Format",

    authHeroBadge: "MANAGE FINANCES EFFORTLESSLY",
    authHeroTitleLine1: "Control your spending,",
    authHeroTitleLine2: "secure your month-end.",
    authHeroDesc: "No more wondering where your balance went. CFlow helps you record every transaction in seconds, cap overspending, and build savings consistently.",
    authLiveRatesTitle: "Live Exchange Rates (IDR)",
    authFeature1: "Instant & tidy tracking",
    authFeature2: "Automatic cash flow charts",
    authFeature3: "Protected data privacy",
    authMobileCaption: "Manage your money flow smarter and with clarity.",
    lightModeLabel: "Light Mode",
    darkModeLabel: "Dark Mode",
    authRegisterBadge: "New Account Registration",
    authLoginBadge: "Welcome Back",
    authRegisterTitle: "Start your CFlow account",
    authLoginTitle: "Sign in to your account",
    authRegisterSubtitle: "Sign up for free and organize your money flow effortlessly.",
    authLoginSubtitle: "Continue monitoring and achieving your financial goals.",
    authPasswordLabel: "Password",
    authPasswordPlaceholderRegister: "Minimum 8 characters",
    authPasswordPlaceholderLogin: "Enter your password",
    authConfirmPasswordLabel: "Confirm Password",
    authConfirmPasswordPlaceholder: "Repeat your password",
    authRegisterButton: "Create New Account",
    authLoginButton: "Sign In",
    authHasAccount: "Already have an account?",
    authNoAccount: "Don't have an account?",
    authLoginNow: "Sign in now",
    authRegisterFree: "Sign up free",
    authSecurityFooter: "Data protected with secure Supabase Auth encryption",
  },
  ms: {
    groupWorkspace: "RUANG KERJA",
    groupPlanning: "PERANCANGAN",
    groupOther: "LAIN-LAIN",
    navDashboard: "Papan Pemuka",
    navSummary: "Ringkasan",
    navTransactions: "Transaksi",
    navReports: "Laporan",
    navBudget: "Belanjawan",
    navSavings: "Sasaran Simpanan",
    navCategories: "Kategori",
    navSettings: "Tetapan",
    promoTitle: "Urus kewangan lebih bijak bersama CFlow!",
    promoCta: "Ketahui lebih lanjut",

    searchPlaceholder: "Cari menu, laporan, atau transaksi...",
    addTransaction: "Tambah Transaksi",
    addShort: "Tambah",
    quickShortcuts: "Pintasan Menu",
    navMenusHeading: "Navigasi Menu",
    thisMonth: "Bulan Ini",
    close: "Tutup",

    hello: "Hai",
    heroTitleLine1: "Urus aliran wang anda",
    heroTitleLine2: "dengan lebih mudah",
    heroSubtitle: "Pantau baki, tetapkan belanjawan, dan capai matlamat kewangan anda.",
    healthTitle: "Kewangan sihat,",
    healthSubtitle: "hidup lebih tenang",
    totalBalance: "Jumlah Baki",
    income: "Pendapatan",
    expense: "Perbelanjaan",
    remainingBudget: "Baki Belanjawan",
    noLastMonthComparison: "Tiada perbandingan bulan lalu",
    fromLastMonth: "dari bulan lalu",

    moneyFlow: "Aliran Wang",
    moneyFlowSubtitle: "Perbandingan pendapatan dan perbelanjaan dalam satu tempoh",
    all: "Semua",
    noMoneyFlowActivity: "Tiada aktiviti aliran wang dalam tempoh ini.",
    expenseByCategory: "Perbelanjaan mengikut Kategori",
    incomeByCategory: "Pendapatan mengikut Kategori",
    expenseDistSubtitle: "Taburan perbelanjaan anda mengikut kategori",
    incomeDistSubtitle: "Taburan pendapatan anda mengikut kategori",
    noExpenseThisMonth: "Tiada perbelanjaan direkodkan bulan ini.",
    noIncomeThisMonth: "Tiada pendapatan direkodkan bulan ini.",
    topCategories: "Kategori Tertinggi",
    topExpenseSubtitle: "Kategori dengan perbelanjaan terbesar",
    topIncomeSubtitle: "Kategori dengan pendapatan terbesar",
    recentTransactions: "Transaksi Terkini",
    recentTransactionsSubtitle: "Aktiviti kewangan terakhir",
    viewAll: "Lihat semua",
    noTransactionsYet: "Belum ada transaksi direkodkan.",
    colDescription: "Keterangan",
    colCategory: "Kategori",
    colDate: "Tarikh",
    colAmount: "Jumlah",
    colType: "Jenis",
    colReceipt: "Resit",
    colActions: "Tindakan",

    summaryEyebrow: "Ringkasan Kewangan Bulanan",
    summaryTitlePrefix: "Perincian Aliran Wang",
    summarySubtitle: "Gambaran lengkap semua pendapatan dan perbelanjaan bagi bulan dipilih.",
    printExport: "Cetak / Eksport",
    addRecord: "Tambah Rekod",
    totalIncome: "Jumlah Pendapatan",
    totalExpense: "Jumlah Perbelanjaan",
    netMoneyFlow: "Baki Aliran Wang Bulan Ini",
    surplusLabel: "Lebihan / Simpanan bersih",
    deficitLabel: "Defisit perbelanjaan",
    largestExpense: "Perbelanjaan Terbesar",
    expenseDistTitle: "Taburan Kategori Perbelanjaan",
    incomeDistTitle: "Taburan Kategori Pendapatan",
    fullTransactionList: "Senarai Transaksi Lengkap",
    allRecordsForMonth: "Semua rekod aliran wang untuk bulan",
    searchInMonthPlaceholder: "Cari dalam rekod bulan ini...",
    allCategories: "Semua Kategori",
    sortDateNewest: "Tarikh: Terkini",
    sortDateOldest: "Tarikh: Terlama",
    sortAmountHighest: "Jumlah: Tertinggi",
    sortAmountLowest: "Jumlah: Terendah",
    transactionsCountSuffix: "transaksi",

    transactionsEyebrow: "Rekod Aliran Wang",
    transactionsTitle: "Transaksi",
    transactionsSubtitle: "Lihat, cari, dan urus semua catatan pendapatan serta perbelanjaan anda.",
    transactionsThisMonthSuffix: "transaksi bulan ini",
    searchDescriptionPlaceholder: "Cari keterangan...",
    allTypes: "Semua jenis",
    applyFilter: "Gunakan",
    resetFilter: "Set Semula",

    reportEyebrow: "Laporan Kewangan Bulanan",
    reportSubtitle: "Analisis trend harian, taburan kategori, dan eksport CSV bulanan.",
    exportCsv: "Eksport CSV",
    dailyIncomeExpense: "Pendapatan dan perbelanjaan harian",
    dailyMovementPrefix: "Pergerakan harian sepanjang",
    expenseComposition: "Komposisi perbelanjaan",
    incomeComposition: "Komposisi pendapatan",
    byCategory: "Mengikut kategori",
    transactionDetails: "Perincian transaksi",
    inOutShortExpense: "Keluar",
    inOutShortIncome: "Masuk",

    budgetEyebrow: "Pelan Perbelanjaan",
    budgetTitle: "Belanjawan",
    budgetSubtitle: "Tetapkan had setiap kategori dan pantau penggunaan bulan ini.",
    totalBudgetLimit: "Jumlah Had Belanjawan",
    overBudgetCategories: "Kategori Melebihi Had",
    categoryUnit: "kategori",
    colSpentVsLimit: "Digunakan / Had",
    colUsageProgress: "Kemajuan Penggunaan",
    colSetLimit: "Tetapkan Had",
    notSet: "Belum ditetapkan",
    overLimitLabel: "Melebihi had",
    usedSuffix: "digunakan",
    noBudgetLimitBadge: "Tiada had belanjawan",

    savingsEyebrow: "Perancangan Masa Depan",
    savingsTitle: "Sasaran Simpanan",
    savingsSubtitle: "Cipta matlamat, pantau kemajuan, dan rekod simpanan anda.",
    totalSavingsTarget: "Jumlah Sasaran Simpanan",
    totalSaved: "Jumlah Terkumpul",
    createTarget: "Cipta Sasaran",
    collectedLabel: "Terkumpul",
    targetLabel: "Sasaran",
    targetReached: "Sasaran simpanan tercapai!",
    remainingPrefix: "Baki",
    depositButton: "Simpan",
    deadlinePrefix: "Tarikh akhir",

    categoriesEyebrow: "Pengelompokan Transaksi",
    categoriesTitle: "Kategori",
    categoriesSubtitle: "Sesuaikan kategori untuk merekod aliran wang anda.",
    categoriesToolbarHint: "Kelompokkan pendapatan dan perbelanjaan dengan ikon serta warna khas.",
    addCategory: "Tambah Kategori",

    settingsEyebrow: "Tetapan Akaun & Pilihan",
    settingsTitle: "Tetapan",
    settingsSubtitle: "Urus profil, foto akaun, kata laluan, bahasa, dan pilihan mata wang CFlow anda.",
    tabProfile: "Profil Pengguna",
    tabSecurity: "Keselamatan & Kata Laluan",
    tabPreferences: "Data & Kadar",
    tabLanguage: "Bahasa",
    languageSectionTitle: "Bahasa Paparan",
    languageSectionSubtitle: "Pilih bahasa antaramuka yang sepadan dengan mata wang pilihan anda.",
    languageActiveBadge: "Aktif",
    languageCurrenciesPrefix: "Mata wang berkaitan",
    languageSavedToast: "Bahasa berjaya ditukar kepada",
    logoutButton: "Log Keluar dari CFlow",

    cancel: "Batal",
    saving: "Menyimpan...",
    saveChanges: "Simpan perubahan",
    quickAdd: "Tambah pantas:",
    reset: "Set semula",
    today: "Hari Ini",
    selectDate: "Pilih tarikh",

    editTransaction: "Ubah transaksi",
    txModalSubtitle: "Lengkapkan butiran transaksi di bawah.",
    txDescriptionPlaceholder: "Contoh: Belanja bulanan / Gaji",
    txTypeLabel: "Jenis Transaksi",
    txExpenseOption: "Perbelanjaan (Keluar)",
    txIncomeOption: "Pendapatan (Masuk)",
    selectCategory: "Pilih kategori",
    noCategoryForType: "Tiada kategori untuk jenis ini.",
    nominalRp: "Jumlah (Rp)",
    txReceiptLabel: "Bukti Transaksi (Resit / Nota / Bukti Pemindahan)",
    txReceiptAttached: "Bukti dilampirkan",
    txReceiptReady: "Gambar sedia disimpan bersama transaksi ini.",
    txReceiptUploadPrompt: "Klik untuk muat naik foto resit",
    txReceiptFormats: "Format JPG, PNG, atau WebP",
    saveTransaction: "Simpan transaksi",

    goalModalTitle: "Cipta sasaran simpanan",
    goalModalSubtitle: "Tetapkan jumlah dan tarikh akhir yang ingin dicapai.",
    goalNameLabel: "Nama sasaran",
    goalNamePlaceholder: "Contoh: Dana kecemasan / Percutian",
    goalTargetNominalLabel: "Jumlah sasaran (Rp)",
    goalDeadlineLabel: "Sasaran dicapai pada",
    goalDeadlinePlaceholder: "Pilih tarikh akhir",
    depositPlaceholder: "Jumlah deposit (Rp)",

    editCategory: "Ubah kategori",
    categoryModalSubtitle: "Pilih ikon dan warna supaya mudah dikenali.",
    categoryNameLabel: "Nama kategori",
    categoryNamePlaceholder: "Contoh: Pengangkutan",
    categoryTypeLabel: "Jenis",
    categoryIconLabel: "Ikon",
    categoryColorLabel: "Warna",
    pickCustomColor: "Pilih Warna Sendiri",
    categoryPreviewPlaceholder: "Pratonton kategori",

    profileSectionTitle: "Maklumat Profil",
    profileSectionSubtitle: "Kemas kini foto profil, nama pengguna, dan identiti akaun anda di CFlow.",
    changePhoto: "Tukar Foto",
    uploadPhoto: "Muat Naik Foto",
    deleteLabel: "Padam",
    verifiedBadge: "Disahkan",
    fullNameLabel: "Nama Penuh / Nama Pengguna",
    emailAddressLabel: "Alamat E-mel",
    emailManagedHint: "E-mel akaun diuruskan oleh sistem pengesahan.",
    saveProfileButton: "Simpan Perubahan Profil",
    securitySectionTitle: "Tukar Kata Laluan",
    securitySectionSubtitle: "Pastikan kata laluan anda kukuh untuk melindungi data kewangan anda.",
    newPasswordLabel: "Kata Laluan Baharu",
    newPasswordPlaceholder: "Minimum 6 aksara",
    confirmNewPasswordLabel: "Sahkan Kata Laluan Baharu",
    confirmNewPasswordPlaceholder: "Ulang kata laluan baharu",
    updatingLabel: "Mengemas kini...",
    updatePasswordButton: "Kemas Kini Kata Laluan",
    prefsSectionSubtitle: "Ringkasan data akaun dan tetapan mata wang paparan CFlow anda.",
    totalRecordedTransactions: "Jumlah Transaksi Direkod",
    registeredCategories: "Kategori Berdaftar",
    displayCurrencyLabel: "Mata Wang Paparan",
    displayCurrencyHint: "Jumlah IDR ditukar secara automatik mengikut kadar pasaran langsung.",
    liveRateBadge: "Kadar Langsung",
    estimatedRateBadge: "Anggaran",
    currentLiveRate: "Kadar Langsung Semasa",
    strengthensLabel: "Mengukuh",
    idrStrengthensLabel: "IDR Mengukuh",
    stableLabel: "Stabil (0%)",
    liveFxBoardTitle: "Papan Kadar Langsung terhadap IDR",
    loadingLabel: "Memuatkan...",
    refreshLabel: "Muat Semula",
    dateFormatLabel: "Format Tarikh",
    dateFormatSubtitle: "Piawaian Melayu",

    authHeroBadge: "URUS KEWANGAN LEBIH MUDAH",
    authHeroTitleLine1: "Kawal perbelanjaan anda,",
    authHeroTitleLine2: "selamatkan hujung bulan anda.",
    authHeroDesc: "Tiada lagi baki habis tanpa jejak sebelum masanya. CFlow membantu anda merekod setiap transaksi dalam beberapa saat, mengehadkan pembaziran, dan menyimpan secara konsisten.",
    authLiveRatesTitle: "Kadar Mata Wang Langsung (IDR)",
    authFeature1: "Rekod pantas & kemas",
    authFeature2: "Graf aliran wang automatik",
    authFeature3: "Privasi data dilindungi",
    authMobileCaption: "Urus aliran wang anda dengan lebih bijak dan terarah.",
    lightModeLabel: "Mod Cerah",
    darkModeLabel: "Mod Gelap",
    authRegisterBadge: "Pendaftaran Akaun Baharu",
    authLoginBadge: "Selamat Kembali",
    authRegisterTitle: "Mulakan akaun CFlow",
    authLoginTitle: "Log masuk ke akaun anda",
    authRegisterSubtitle: "Daftar percuma dan mula urus aliran wang anda secara teratur.",
    authLoginSubtitle: "Teruskan memantau dan mencapai matlamat kewangan anda.",
    authPasswordLabel: "Kata Laluan",
    authPasswordPlaceholderRegister: "Minimum 8 aksara",
    authPasswordPlaceholderLogin: "Masukkan kata laluan",
    authConfirmPasswordLabel: "Sahkan Kata Laluan",
    authConfirmPasswordPlaceholder: "Ulang kata laluan",
    authRegisterButton: "Daftar Akaun Baharu",
    authLoginButton: "Log Masuk",
    authHasAccount: "Sudah mempunyai akaun?",
    authNoAccount: "Belum mempunyai akaun?",
    authLoginNow: "Log masuk sekarang",
    authRegisterFree: "Daftar percuma",
    authSecurityFooter: "Data dilindungi dengan penyulitan selamat Supabase Auth",
  },
  ja: {
    groupWorkspace: "ワークスペース",
    groupPlanning: "プランニング",
    groupOther: "その他",
    navDashboard: "ダッシュボード",
    navSummary: "サマリー",
    navTransactions: "取引履歴",
    navReports: "レポート",
    navBudget: "予算管理",
    navSavings: "貯蓄目標",
    navCategories: "カテゴリー",
    navSettings: "設定",
    promoTitle: "CFlowでよりスマートに家計管理！",
    promoCta: "詳しく見る",

    searchPlaceholder: "メニュー、レポート、取引を検索...",
    addTransaction: "取引を追加",
    addShort: "追加",
    quickShortcuts: "ショートカット",
    navMenusHeading: "メニュー",
    thisMonth: "今月",
    close: "閉じる",

    hello: "こんにちは",
    heroTitleLine1: "お金の流れを",
    heroTitleLine2: "もっとシンプルに",
    heroSubtitle: "残高の確認、予算の設定、貯蓄目標の達成をひとつで管理。",
    healthTitle: "健全な家計で、",
    healthSubtitle: "もっと安心な毎日を",
    totalBalance: "総残高",
    income: "収入",
    expense: "支出",
    remainingBudget: "残り予算",
    noLastMonthComparison: "先月の比較データなし",
    fromLastMonth: "先月比",

    moneyFlow: "キャッシュフロー",
    moneyFlowSubtitle: "期間内の収入と支出の比較",
    all: "すべて",
    noMoneyFlowActivity: "この期間の取引データはありません。",
    expenseByCategory: "カテゴリー別支出",
    incomeByCategory: "カテゴリー別収入",
    expenseDistSubtitle: "カテゴリーごとの支出内訳",
    incomeDistSubtitle: "カテゴリーごとの収入内訳",
    noExpenseThisMonth: "今月の支出はまだありません。",
    noIncomeThisMonth: "今月の収入はまだありません。",
    topCategories: "上位カテゴリー",
    topExpenseSubtitle: "支出が最も多いカテゴリー",
    topIncomeSubtitle: "収入が最も多いカテゴリー",
    recentTransactions: "最近の取引",
    recentTransactionsSubtitle: "直近の収支履歴",
    viewAll: "すべて見る",
    noTransactionsYet: "取引がまだ登録されていません。",
    colDescription: "内容",
    colCategory: "カテゴリー",
    colDate: "日付",
    colAmount: "金額",
    colType: "種別",
    colReceipt: "領収書",
    colActions: "操作",

    summaryEyebrow: "月間家計サマリー",
    summaryTitlePrefix: "収支詳細",
    summarySubtitle: "選択した月のすべての収入と支出の詳細を確認できます。",
    printExport: "印刷 / 出力",
    addRecord: "記録を追加",
    totalIncome: "総収入",
    totalExpense: "総支出",
    netMoneyFlow: "今月の収支バランス",
    surplusLabel: "黒字 / 貯蓄余剰",
    deficitLabel: "赤字 / 支出超過",
    largestExpense: "最大支出",
    expenseDistTitle: "支出カテゴリー内訳",
    incomeDistTitle: "収入カテゴリー内訳",
    fullTransactionList: "取引明細一覧",
    allRecordsForMonth: "対象月のすべての取引記録:",
    searchInMonthPlaceholder: "今月の記録を検索...",
    allCategories: "すべてのカテゴリー",
    sortDateNewest: "日付: 新しい順",
    sortDateOldest: "日付: 古い順",
    sortAmountHighest: "金額: 高い順",
    sortAmountLowest: "金額: 低い順",
    transactionsCountSuffix: "件",

    transactionsEyebrow: "収支記録",
    transactionsTitle: "取引履歴",
    transactionsSubtitle: "すべての収入・支出の記録を検索・管理します。",
    transactionsThisMonthSuffix: "件（今月）",
    searchDescriptionPlaceholder: "内容を検索...",
    allTypes: "すべての種別",
    applyFilter: "適用",
    resetFilter: "リセット",

    reportEyebrow: "月間家計レポート",
    reportSubtitle: "日別推移、カテゴリー構成、CSV出力に対応しています。",
    exportCsv: "CSV出力",
    dailyIncomeExpense: "日別の収入と支出",
    dailyMovementPrefix: "日別の推移:",
    expenseComposition: "支出構成",
    incomeComposition: "収入構成",
    byCategory: "カテゴリー別",
    transactionDetails: "取引明細",
    inOutShortExpense: "支出",
    inOutShortIncome: "収入",

    budgetEyebrow: "支出プラン",
    budgetTitle: "予算管理",
    budgetSubtitle: "カテゴリーごとの予算上限を設定し、使用状況を確認します。",
    totalBudgetLimit: "総予算上限",
    overBudgetCategories: "予算超過カテゴリー",
    categoryUnit: "カテゴリー",
    colSpentVsLimit: "使用額 / 上限",
    colUsageProgress: "使用率",
    colSetLimit: "上限設定",
    notSet: "未設定",
    overLimitLabel: "上限超過",
    usedSuffix: "使用",
    noBudgetLimitBadge: "予算未設定",

    savingsEyebrow: "将来プラン",
    savingsTitle: "貯蓄目標",
    savingsSubtitle: "目標を作成し、進捗と積立額を管理しましょう。",
    totalSavingsTarget: "総目標額",
    totalSaved: "総積立額",
    createTarget: "目標を作成",
    collectedLabel: "積立済み",
    targetLabel: "目標",
    targetReached: "目標達成！",
    remainingPrefix: "残り",
    depositButton: "積立",
    deadlinePrefix: "期限",

    categoriesEyebrow: "取引分類",
    categoriesTitle: "カテゴリー",
    categoriesSubtitle: "収支を整理するためのカテゴリーをカスタマイズします。",
    categoriesToolbarHint: "アイコンと色で収入・支出カテゴリーを分かりやすく整理できます。",
    addCategory: "カテゴリー追加",

    settingsEyebrow: "アカウントと設定",
    settingsTitle: "設定",
    settingsSubtitle: "プロフィール、パスワード、言語、通貨設定を管理します。",
    tabProfile: "プロフィール",
    tabSecurity: "セキュリティ",
    tabPreferences: "データと為替",
    tabLanguage: "言語",
    languageSectionTitle: "表示言語",
    languageSectionSubtitle: "対応する通貨地域に合わせた表示言語を選択してください。",
    languageActiveBadge: "使用中",
    languageCurrenciesPrefix: "対応通貨",
    languageSavedToast: "言語を変更しました:",
    logoutButton: "CFlowからログアウト",

    cancel: "キャンセル",
    saving: "保存中...",
    saveChanges: "変更を保存",
    quickAdd: "クイック入力:",
    reset: "リセット",
    today: "今日",
    selectDate: "日付を選択",

    editTransaction: "取引を編集",
    txModalSubtitle: "以下に取引の詳細を入力してください。",
    txDescriptionPlaceholder: "例: 食料品 / 給与",
    txTypeLabel: "取引種別",
    txExpenseOption: "支出（出金）",
    txIncomeOption: "収入（入金）",
    selectCategory: "カテゴリーを選択",
    noCategoryForType: "この種別のカテゴリーがありません。",
    nominalRp: "金額 (Rp)",
    txReceiptLabel: "領収書・レシート（任意）",
    txReceiptAttached: "領収書を添付済み",
    txReceiptReady: "この取引と一緒に画像が保存されます。",
    txReceiptUploadPrompt: "クリックしてレシート画像をアップロード",
    txReceiptFormats: "JPG、PNG、またはWebP形式",
    saveTransaction: "取引を保存",

    goalModalTitle: "貯蓄目標を作成",
    goalModalSubtitle: "達成したい目標金額と期限を設定してください。",
    goalNameLabel: "目標名",
    goalNamePlaceholder: "例: 緊急資金 / 旅行",
    goalTargetNominalLabel: "目標金額 (Rp)",
    goalDeadlineLabel: "達成期限",
    goalDeadlinePlaceholder: "期限の日付を選択",
    depositPlaceholder: "入金額 (Rp)",

    editCategory: "カテゴリーを編集",
    categoryModalSubtitle: "見分けやすいアイコンと色を選択してください。",
    categoryNameLabel: "カテゴリー名",
    categoryNamePlaceholder: "例: 交通費",
    categoryTypeLabel: "種別",
    categoryIconLabel: "アイコン",
    categoryColorLabel: "カラー",
    pickCustomColor: "カスタムカラーを選択",
    categoryPreviewPlaceholder: "カテゴリープレビュー",

    profileSectionTitle: "プロフィール情報",
    profileSectionSubtitle: "CFlowのプロフィール画像、表示名、アカウント情報を更新します。",
    changePhoto: "写真を変更",
    uploadPhoto: "写真をアップロード",
    deleteLabel: "削除",
    verifiedBadge: "認証済み",
    fullNameLabel: "氏名 / ユーザー名",
    emailAddressLabel: "メールアドレス",
    emailManagedHint: "メールアドレスは認証システムによって管理されています。",
    saveProfileButton: "プロフィールを保存",
    securitySectionTitle: "パスワード変更",
    securitySectionSubtitle: "財務データを守るため、強力なパスワードを設定してください。",
    newPasswordLabel: "新しいパスワード",
    newPasswordPlaceholder: "6文字以上",
    confirmNewPasswordLabel: "新しいパスワード（確認）",
    confirmNewPasswordPlaceholder: "新しいパスワードを再入力",
    updatingLabel: "更新中...",
    updatePasswordButton: "パスワードを更新",
    prefsSectionSubtitle: "アカウントデータの概要と表示通貨の設定。",
    totalRecordedTransactions: "記録済みの取引総数",
    registeredCategories: "登録カテゴリー数",
    displayCurrencyLabel: "表示通貨",
    displayCurrencyHint: "IDR金額はライブ為替レートで自動換算されます。",
    liveRateBadge: "ライブレート",
    estimatedRateBadge: "推定",
    currentLiveRate: "現在のライブレート",
    strengthensLabel: "上昇",
    idrStrengthensLabel: "IDR上昇",
    stableLabel: "変動なし (0%)",
    liveFxBoardTitle: "対IDR ライブ為替ボード",
    loadingLabel: "読み込み中...",
    refreshLabel: "更新",
    dateFormatLabel: "日付形式",
    dateFormatSubtitle: "日本語標準",

    authHeroBadge: "スマートな家計管理",
    authHeroTitleLine1: "支出をコントロールし、",
    authHeroTitleLine2: "月末の安心を手に入れよう。",
    authHeroDesc: "残高がいつの間にか消える悩みはもう終わり。CFlowなら数秒で取引を記録し、予算を守りながら計画的に貯蓄できます。",
    authLiveRatesTitle: "ライブ為替レート (IDR)",
    authFeature1: "すばやく整理された記録",
    authFeature2: "自動キャッシュフローグラフ",
    authFeature3: "安全なデータプライバシー",
    authMobileCaption: "お金の流れをスマートかつ明確に管理しましょう。",
    lightModeLabel: "ライトモード",
    darkModeLabel: "ダークモード",
    authRegisterBadge: "新規アカウント登録",
    authLoginBadge: "おかえりなさい",
    authRegisterTitle: "CFlowを始める",
    authLoginTitle: "アカウントにログイン",
    authRegisterSubtitle: "無料で登録して、収支管理をスマートに始めましょう。",
    authLoginSubtitle: "引き続き資産状況と目標をチェックしましょう。",
    authPasswordLabel: "パスワード",
    authPasswordPlaceholderRegister: "8文字以上",
    authPasswordPlaceholderLogin: "パスワードを入力",
    authConfirmPasswordLabel: "パスワード（確認）",
    authConfirmPasswordPlaceholder: "パスワードを再入力",
    authRegisterButton: "アカウントを作成",
    authLoginButton: "ログイン",
    authHasAccount: "すでにアカウントをお持ちですか？",
    authNoAccount: "アカウントをお持ちでないですか？",
    authLoginNow: "今すぐログイン",
    authRegisterFree: "無料で登録",
    authSecurityFooter: "データはSupabase Authの暗号化により安全に保護されています",
  },
  de: {
    groupWorkspace: "ARBEITSBEREICH",
    groupPlanning: "PLANUNG",
    groupOther: "WEITERES",
    navDashboard: "Dashboard",
    navSummary: "Übersicht",
    navTransactions: "Transaktionen",
    navReports: "Berichte",
    navBudget: "Budget",
    navSavings: "Sparziele",
    navCategories: "Kategorien",
    navSettings: "Einstellungen",
    promoTitle: "Finanzen smarter verwalten mit CFlow!",
    promoCta: "Mehr erfahren",

    searchPlaceholder: "Menüs, Berichte oder Transaktionen suchen...",
    addTransaction: "Transaktion hinzufügen",
    addShort: "Neu",
    quickShortcuts: "Schnellzugriff",
    navMenusHeading: "Navigation",
    thisMonth: "Dieser Monat",
    close: "Schließen",

    hello: "Hallo",
    heroTitleLine1: "Behalte deinen Geldfluss",
    heroTitleLine2: "mühelos im Griff",
    heroSubtitle: "Verfolge Kontostände, plane Budgets und erreiche deine Sparziele.",
    healthTitle: "Gesunde Finanzen,",
    healthSubtitle: "entspannter leben",
    totalBalance: "Gesamtsaldo",
    income: "Einnahmen",
    expense: "Ausgaben",
    remainingBudget: "Restbudget",
    noLastMonthComparison: "Kein Vormonatsvergleich",
    fromLastMonth: "zum Vormonat",

    moneyFlow: "Geldfluss",
    moneyFlowSubtitle: "Vergleich von Einnahmen und Ausgaben im Zeitraum",
    all: "Alle",
    noMoneyFlowActivity: "Keine Geldfluss-Aktivitäten in diesem Zeitraum.",
    expenseByCategory: "Ausgaben nach Kategorie",
    incomeByCategory: "Einnahmen nach Kategorie",
    expenseDistSubtitle: "Verteilung deiner Ausgaben nach Kategorie",
    incomeDistSubtitle: "Verteilung deiner Einnahmen nach Kategorie",
    noExpenseThisMonth: "Diesen Monat keine Ausgaben erfasst.",
    noIncomeThisMonth: "Diesen Monat keine Einnahmen erfasst.",
    topCategories: "Top-Kategorien",
    topExpenseSubtitle: "Kategorien mit den höchsten Ausgaben",
    topIncomeSubtitle: "Kategorien mit den höchsten Einnahmen",
    recentTransactions: "Letzte Transaktionen",
    recentTransactionsSubtitle: "Aktuelle Finanzaktivitäten",
    viewAll: "Alle anzeigen",
    noTransactionsYet: "Noch keine Transaktionen vorhanden.",
    colDescription: "Beschreibung",
    colCategory: "Kategorie",
    colDate: "Datum",
    colAmount: "Betrag",
    colType: "Typ",
    colReceipt: "Beleg",
    colActions: "Aktionen",

    summaryEyebrow: "Monatliche Finanzübersicht",
    summaryTitlePrefix: "Geldfluss-Details",
    summarySubtitle: "Vollständiger Überblick aller Einnahmen und Ausgaben im gewählten Monat.",
    printExport: "Drucken / Export",
    addRecord: "Eintrag hinzufügen",
    totalIncome: "Gesamteinnahmen",
    totalExpense: "Gesamtausgaben",
    netMoneyFlow: "Netto-Geldfluss",
    surplusLabel: "Überschuss / Ersparnis",
    deficitLabel: "Ausgabendefizit",
    largestExpense: "Größte Ausgabe",
    expenseDistTitle: "Ausgaben nach Kategorie",
    incomeDistTitle: "Einnahmen nach Kategorie",
    fullTransactionList: "Vollständige Transaktionsliste",
    allRecordsForMonth: "Alle Geldfluss-Einträge für",
    searchInMonthPlaceholder: "In diesem Monat suchen...",
    allCategories: "Alle Kategorien",
    sortDateNewest: "Datum: Neueste",
    sortDateOldest: "Datum: Älteste",
    sortAmountHighest: "Betrag: Höchster",
    sortAmountLowest: "Betrag: Niedrigster",
    transactionsCountSuffix: "Transaktionen",

    transactionsEyebrow: "Geldfluss-Einträge",
    transactionsTitle: "Transaktionen",
    transactionsSubtitle: "Alle Einnahmen und Ausgaben anzeigen, durchsuchen und verwalten.",
    transactionsThisMonthSuffix: "Transaktionen diesen Monat",
    searchDescriptionPlaceholder: "Beschreibung suchen...",
    allTypes: "Alle Typen",
    applyFilter: "Anwenden",
    resetFilter: "Zurücksetzen",

    reportEyebrow: "Monatlicher Finanzbericht",
    reportSubtitle: "Tagesverlauf, Kategorienverteilung und monatlicher CSV-Export.",
    exportCsv: "CSV exportieren",
    dailyIncomeExpense: "Tägliche Einnahmen und Ausgaben",
    dailyMovementPrefix: "Tägliche Entwicklung im",
    expenseComposition: "Ausgabenstruktur",
    incomeComposition: "Einnahmenstruktur",
    byCategory: "Nach Kategorie",
    transactionDetails: "Transaktionsdetails",
    inOutShortExpense: "Ausg.",
    inOutShortIncome: "Einn.",

    budgetEyebrow: "Ausgabenplanung",
    budgetTitle: "Budget",
    budgetSubtitle: "Lege Limits pro Kategorie fest und verfolge deinen Verbrauch.",
    totalBudgetLimit: "Gesamtbudgetlimit",
    overBudgetCategories: "Überschrittene Kategorien",
    categoryUnit: "Kategorien",
    colSpentVsLimit: "Verbraucht / Limit",
    colUsageProgress: "Fortschritt",
    colSetLimit: "Limit setzen",
    notSet: "Nicht festgelegt",
    overLimitLabel: "Limit überschritten",
    usedSuffix: "verbraucht",
    noBudgetLimitBadge: "Kein Limit festgelegt",

    savingsEyebrow: "Zukunftsplanung",
    savingsTitle: "Sparziele",
    savingsSubtitle: "Erstelle Ziele, verfolge Fortschritte und erfasse Einzahlungen.",
    totalSavingsTarget: "Gesamtziel",
    totalSaved: "Gesamt gespart",
    createTarget: "Ziel erstellen",
    collectedLabel: "Gespart",
    targetLabel: "Ziel",
    targetReached: "Sparziel erreicht!",
    remainingPrefix: "Noch",
    depositButton: "Einzahlen",
    deadlinePrefix: "Fällig",

    categoriesEyebrow: "Transaktionsgruppen",
    categoriesTitle: "Kategorien",
    categoriesSubtitle: "Passe Kategorien an, um deinen Geldfluss zu ordnen.",
    categoriesToolbarHint: "Ordne Einnahmen und Ausgaben mit eigenen Symbolen und Farben.",
    addCategory: "Kategorie hinzufügen",

    settingsEyebrow: "Konto & Präferenzen",
    settingsTitle: "Einstellungen",
    settingsSubtitle: "Verwalte Profil, Passwort, Sprache und Währungseinstellungen.",
    tabProfile: "Benutzerprofil",
    tabSecurity: "Sicherheit & Passwort",
    tabPreferences: "Daten & Kurse",
    tabLanguage: "Sprache",
    languageSectionTitle: "Anzeigesprache",
    languageSectionSubtitle: "Wähle eine Sprache passend zu deiner bevorzugten Währungsregion.",
    languageActiveBadge: "Aktiv",
    languageCurrenciesPrefix: "Zugehörige Währung",
    languageSavedToast: "Sprache geändert zu",
    logoutButton: "Von CFlow abmelden",

    cancel: "Abbrechen",
    saving: "Speichern...",
    saveChanges: "Änderungen speichern",
    quickAdd: "Schnell hinzufügen:",
    reset: "Zurücksetzen",
    today: "Heute",
    selectDate: "Datum wählen",

    editTransaction: "Transaktion bearbeiten",
    txModalSubtitle: "Gib die Details der Transaktion unten ein.",
    txDescriptionPlaceholder: "Beispiel: Monatseinkauf / Gehalt",
    txTypeLabel: "Transaktionsart",
    txExpenseOption: "Ausgabe (Ausgang)",
    txIncomeOption: "Einnahme (Eingang)",
    selectCategory: "Kategorie wählen",
    noCategoryForType: "Keine Kategorien für diesen Typ vorhanden.",
    nominalRp: "Betrag (Rp)",
    txReceiptLabel: "Beleg (Quittung / Rechnung / Überweisung)",
    txReceiptAttached: "Beleg angehängt",
    txReceiptReady: "Bild wird zusammen mit dieser Transaktion gespeichert.",
    txReceiptUploadPrompt: "Klicken, um Belegfoto hochzuladen",
    txReceiptFormats: "JPG-, PNG- oder WebP-Format",
    saveTransaction: "Transaktion speichern",

    goalModalTitle: "Sparziel erstellen",
    goalModalSubtitle: "Lege Zielbetrag und gewünschtes Zieldatum fest.",
    goalNameLabel: "Zielname",
    goalNamePlaceholder: "Beispiel: Notgroschen / Urlaub",
    goalTargetNominalLabel: "Zielbetrag (Rp)",
    goalDeadlineLabel: "Zieldatum",
    goalDeadlinePlaceholder: "Zieldatum auswählen",
    depositPlaceholder: "Einzahlungsbetrag (Rp)",

    editCategory: "Kategorie bearbeiten",
    categoryModalSubtitle: "Wähle ein Symbol und eine Farbe zur schnellen Erkennung.",
    categoryNameLabel: "Kategoriename",
    categoryNamePlaceholder: "Beispiel: Transport",
    categoryTypeLabel: "Typ",
    categoryIconLabel: "Symbol",
    categoryColorLabel: "Farbe",
    pickCustomColor: "Eigene Farbe wählen",
    categoryPreviewPlaceholder: "Kategorievorschau",

    profileSectionTitle: "Profilinformationen",
    profileSectionSubtitle: "Aktualisiere dein Profilbild, deinen Namen und deine Kontodaten in CFlow.",
    changePhoto: "Foto ändern",
    uploadPhoto: "Foto hochladen",
    deleteLabel: "Entfernen",
    verifiedBadge: "Verifiziert",
    fullNameLabel: "Vollständiger Name / Benutzername",
    emailAddressLabel: "E-Mail-Adresse",
    emailManagedHint: "Die E-Mail-Adresse wird vom Authentifizierungssystem verwaltet.",
    saveProfileButton: "Profil speichern",
    securitySectionTitle: "Passwort ändern",
    securitySectionSubtitle: "Verwende ein starkes Passwort zum Schutz deiner Finanzdaten.",
    newPasswordLabel: "Neues Passwort",
    newPasswordPlaceholder: "Mindestens 6 Zeichen",
    confirmNewPasswordLabel: "Neues Passwort bestätigen",
    confirmNewPasswordPlaceholder: "Neues Passwort wiederholen",
    updatingLabel: "Aktualisieren...",
    updatePasswordButton: "Passwort aktualisieren",
    prefsSectionSubtitle: "Kontodaten-Übersicht und Anzeigewährung für CFlow.",
    totalRecordedTransactions: "Erfasste Transaktionen",
    registeredCategories: "Registrierte Kategorien",
    displayCurrencyLabel: "Anzeigewährung",
    displayCurrencyHint: "IDR-Beträge werden automatisch zum Live-Marktkurs umgerechnet.",
    liveRateBadge: "Live-Kurs",
    estimatedRateBadge: "Geschätzt",
    currentLiveRate: "Aktueller Live-Kurs",
    strengthensLabel: "Steigt",
    idrStrengthensLabel: "IDR steigt",
    stableLabel: "Stabil (0%)",
    liveFxBoardTitle: "Live-Wechselkurse gegen IDR",
    loadingLabel: "Laden...",
    refreshLabel: "Aktualisieren",
    dateFormatLabel: "Datumsformat",
    dateFormatSubtitle: "Standardformat",

    authHeroBadge: "FINANZEN LEICHTER VERWALTEN",
    authHeroTitleLine1: "Behalte Ausgaben im Griff,",
    authHeroTitleLine2: "sichere dein Monatsende.",
    authHeroDesc: "Kein Rätselraten mehr, wohin das Geld geflossen ist. CFlow hilft dir, jede Transaktion in Sekunden zu erfassen, Budgets einzuhalten und konsequent zu sparen.",
    authLiveRatesTitle: "Live-Wechselkurse (IDR)",
    authFeature1: "Schnelle & klare Erfassung",
    authFeature2: "Automatische Geldfluss-Grafiken",
    authFeature3: "Geschützte Privatsphäre",
    authMobileCaption: "Verwalte deinen Geldfluss smarter und zielgerichtet.",
    lightModeLabel: "Heller Modus",
    darkModeLabel: "Dunkler Modus",
    authRegisterBadge: "Neue Registrierung",
    authLoginBadge: "Willkommen zurück",
    authRegisterTitle: "CFlow-Konto erstellen",
    authLoginTitle: "In dein Konto einloggen",
    authRegisterSubtitle: "Kostenlos registrieren und Finanzen strukturiert verwalten.",
    authLoginSubtitle: "Behalte deine Finanzziele weiter im Blick.",
    authPasswordLabel: "Passwort",
    authPasswordPlaceholderRegister: "Mindestens 8 Zeichen",
    authPasswordPlaceholderLogin: "Passwort eingeben",
    authConfirmPasswordLabel: "Passwort bestätigen",
    authConfirmPasswordPlaceholder: "Passwort wiederholen",
    authRegisterButton: "Konto erstellen",
    authLoginButton: "Anmelden",
    authHasAccount: "Bereits ein Konto?",
    authNoAccount: "Noch kein Konto?",
    authLoginNow: "Jetzt anmelden",
    authRegisterFree: "Kostenlos registrieren",
    authSecurityFooter: "Daten geschützt durch sichere Supabase Auth-Verschlüsselung",
  },
};
