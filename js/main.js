/**
 * Muhammad Reyhan Fadina R - Portfolio Logic
 * Features: Dark/Light Mode, Skill Filtering, Case Study Modals, Diagram Lightbox, Toast Notifications,
 *           Scroll Animations, Number Counters, Reading Progress Bar, Mobile Drawer, Back-to-Top
 */

function initAll() {
  initMobilePreloader();
  initLanguageSwitcher();
  initNavigation();
  initMobileSummaryToggles();
  initLightbox();
  initCopyButtons();
  initScrollAnimations();
  initReadingProgress();
  initNumberCounters();
  initBackToTop();
  initRippleEffects();
  initTypingAnimation();
  initCardTiltEffect();
  initMobileDrowerEnhanced();
}

const ICON_HAMBURGER_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
const ICON_CLOSE_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';


function getStoredValue(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value !== null ? value : fallback;
  } catch (error) {
    return fallback;
  }
}

function setStoredValue(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Ignore storage errors so the UI still works normally.
  }
}

function applyHomeTextFallbacks(lang) {
  const page = document.body;
  if (!page) return;

  const replacements = {
    'PENCAPAIAN': 'TRACK RECORD',
    'KOMPETENSI': 'COMPETENCIES',
    'KREDENSIAL': 'CREDENTIALS',
    'KOMPETENSI UTAMA': 'CORE COMPETENCIES',
    'Fokus Kemampuan': 'Core Focus',
    'Tentang Saya': 'About Me',
    'Lulusan D3 Manajemen Informatika': 'D3 Informatics Management Graduate',
    'D3 Manajemen Informatika': 'D3 Informatics Management',
    'IPK D3 Manajemen Informatika': 'GPA of D3 Informatics Management',
    'Proyek Sistem Utama': 'Main System Projects',
    'Pengujian Fungsional Lolos Uji': 'Functional Testing Passed',
    'Afiliasi & Institusi:': 'Affiliations & Institutions:',
    'Jelajahi Proyek': 'Explore Projects',
    'Buka PDF ↗': 'Open PDF ↗',
    'Hubungi Saya': 'Contact Me',
    'Email Utama (Salin)': 'Primary Email (Copy)',
    'WhatsApp Langsung': 'WhatsApp Direct',
    'LinkedIn Resmi': 'Official LinkedIn',
    'Sertifikasi & Pelatihan': 'Certifications & Training',
    'Lulus D3 Manajemen Informatika (IPK 3.69 / 4.00)': 'Graduated from D3 Informatics Management (GPA 3.69 / 4.00)',
    'Pembangunan Sistem Informasi SIBANSAR di Dinas Perkebunan Jabar': 'SIBANSAR Information System Development at the West Java Plantation Office',
    'Bendahara Umum HMMI ULBI (Periode 2025–2026)': 'General Treasurer of HMMI ULBI (2025–2026 Period)',
    'Sertifikasi Kompetensi BNSP & Pelatihan Enterprise SAP': 'BNSP Competency Certification & Enterprise SAP Training',
    'Lihat bukti': 'View proof',
    'Magang · Maret–Juni 2026': 'Internship · Mar–Jun 2026',
    'Proyek Akademik II (Scrum) · 2025': 'Academic Project II (Scrum) · 2025',
    'Proyek Pilihan': 'Featured Projects',
    'PENGALAMAN': 'EXPERIENCE',
    'Pengalaman Kerja': 'Work Experience',
    'PORTOFOLIO': 'PORTFOLIO',
    'Lihat hasil pekerjaan (SIBANSAR) →': 'See work result (SIBANSAR) →',
    'Lihat Sertifikat PKL (PDF) ↗': 'View Internship Certificate (PDF) ↗',
    'Lihat Sertifikat HMMI (PDF) ↗': 'View HMMI Certificate (PDF) ↗',
    'Baca studi kasus lengkap →': 'Read full case study →',
    'Track Record': 'Track Record',
    'Akuntabilitas': 'Accountability',
    'Berpengalaman menjadi bendahara dalam penyusunan RAB dan laporan pertanggungjawaban organisasi.': 'Experienced in serving as treasurer in preparing budget plans and organizational accountability reports.',
    'Adaptasi & Belajar Cepat': 'Adaptability & Rapid Learning',
    'Cepat beradaptasi pada tools baru, kebutuhan proyek, serta perubahan alur kerja.': 'Quickly adapts to new tools, project needs, and changing work flows.',
    '31 Agustus 2026 · ULBI': '31 August 2026 · ULBI',
    'Lulus D3 Informatics Management (IPK 3.69 / 4.00)': 'Graduated from D3 Informatics Management (GPA 3.69 / 4.00)',
    'Universitas Logistik dan Bisnis Internasional (ULBI), Bandung. Menyelesaikan masa studi dengan konsistensi nilai akademik tinggi di bidang rekayasa sistem informasi.': 'Universitas Logistik dan Bisnis Internasional (ULBI), Bandung. Completed the study period with consistently high academic performance in the field of information systems engineering.',
    'Pembangunan Sistem Informasi SIBANSAR di Dinas Perkebunan Jabar': 'SIBANSAR Information System Development at the West Java Plantation Office',
    'Membantu digitalisasi alur verifikasi berkas pengajuan bantuan sarana prasarana kelompok tani se-Jawa Barat hingga tahap pengujian fungsional dan serah terima.': 'Helped digitize the verification workflow for farmer-group infrastructure assistance applications across West Java through functional testing and handover.',
    'Bendahara Umum HMMI ULBI (Periode 2025–2026)': 'General Treasurer of HMMI ULBI (2025–2026 Period)',
    'Mengontrol arus kas masuk-keluar seluruh program kerja himpunan mahasiswa, menyusun Rencana Anggaran Biaya (RAB), dan menyusun laporan pertanggungjawaban keuangan.': 'Managed the organization’s cash inflow and outflow, prepared the Budget Plan (RAB), and compiled financial accountability reports.',
    'Sertifikasi Kompetensi BNSP & Pelatihan Enterprise SAP': 'BNSP Competency Certification & Enterprise SAP Training',
    'Tersertifikasi kompeten sebagai System Analyst oleh Badan Nasional Sertifikasi Profesi (BNSP) serta menyelesaikan program SAP Overview dan SAP ABAP Workbench.': 'Certified as a System Analyst by the National Professional Certification Agency (BNSP) and completed the SAP Overview and SAP ABAP Workbench programs.',
    'LSP ULBI · BNSP': 'LSP ULBI · BNSP',
    'Kompeten': 'Certified',
    'Badan Nasional Sertifikasi Profesi (BNSP) · LSP ULBI · Oktober 2026': 'National Professional Certification Agency (BNSP) · LSP ULBI · October 2026',
    'Uji kompetensi profesi yang memvalidasi keahlian dalam analisis kebutuhan sistem perangkat lunak, perancangan diagram alur kerja bisnis, pemodelan data, dan penyusunan spesifikasi teknis (SRS).': 'Professional competency test validating expertise in software requirements analysis, business process flow diagram design, data modeling, and technical specification (SRS) preparation.',
    '✓ Sertifikasi Resmi Terverifikasi': '✓ Official Certification Verified',
    'Sistem Enterprise & ERP': 'Enterprise Systems & ERP',
    'Pemrograman Enterprise': 'Enterprise Programming',
    'Uji Kompetensi Kejuruan': 'Vocational Competency Test',
    'Sertifikasi Kejuruan Nasional · ID: 32/IDN/UKK/2021': 'National Vocational Certification · ID: 32/IDN/UKK/2021',
    'Buka PDF ↗': 'Open PDF ↗',
    'LSP ULBI': 'LSP ULBI'
  };

  const activeMap = lang === 'en' ? replacements : Object.fromEntries(Object.entries(replacements).map(([from, to]) => [to, from]));

  Object.entries(activeMap).forEach(([from, to]) => {
    const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT, null);
    while (walker.nextNode()) {
      const textNode = walker.currentNode;
      if (textNode.nodeValue && textNode.nodeValue.includes(from)) {
        textNode.nodeValue = textNode.nodeValue.replaceAll(from, to);
      }
    }
  });
}

function applyCaseStudyTextFallbacks(lang) {
  const casePage = document.querySelector('.case-study-page, .case-page-shell, .case-main-shell');
  if (!casePage) return;

  const replacements = {
    'Solusi Sistem Terpadu:': 'Integrated System Solution:',
    'Merancang dan membangun aplikasi SIBANSAR dengan mekanisme alur kerja berjenjang (multi-level approval), audit trail berkas, dan notifikasi otomatis agar proses penyaluran bantuan menjadi akuntabel dan transparan.': 'Designing and building the SIBANSAR application with a staged workflow mechanism (multi-level approval), document audit trail, and automatic notifications so aid distribution becomes accountable and transparent.',
    'Kaitan dengan rancangan:': 'Connection to the design:',
    'Hasil temuan masalah dokumen fisik tercecer menjadi landasan perumusan modul pengunggahan berkas digital mandiri dengan validasi ekstensi PDF/JPG dan pembatasan ukuran berkas.': 'The findings from scattered physical documents became the basis for the self-upload digital document module with PDF/JPG validation and file-size restrictions.',
    'Pemilik toko menginginkan alur kasir yang seringkas mungkin tanpa reload halaman, sehingga modul kasir dirancang dengan teknologi AJAX / JavaScript agar penambahan item ke keranjang belanja bersifat instan.': 'The store owner wanted the cashier flow to be as fast as possible without reloading the page, so the cashier module was designed with AJAX / JavaScript so that adding items to the shopping cart is instant.',
    'Geser tabel ke samping untuk melihat detail peran & hak akses': 'Drag the table sideways to view role & access details',
    'Geser tabel ke samping untuk melihat detail wewenang & hak akses': 'Drag the table sideways to view authority & access details',
    'Geser tabel ke samping untuk melihat seluruh parameter pengujian': 'Drag the table sideways to view the full testing parameters',
    'Kredensial Resmi:': 'Official credentials:',
    'Hasil pekerjaan': 'Work results',
    'Hasil Pekerjaan & Dampak Nyata': 'Work Results & Real Impact',
    'Latar Belakang Permasalahan': 'Problem Background',
    'Modul / Fitur': 'Module / Feature',
    'Skenario & Parameter Boundary (BVA)': 'Scenario & Boundary Parameters (BVA)',
    'Hasil yang Diharapkan': 'Expected Result',
    'Status QA': 'QA Status',
    '✓ Lolos Uji': '✓ Passed Test',
    'BVA Register': 'BVA Register',
    'BVA Login': 'BVA Login',
    'BVA Login (RBAC)': 'BVA Login (RBAC)',
    'BVA Kelola User': 'BVA User Management',
    'BVA Pengajuan': 'BVA Submission',
    'BVA Upload Surat': 'BVA Upload Letter',
    'BVA Verifikasi': 'BVA Verification',
    'BVA Upload BAST': 'BVA Upload BAST',
    'BVA Approval Kabid': 'BVA Division Head Approval',
    'BVA Filter Laporan': 'BVA Report Filter',
    'Password < batas minimum (Password="passwor", 7 karakter).': 'Password below minimum threshold (Password="passwor", 7 characters).',
    'Kode Kelompok > batas maksimal (Input kode kelompok 51 karakter).': 'Group code above maximum threshold (Input group code 51 characters).',
    'Email < batas minimum format (Email="a@b", 3 karakter).': 'Email below minimum format threshold (Email="a@b", 3 characters).',
    'Email dan password valid (operator@disbun.test).': 'Valid email and password (operator@disbun.test).',
    'Nama user > batas maksimal (Input nama 51 karakter).': 'User name above maximum threshold (Input name 51 characters).',
    'Jumlah diminta < batas minimum (Input jumlah = 0 unit).': 'Requested quantity below minimum threshold (Input quantity = 0 units).',
    'Jumlah diminta > batas maksimal (Input jumlah = 10001 unit).': 'Requested quantity above maximum threshold (Input quantity = 10001 units).',
    'Ukuran file surat proposal > batas maksimal (Upload berat.pdf ukuran 2049 KB).': 'Proposal letter file size above maximum threshold (Upload heavy.pdf size 2049 KB).',
    'Alasan penolakan > batas maksimal (Input alasan penolakan 1001 karakter).': 'Rejection reason above maximum threshold (Input rejection reason 1001 characters).',
    'Ukuran file BAST > batas maksimal (Upload file ukuran 5121 KB).': 'BAST file size above maximum threshold (Upload file size 5121 KB).',
    'Kepala Bidang menekan button Setujui Pengajuan (semua parameter valid).': 'Head of Division presses the Approve Submission button (all parameters valid).',
    'Tanggal Akhir < Tanggal Awal (Contoh: Awal 31/01/2025, Akhir 30/01/2025).': 'End Date < Start Date (Example: Start 31/01/2025, End 30/01/2025).',
    'Sistem menampilkan pesan error "Password minimal 8 karakter" dan pendaftaran ditolak.': 'The system displays the error message "Password must be at least 8 characters" and registration is rejected.',
    'Sistem menampilkan pesan error "Kode Kelompok maksimal 50 karakter" dan pendaftaran gagal.': 'The system displays the error message "Group code maximum is 50 characters" and registration fails.',
    'Sistem menampilkan pesan "Format email tidak valid" dan proses autentikasi gagal.': 'The system displays the message "Email format is invalid" and authentication fails.',
    'Sistem berhasil login dan otomatis mengarahkan ke dasbor peran pengguna masing-masing.': 'The system successfully logs in and automatically redirects to the respective user-role dashboard.',
    'Sistem menampilkan pesan "Nama maksimal 50 karakter" dan penambahan user gagal.': 'The system displays the message "Name maximum is 50 characters" and adding the user fails.',
    'Sistem menampilkan pesan "Jumlah diminta minimal 1" dan pembuatan pengajuan gagal.': 'The system displays the message "Requested quantity must be at least 1" and the submission fails.',
    'Sistem menampilkan pesan "Jumlah diminta maksimal 10000 unit" dan pengajuan ditolak.': 'The system displays the message "Requested quantity maximum is 10000 units" and the submission is rejected.',
    'Sistem memblokir unggahan dengan pesan "Ukuran file maksimal 2048 KB".': 'The system blocks the upload with the message "Maximum file size is 2048 KB".',
    'Sistem menampilkan pesan "Alasan penolakan maksimal 1000 karakter" dan verifikasi gagal.': 'The system displays the message "Rejection reason maximum is 1000 characters" and verification fails.',
    'Sistem menampilkan pesan "Ukuran file BAST maksimal 5120 KB" dan unggah BAST gagal.': 'The system displays the message "Maximum BAST file size is 5120 KB" and uploading the BAST fails.',
    'Sistem berhasil mengubah status pengajuan menjadi "Disetujui Kabid".': 'The system successfully changes the application status to "Approved by Head of Division".',
    'Sistem menampilkan pesan "Tanggal akhir harus lebih besar atau sama dengan tanggal awal".': 'The system displays the message "End date must be greater than or equal to the start date".',
    'Magang & Tugas Akhir D3': 'D3 Internship & Final Project',
    'Dinas Perkebunan Prov. Jabar': 'West Java Plantation Office',
    'Maret – Juni 2026': 'March – June 2026',
    'Proyek Akademik II (Scrum)': 'Academic Project II (Scrum)',
    'Februari – Juli 2025': 'February – July 2025',
    'Dokumen pendukung yang menunjukkan aktivitas utama dalam proses bisnis toko dan kelola laporan.': 'Supporting documents showing the main activities in the shop operations and reporting process.',
    'Proses Operasional': 'Operational Process',
    'ID Test Case': 'ID Test Case',
    'Use Case Diuji': 'Use Case Tested',
    'Prosedur & Skenario Black Box': 'Procedure & Black Box Scenario',
    'Keluaran yang Diharapkan': 'Expected Output',
    'Status QA': 'QA Status',
    'Validasi Login': 'Login Validation',
    'Kelola User': 'User Management',
    'Kelola Supplier': 'Supplier Management',
    'Kelola Produk & Stok': 'Product & Stock Management',
    'Kelola Kategori': 'Category Management',
    'Transaksi Pembelian': 'Purchase Transaction',
    'Transaksi Penjualan (Kasir)': 'Sales Transaction (Cashier)',
    'Laporan Keuangan': 'Financial Report',
    '✓ Diterima / Lolos': '✓ Accepted / Passed',
    'Lihat lebih detail': 'View more detail',
    'Dokumentasi & Strategi Pengujian Mutu (QA Testing)': 'Documentation & Quality Testing Strategy (QA Testing)',
    'Hasil Pekerjaan & Dampak Bisnis': 'Work Results & Business Impact',
    'Dokumen Uji BVA Resmi (PDF) ↗': 'Official BVA Test Document (PDF) ↗',
    'Dokumen Uji Black Box Resmi (PDF) ↗': 'Official Black Box Test Document (PDF) ↗',
    'Dokumen Bukti Pengujian Boundary Value Analysis (BVA)': 'Boundary Value Analysis (BVA) Test Evidence Document',
    'Dokumen Bukti Pengujian Black Box Testing': 'Black Box Testing Evidence Document',
    'Lihat Bukti Dokumentasi & QA (PDF) ↗': 'View QA Documentation Evidence (PDF) ↗',
    'Semua Pengguna': 'All Users',
    'Kelompok Tani': 'Farmer Group',
    'Kepala Bidang': 'Head of Division',
    'Pusat Notifikasi Real-Time': 'Real-Time Notification Center',
    'Dasbor Kepala Bidang (Kabid)': 'Head of Division Dashboard',
    'Dasbor Kelompok Tani': 'Farmer Group Dashboard',
    'Dasbor Operator Dinas': 'Agency Operator Dashboard',
    'Dasbor Utama Administrator (Owner)': 'Main Administrator Dashboard (Owner)',
    'Dasbor Kasir Harian': 'Daily Cashier Dashboard',
    'Pusat Notifikasi Sistem - Update Real-Time Perubahan Status Berkas': 'System Notification Center - Real-Time Status Updates',
    'Pendaftaran mandiri kelompok tani dengan validasi legalitas dan NIK': 'Self-registration for farmer groups with legality and NIK validation',
    'Antarmuka Register Kelompok Tani': 'Farmer Group Registration Interface',
    'Halaman Kelola Pengajuan Bantuan': 'Assistance Application Management Page',
    'Tabel rekapitulasi proposal masuk, filter status, dan disposisi berkas': 'Summary table of incoming proposals, status filtering, and document disposition',
    'Bukti visual dari dokumen laporan mengenai proses penerimaan, validasi stok, dan transaksi penjualan.': 'Visual evidence from the project report documenting receiving, stock validation, and sales transactions.',
    'Bukti visual proses pengecekan ketersediaan stok, mutasi data, dan laporan penjualan.': 'Visual evidence of stock availability checks, data movement, and sales reporting.',
    'Bukti visual terkait keputusan sistem dan status pengajuan pada tahap verifikasi.': 'Visual evidence of system decisions and submission status during the verification stage.',
    'Peran Pengguna': 'User Role',
    'Wewenang & Tanggung Jawab dalam Sistem': 'Authority & Responsibilities in the System',
    'Tingkat Akses': 'Access Level',
    'Dokumen Uji BVA Resmi (PDF) ↗': 'Official BVA Test Document (PDF) ↗',
    'Dokumen Uji Black Box Resmi (PDF) ↗': 'Official Black Box Test Document (PDF) ↗',
    'Geser tabel ke samping untuk melihat seluruh parameter pengujian': 'Drag the table sideways to view the full testing parameters',
    'Semua Pengguna': 'All Users',
    'Kelompok Tani': 'Farmer Group',
    'Kepala Bidang': 'Head of Division',
    'Pusat Notifikasi Real-Time': 'Real-Time Notification Center',
    'Dasbor Kepala Bidang (Kabid)': 'Head of Division Dashboard',
    'Dasbor Kelompok Tani': 'Farmer Group Dashboard',
    'Dasbor Operator Dinas': 'Agency Operator Dashboard',
    'Halaman Kelola Pengajuan Bantuan': 'Assistance Application Management Page',
    'Pendaftaran mandiri kelompok tani dengan validasi legalitas dan NIK': 'Self-registration for farmer groups with legality and NIK validation',
    'Pemberitahuan otomatis saat proposal disetujui, ditolak, atau perlu revisi': 'Automatic notifications when a proposal is approved, rejected, or needs revision',
    'Dokumen Bukti Pengujian Boundary Value Analysis (BVA)': 'Boundary Value Analysis (BVA) Test Evidence Document',
    'Laporan Tugas Akhir Bab V: Pengujian Sistem Informasi SIBANSAR (Tabel V.2 s/d Tabel V.8) · ULBI & Dinas Perkebunan Jawa Barat.': 'Final Report Chapter V: SIBANSAR Information System Testing (Table V.2 to Table V.8) · ULBI & West Java Plantation Office.',
    'Aktor (Peran)': 'Actor (Role)',
    'Tanggung Jawab Utama dalam Sistem': 'Main Responsibilities in the System',
    'Hak Akses (RBAC)': 'Access Rights (RBAC)',
    'Admin': 'Admin',
    'Kelompok Tani': 'Farmer Group',
    'Operator Dinas': 'Agency Operator',
    'Kepala Bidang (Kabid)': 'Head of Division',
    'Manajemen akun pengguna, pemeliharaan master data sarpras, dan pengaturan hak akses.': 'User account management, master data maintenance for infrastructure assistance, and access rights configuration.',
    'Registrasi mandiri, submit proposal bantuan, upload syarat legalitas, tracking status pengajuan.': 'Self-registration, submitting assistance proposals, uploading legal requirements, and tracking application status.',
    'Verifikasi kelengkapan berkas fisik & digital, validasi lapangan, dan pembuatan rekomendasi teknis.': 'Verification of physical and digital document completeness, field validation, and preparation of technical recommendations.',
    'Meninjau berkas rekomendasi, validasi final persetujuan/penolakan (approval/reject), monitoring dasbor.': 'Reviewing recommendation files, final approval/rejection validation, and dashboard monitoring.',
    'Pengajuan & Tracking': 'Submission & Tracking',
    'Verifikasi & Rekomendasi': 'Verification & Recommendation',
    'Approval & Monitoring': 'Approval & Monitoring',
    'Business Rule Kunci:': 'Key Business Rule:',
    'Transaksi kasir tidak dapat diproses apabila stok produk bernilai nol atau lebih kecil dari jumlah yang dimasukkan ke keranjang belanja, mencegah terjadinya negative stock.': 'Cashier transactions cannot be processed when product stock is zero or lower than the quantity entered into the cart, preventing negative stock.',
    'Flowchart Transaksi Kasir': 'Cashier Transaction Flowchart',
    'Diagram proses utama dari customer order, validasi stok, hingga pencetakan nota.': 'Main process diagram from customer order, stock validation, to receipt printing.',
    'Flowchart Stok & Laporan': 'Stock & Report Flowchart',
    'Bukti visual dari dokumen laporan mengenai proses penerimaan, validasi stok, dan transaksi penjualan.': 'Visual evidence from the project report documenting receiving, stock validation, and sales transactions.',
    'Bukti visual proses pengecekan ketersediaan stok, mutasi data, dan laporan penjualan.': 'Visual evidence of stock availability checks, data movement, and sales reporting.',
    'Bukti visual terkait keputusan sistem dan status pengajuan pada tahap verifikasi.': 'Visual evidence of system decisions and submission status during the verification stage.',
    'Semua Pengguna': 'All Users',
    'Dinas Perkebunan': 'Plantation Office',
    'Antarmuka Login User (Disbun Jabar)': 'User Login Interface (Disbun Jabar)',
    'Autentikasi aman multi-peran dengan identitas resmi Dinas Perkebunan': 'Secure multi-role authentication with the official identity of the Plantation Office',
    'Antarmuka Register Kelompok Tani': 'Farmer Group Registration Interface',
    'Pendaftaran mandiri kelompok tani dengan validasi legalitas dan NIK': 'Self-registered farmer group enrollment with legal validation and NIK verification',
    'Dasbor Kepala Bidang (Kabid)': 'Head of Division Dashboard',
    'Grafik ringkasan keputusan, jumlah menunggu approval, dan aksi cepat': 'Summary of decisions, pending approvals, and quick actions',
    'Halaman Kelola Pengajuan Bantuan': 'Assistance Application Management Page',
    'Tabel rekapitulasi proposal masuk, filter status, dan disposisi berkas': 'Summary table of incoming proposals, status filtering, and document disposition',
    'Dasbor Operator Dinas': 'Agency Operator Dashboard',
    'Monitoring berkas proposal baru dan validasi persyaratan administrasi': 'Monitoring new proposal files and validating administrative requirements',
    'Dasbor Kelompok Tani': 'Farmer Group Dashboard',
    'Formulir pengajuan proposal mandiri dan pelacakan status bantuan': 'Self-submission proposal form and assistance status tracking',
    'Halaman Kelola Laporan': 'Report Management Page',
    'Cetak berita acara serah terima dan rekapitulasi penyaluran bantuan sarpras': 'Print handover reports and summary of infrastructure assistance distribution',
    'Pusat Notifikasi Real-Time': 'Real-Time Notification Center',
    'Pemberitahuan otomatis saat proposal disetujui, ditolak, atau perlu revisi': 'Automatic notifications when a proposal is approved, rejected, or requires revision',
    'Dokumentasi & Strategi Pengujian Mutu (QA Testing)': 'Documentation & Quality Testing Strategy (QA Testing)',
    'Menjamin keandalan fungsionalitas, validasi input batas nilai (boundary), dan keamanan hak akses sistem melalui pengujian Boundary Value Analysis (BVA) dan Black Box Testing terstruktur pada 7 modul utama sesuai Dokumen Pembangunan Perangkat Lunak (DPPL) / Bab V Laporan Tugas Akhir.': 'Ensuring the reliability of functionality, boundary input validation, and system access security through structured Boundary Value Analysis (BVA) and Black Box Testing on 7 main modules according to the Software Development Document (DPPL) / Chapter V Final Report.',
    'Dokumen Bukti Pengujian Boundary Value Analysis (BVA)': 'Boundary Value Analysis (BVA) Test Evidence Document',
    'Laporan Tugas Akhir Bab V: Pengujian Sistem Informasi SIBANSAR (Tabel V.2 s/d Tabel V.8) · ULBI & Dinas Perkebunan Jawa Barat.': 'Final Report Chapter V: SIBANSAR Information System Testing (Table V.2 to Table V.8) · ULBI & West Java Plantation Office.',
    'Lihat lebih detail': 'View more detail',
    'Lihat Bukti Dokumentasi & QA (PDF) ↗': 'View QA Documentation Evidence (PDF) ↗',
    'Peran Pengguna': 'User Role',
    'Wewenang & Tanggung Jawab dalam Sistem': 'Authority & Responsibilities in the System',
    'Tingkat Akses': 'Access Level',
    'Pemilik Toko (Owner / Admin)': 'Store Owner (Owner / Admin)',
    'Melihat dashboard pendapatan real-time, laporan laba/rugi, kelola master produk & harga, transaksi pembelian supplier, dan manajemen akun kasir.': 'View real-time revenue dashboard, profit/loss reports, product & pricing master data, supplier purchase transactions, and cashier account management.',
    'Full Access & Analytics': 'Full Access & Analytics',
    'Kasir Toko': 'Store Cashier',
    'Melakukan input transaksi belanja cepat, cetak struk nota, cek ketersediaan stok produk, dan rekap penutupan kasir shift harian.': 'Process fast retail transactions, print receipts, check product stock availability, and summarize daily cashier shift closing.',
    'POS Kasir & Struk': 'POS Cashier & Receipt',
    'Owner / Admin': 'Owner / Admin',
    'Alur Kasir Cepat': 'Fast Cashier Flow',
    'Auto Stock Deduction': 'Automatic Stock Deduction',
    'Pencatatan Pembelian Supplier': 'Supplier Purchase Recording',
    'Business Rule Kunci:': 'Key Business Rule:',
    'Skema Pemodelan Basis Data Terdistribusi': 'Distributed Data Model Schema',
    'Relasi referensial antara entitas produk, transaksi harian, dan mutasi stok': 'Referential relationships between product, daily transaction, and stock mutation entities',
    'ERD / Relasional': 'ERD / Relational',
    'Modul Transaksi Kasir POS Cepat': 'Fast POS Cashier Transaction Module',
    'Keranjang belanja real-time, pencarian instan produk, kalkulasi diskon & kembalian': 'Real-time cart, instant product search, discount and change calculation',
    'Dasbor Utama Administrator (Owner)': 'Main Administrator Dashboard (Owner)',
    'Monitoring omset harian, jumlah transaksi, total keuntungan, dan peringatan stok minimum': 'Monitoring daily turnover, transaction volume, total profit, and low-stock warnings',
    'Dasbor Kasir Harian': 'Daily Cashier Dashboard',
    'Ringkasan transaksi shift berjalan dan tombol cepat masuk ke modul kasir': 'Summary of current shift transactions and quick access to cashier module',
    'Kelola Pembelian Produk dari Supplier': 'Manage Product Purchases from Supplier',
    'Pencatatan pasokan tembakau masuk, harga modal beli, dan penambahan kuantitas stok': 'Recording incoming tobacco supply, purchase cost, and stock quantity additions',
    'Kelola Master Produk & Inventori': 'Manage Product & Inventory Master',
    'Manajemen multi-kategori (tembakau, papir, cerutu), satuan ukuran, harga beli & jual': 'Multi-category management (tobacco, paper, cigars), unit sizes, purchase & selling prices',
    'Kelola Akun Pengguna & Wewenang': 'Manage User Accounts & Permissions',
    'Pengaturan kredensial akun kasir, pergantian password, dan pemisahan hak akses': 'Cashier account credential settings, password changes, and separation of access rights',
    'Hasil Pekerjaan & Dampak Bisnis': 'Work Results & Business Impact',
    'Implementasi SIPOSTAM berhasil mentransformasi tata kelola operasional Toko Alam Tembakau menjadi lebih cepat, akurat, dan menguntungkan.': 'The SIPOSTAM implementation successfully transformed the operational management of Toko Alam Tembakau into a faster, more accurate, and more profitable system.',
    'Transaksi Cepat &lt;15 Detik': 'Fast Transactions &lt;15 Seconds',
    'Pelayanan kasir berlangsung kurang dari 15 detik per transaksi dengan nota struk digital tercetak rapi.': 'Cashier service takes less than 15 seconds per transaction with neatly printed digital receipts.',
    'Akurasi Stok 100%': '100% Stock Accuracy',
    'Mengeliminasi selisih stok fisik tembakau di gudang berkat pencatatan mutasi masuk dan keluar yang tersinkronisasi otomatis.': 'Eliminated physical tobacco stock differences in the warehouse thanks to automatically synchronized inbound and outbound stock movements.',
    'Analitik Laba Real-Time': 'Real-Time Profit Analytics',
    'Pemilik toko dapat memantau perputaran omset harian kapan saja tanpa perlu merekap nota manual pada malam hari.': 'The store owner can monitor daily turnover anytime without manually recapping receipts at night.',
    '✓ Terpetakan SKPL': '✓ Mapped to SRS',
    'Pengujian Validasi (Black Box)': 'Validation Testing (Black Box)',
    'Pengujian Unit (Black Box)': 'Unit Testing (Black Box)',
    'Kelas Uji (Modul)': 'Test Class (Module)',
    'Butir Uji & Cakupan Skenario': 'Test Items & Scenario Scope',
    'Tingkat & Metode Uji': 'Test Level & Method',
    'Status Dokumen': 'Document Status',
    'BPMN Proses Utama Pencatatan Proyek': 'Main Project Recording BPMN Process',
    'BPMN Menganalisis Kebutuhan Website': 'Website Requirements Analysis BPMN',
    'BPMN Jadwal & Pembagian Tugas': 'Schedule & Task Delegation BPMN',
    'BPMN Pembuatan & Review Laporan': 'Report Generation & Review BPMN',
    'Context Diagram SIMPPPW': 'SIMPPPW Context Diagram',
    'Data Flow Diagram (DFD) Level 1': 'Data Flow Diagram (DFD) Level 1',
    'Entity Relationship Diagram (ERD)': 'Entity Relationship Diagram (ERD)',
    'Physical Data Model (PDM)': 'Physical Data Model (PDM)',
    'Halaman Login Multi-Peran': 'Multi-Role Login Page',
    'Dashboard Admin / Analys': 'Admin / Analyst Dashboard',
    'Menu Kelola User': 'User Management Menu',
    'Menu Kelola Kebutuhan': 'Requirements Management Menu',
    'Dashboard Project Manager': 'Project Manager Dashboard',
    'Menu Kelola Proyek': 'Project Management Menu',
    'Menu Kelola Tugas': 'Task Management Menu',
    'Menu Kelola Jadwal': 'Schedule Management Menu',
    'Dashboard & Kalender Developer': 'Developer Dashboard & Calendar',
    'Menu Lihat Tugas Harian': 'Daily Task View Menu',
    'Dashboard Eksekutif (CEO)': 'Executive Dashboard (CEO)',
    'Menu Laporan Rekap Proyek': 'Project Recap Report Menu',
    'Proyek Sebelumnya: SIPOSTAM': 'Previous Project: SIPOSTAM',
    'Proyek Selanjutnya: SIBANSAR': 'Next Project: SIBANSAR'
  };

  const activeMap = lang === 'en' ? replacements : Object.fromEntries(Object.entries(replacements).map(([from, to]) => [to, from]));

  Object.entries(activeMap).forEach(([from, to]) => {
    const walker = document.createTreeWalker(casePage, NodeFilter.SHOW_TEXT, null);
    while (walker.nextNode()) {
      const textNode = walker.currentNode;
      if (textNode.nodeValue && textNode.nodeValue.includes(from)) {
        textNode.nodeValue = textNode.nodeValue.replaceAll(from, to);
      }
    }
  });
}

function initLanguageSwitcher() {
  const langButtons = document.querySelectorAll('.lang-btn');
  if (!langButtons.length) return;

  const applyLanguage = (lang) => {
    const dictionary = translations[lang] || translations.id;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dictionary[key]) {
        el.textContent = dictionary[key];
      }
    });

    applyHomeTextFallbacks(lang);
    applyCaseStudyTextFallbacks(lang);

    langButtons.forEach((button) => {
      const isActive = button.dataset.lang === lang;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    document.documentElement.lang = lang;
    setStoredValue('rf-lang', lang);
  };

  langButtons.forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.lang));
  });

  const savedLang = getStoredValue('rf-lang', 'id');
  applyLanguage(savedLang in translations ? savedLang : 'id');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}

/* --------------------------------------------------------------------------
   NAVIGATION & SCROLL SPY
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-item-link');

  // Build target sections array directly from nav links
  const navSections = [];
  navItems.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        navSections.push({ id: targetId, el: targetEl, link: link });
      }
    }
  });

  let isClickScrolling = false;
  let clickTimeout = null;

  const setActiveLink = (activeLink) => {
    navItems.forEach(link => {
      if (link === activeLink) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  const updateScrollSpy = () => {
    // Navbar background shadow on scroll
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      if (window.innerWidth <= 820) {
        navbar.style.transform = 'translate3d(0, 0, 0)';
        navbar.style.opacity = '1';
        navbar.style.visibility = 'visible';
      }
    }

    // If currently performing smooth scroll from a click, don't override active link
    if (isClickScrolling) return;

    const scrollPos = window.scrollY + 160;
    const docHeight = document.documentElement.scrollHeight;
    const scrollBottom = window.innerHeight + window.scrollY;

    // 1. If at bottom of page, highlight the last nav item (Kontak)
    if (scrollBottom >= docHeight - 80 && navSections.length > 0) {
      setActiveLink(navSections[navSections.length - 1].link);
      return;
    }

    // 2. If at the very top (Hero section), no section link is active
    if (window.scrollY < 120) {
      setActiveLink(null);
      return;
    }

    // 3. Find the last section whose absolute top position has been reached
    let currentItem = null;
    for (let i = 0; i < navSections.length; i++) {
      const sectionTop = navSections[i].el.getBoundingClientRect().top + window.scrollY;
      if (scrollPos >= sectionTop) {
        currentItem = navSections[i];
      }
    }

    setActiveLink(currentItem ? currentItem.link : null);
  };

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  window.addEventListener('resize', updateScrollSpy, { passive: true });

  // Instant active state on click with smooth scroll locking
  navItems.forEach(link => {
    link.addEventListener('click', function () {
      setActiveLink(this);
      isClickScrolling = true;
      clearTimeout(clickTimeout);
      clickTimeout = setTimeout(() => {
        isClickScrolling = false;
        updateScrollSpy();
      }, 800);

      if (navLinks) navLinks.classList.remove('mobile-open');
      if (mobileToggle) mobileToggle.innerHTML = ICON_HAMBURGER_SVG;
    });
  });

  // Check on page load and on hashchange
  updateScrollSpy();
  window.addEventListener('hashchange', updateScrollSpy);
}

/* --------------------------------------------------------------------------
   MOBILE PROJECT SUMMARY EXPAND / COLLAPSE
   -------------------------------------------------------------------------- */
function initMobileSummaryToggles() {
  const buttons = document.querySelectorAll('.project-summary-more');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const summary = btn.previousElementSibling;
      if (!summary || !summary.classList.contains('project-summary')) return;

      const expanded = summary.classList.toggle('is-expanded');
      btn.setAttribute('aria-expanded', String(expanded));

      const key = expanded ? 'readLessSummary' : 'readMoreSummary';
      btn.setAttribute('data-i18n', key);
      const lang = document.documentElement.lang === 'en' ? 'en' : 'id';
      const dict = translations[lang] || translations.id;
      if (dict[key]) btn.textContent = dict[key];
    });
  });
}

/* --------------------------------------------------------------------------
   MOBILE SPLASH PRELOADER
   -------------------------------------------------------------------------- */
function initMobilePreloader() {
  const preloader = document.getElementById('mobilePreloader');
  if (!preloader || preloader.dataset.initialized === 'true') return;
  preloader.dataset.initialized = 'true';

  const isMobile = window.matchMedia('(max-width: 820px)').matches;
  const skip = document.documentElement.classList.contains('skip-preloader');
  if (!isMobile || skip) {
    preloader.remove();
    return;
  }

  const wordEl = document.getElementById('mobilePreloaderWord');
  const bar = document.getElementById('mobilePreloaderBar');
  const pct = document.getElementById('mobilePreloaderPct');
  const dino = document.getElementById('mobilePreloaderDino');
  const hudText = document.getElementById('mobilePreloaderHudText');
  const stepEl = document.getElementById('mobilePreloaderStep');
  const steps = [
    { text: 'Welcome to my portfolio', hud: 'INITIALIZING', theme: 'theme-dark', delay: 560 },
    { text: 'Muhammad', hud: 'SYSTEM_ANALYST', theme: 'theme-light', delay: 420 },
    { text: 'Reyhan', hud: 'QA_TESTER', theme: 'theme-dark', delay: 420 },
    { text: 'Fadinar.', hud: 'WEB_DEVELOPER', theme: 'theme-light', delay: 440 },
    { text: 'Ready!', hud: 'COMPLETE', theme: 'theme-dark', delay: 520 }
  ];

  const totalDuration = steps.reduce((sum, s) => sum + s.delay, 0);
  const startTime = performance.now();
  let stepIdx = 0;
  let dismissed = false;
  let dinoDived = false;

  document.body.style.overflow = 'hidden';

  const triggerDinoDive = () => {
    if (dinoDived) return;
    dinoDived = true;
    if (dino) {
      dino.style.left = '50%';
      dino.classList.add('is-diving');
    }
    const hole = preloader.querySelector('.mobile-preloader-hole');
    if (hole) hole.classList.add('is-open');
  };

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    triggerDinoDive();
    if (bar) bar.style.width = '100%';
    if (pct) pct.textContent = '100%';
    preloader.classList.add('is-done');
    document.body.style.overflow = '';
    setTimeout(() => preloader.remove(), 450);
  };

  const tickProgress = (now) => {
    if (dismissed) return;
    const progress = Math.min((now - startTime) / totalDuration, 1);
    const value = Math.round(progress * 100);
    if (bar) bar.style.width = `${value}%`;
    if (pct) pct.textContent = `${value}%`;
    if (!dinoDived) {
      if (progress >= 0.5) {
        triggerDinoDive();
      } else if (dino) {
        dino.style.left = `${value}%`;
      }
    }
    if (progress < 1) {
      requestAnimationFrame(tickProgress);
    }
  };

  const showStep = (idx) => {
    if (dismissed) return;
    const step = steps[idx];
    if (!step) {
      if (document.readyState === 'complete') {
        dismiss();
      } else {
        window.addEventListener('load', dismiss, { once: true });
      }
      return;
    }

    preloader.classList.remove('theme-dark', 'theme-light');
    preloader.classList.add(step.theme);
    if (hudText) hudText.textContent = step.hud;
    if (stepEl) stepEl.textContent = `0${idx + 1} / 0${steps.length}`;

    if (wordEl) {
      if (idx === 0) {
        wordEl.textContent = step.text;
        wordEl.classList.remove('is-exit');
        wordEl.classList.add('is-active');
      } else {
        wordEl.classList.remove('is-active');
        wordEl.classList.add('is-exit');
        setTimeout(() => {
          if (dismissed) return;
          wordEl.textContent = step.text;
          wordEl.classList.remove('is-exit');
          void wordEl.offsetWidth;
          wordEl.classList.add('is-active');
        }, 160);
      }
    }

    setTimeout(() => {
      stepIdx += 1;
      showStep(stepIdx);
    }, step.delay);
  };

  requestAnimationFrame(tickProgress);
  showStep(0);
  setTimeout(dismiss, 4200);
}

/* --------------------------------------------------------------------------
   LIGHTBOX FOR ARTIFACT INSPECTOR / DIAGRAM ZOOM
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCap = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxCloseBtn');

  if (closeBtn && lightbox) {
    closeBtn.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === closeBtn) {
        lightbox.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
      }
    });
  }

  // Bind any existing elements with open-lightbox class
  document.querySelectorAll('.open-lightbox').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-img');
      const cap = el.getAttribute('data-caption');
      openLightbox(src, cap);
    });
  });
}

function openLightbox(src, caption) {
  const lightbox = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCap = document.getElementById('lightboxCaption');

  if (lightbox && lightboxImg) {
    lightboxImg.src = src;
    if (lightboxCap) lightboxCap.textContent = caption || 'Diagram Artefak Sistem';
    lightbox.classList.add('active');
  }
}

/* --------------------------------------------------------------------------
   COPY TO CLIPBOARD BUTTONS
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-trigger');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Tersalin: ${textToCopy}`);
          const originalText = btn.innerHTML;
          btn.innerHTML = '<span>✓</span> Tersalin!';
          setTimeout(() => {
            btn.innerHTML = originalText;
          }, 2200);
        }).catch(() => {
          showToast('Gagal menyalin teks');
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   TOAST NOTIFICATION HELPER
   -------------------------------------------------------------------------- */
function showToast(message) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span style="display:inline-flex;align-items:center;color:#10b981;margin-right:4px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></span> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* --------------------------------------------------------------------------
   SCROLL-TRIGGERED ANIMATIONS (Intersection Observer)
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const animatedEls = document.querySelectorAll(
    '.exp-row, .clean-project-card, .skill-col-card, .achieve-card, ' +
    '.cert-featured-card, .cert-small-card, .contact-link-box, ' +
    '.collab-wrapper, .hero-cert-badge, .focus-item, .section-alt'
  );

  animatedEls.forEach((el) => {
    el.classList.add('anim-hidden');
    el.style.setProperty('--anim-delay', '0ms');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const delay = Number.parseFloat(el.style.getPropertyValue('--anim-delay')) || 0;

      const reveal = () => {
        el.classList.add('anim-visible');
        el.classList.remove('anim-hidden');
      };

      if (delay > 0) {
        requestAnimationFrame(() => setTimeout(reveal, Math.min(delay, 120)));
      } else {
        requestAnimationFrame(reveal);
      }

      observer.unobserve(el);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -5% 0px'
  });

  document.querySelectorAll('.anim-hidden').forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   READING PROGRESS BAR
   -------------------------------------------------------------------------- */
function initReadingProgress() {
  const bar = document.createElement('div');
  bar.id = 'readingProgress';
  bar.style.cssText = [
    'position:fixed', 'top:0', 'left:0', 'height:3px', 'width:0%',
    'background:linear-gradient(90deg,#2563eb,#60a5fa)',
    'z-index:9999', 'transition:width 0.08s linear', 'pointer-events:none',
    'border-radius:0 2px 2px 0'
  ].join(';');
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min((window.scrollY / docH) * 100, 100) : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   ANIMATED NUMBER COUNTERS
   -------------------------------------------------------------------------- */
function initNumberCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  const seen = new WeakSet();

  const countUp = (el) => {
    if (seen.has(el)) return;
    seen.add(el);
    const raw = el.textContent.trim();
    const suffix = raw.replace(/[\d.]/g, '');
    const value = parseFloat(raw) || 0;
    const isFloat = raw.includes('.');
    const duration = 1500;
    const startTime = performance.now();

    const update = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = eased * value;
      el.textContent = isFloat ? cur.toFixed(2) + suffix : Math.round(cur) + suffix;
      if (t < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { countUp(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => obs.observe(el));
}

/* --------------------------------------------------------------------------
   BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'backToTopBtn';
  btn.title = 'Kembali ke atas';
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>';
  btn.style.cssText = [
    'position:fixed', 'bottom:28px', 'right:28px', 'width:44px', 'height:44px',
    'border-radius:50%', 'background:#0f172a', 'color:#fff', 'border:none',
    'cursor:pointer', 'display:flex', 'align-items:center', 'justify-content:center',
    'box-shadow:0 4px 20px rgba(15,23,42,0.3)',
    'opacity:0', 'transform:translateY(14px) scale(0.8)',
    'transition:all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
    'z-index:800', 'pointer-events:none'
  ].join(';');
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 380;
    btn.style.opacity = show ? '1' : '0';
    btn.style.transform = show ? 'translateY(0) scale(1)' : 'translateY(14px) scale(0.8)';
    btn.style.pointerEvents = show ? 'auto' : 'none';
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Add hover effect
  btn.addEventListener('mouseenter', () => { btn.style.background = '#2563eb'; btn.style.transform = 'translateY(-2px) scale(1.08)'; });
  btn.addEventListener('mouseleave', () => { btn.style.background = '#0f172a'; btn.style.transform = 'translateY(0) scale(1)'; });
}

/* --------------------------------------------------------------------------
   RIPPLE EFFECT ON BUTTONS
   -------------------------------------------------------------------------- */
function initRippleEffects() {
  document.querySelectorAll('.btn, .btn-nav-cv').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = [
        `position:absolute`,
        `width:${size}px`, `height:${size}px`,
        `left:${e.clientX - rect.left - size / 2}px`,
        `top:${e.clientY - rect.top - size / 2}px`,
        'background:rgba(255,255,255,0.25)',
        'border-radius:50%',
        'transform:scale(0)',
        'animation:ripple-anim 0.55s ease-out forwards',
        'pointer-events:none'
      ].join(';');
      const orig = this.style.position;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => { ripple.remove(); if (!orig) this.style.position = ''; }, 600);
    });
  });
}

/* --------------------------------------------------------------------------
   ENHANCED MOBILE DRAWER WITH BACKDROP
   -------------------------------------------------------------------------- */
function initMobileDrowerEnhanced() {
  if (window.__mobileDrawerInitialized) return;
  window.__mobileDrawerInitialized = true;

  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (!mobileToggle || !navLinks) return;

  let backdrop = document.getElementById('mobileBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'mobileBackdrop';
    backdrop.style.cssText = [
      'position:fixed', 'inset:0',
      'background:rgba(15,23,42,0.55)',
      'backdrop-filter:blur(4px)',
      'z-index:950',
      'opacity:0', 'pointer-events:none',
      'transition:opacity 0.3s ease'
    ].join(';');
    document.body.appendChild(backdrop);
  }

  const openMenu = () => {
    navLinks.classList.add('mobile-open');
    backdrop.style.opacity = '1';
    backdrop.style.pointerEvents = 'auto';
    mobileToggle.innerHTML = ICON_CLOSE_SVG;
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    navLinks.classList.remove('mobile-open');
    backdrop.style.opacity = '0';
    backdrop.style.pointerEvents = 'none';
    mobileToggle.innerHTML = ICON_HAMBURGER_SVG;
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  mobileToggle.onclick = (e) => {
    e.stopPropagation();
    if (navLinks.classList.contains('mobile-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  backdrop.onclick = closeMenu;

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      setTimeout(closeMenu, 120);
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* --------------------------------------------------------------------------
   TYPING ANIMATION FOR HERO ROLE
   -------------------------------------------------------------------------- */
function initTypingAnimation() {
  const heroRole = document.querySelector('.hero-role');
  if (!heroRole) return;

  const roles = [
    'Junior System Analyst · QA Tester',
    'IT Support · Helpdesk & Troubleshooting',
    'Black Box Tester · QA Tester',
    'Business Process Modeler · BPMN',
    'Web Developer · Laravel & MySQL'
  ];

  let roleIdx = 0, charIdx = roles[0].length, isDeleting = false, isPaused = false;

  // Inject cursor
  const textNode = document.createTextNode(roles[0]);
  const cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.id = 'typingCursor';
  cursor.style.cssText = 'color:var(--accent-blue);margin-left:1px;';
  heroRole.textContent = '';
  heroRole.appendChild(textNode);
  heroRole.appendChild(cursor);

  const type = () => {
    if (isPaused) return;
    const role = roles[roleIdx];
    const speed = isDeleting ? 38 : 72;

    if (!isDeleting) {
      charIdx++;
      textNode.textContent = role.slice(0, charIdx);
      if (charIdx >= role.length) {
        isPaused = true;
        setTimeout(() => { isDeleting = true; isPaused = false; type(); }, 2600);
        return;
      }
    } else {
      charIdx--;
      textNode.textContent = role.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(type, speed);
  };

  setTimeout(type, 3200);
}

/* --------------------------------------------------------------------------
   SUBTLE CARD TILT ON HOVER
   -------------------------------------------------------------------------- */
function initCardTiltEffect() {
  document.querySelectorAll('.clean-project-card, .achieve-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-3px)`;
      card.style.transition = 'transform 0.12s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.35s ease, box-shadow 0.35s ease';
    });
  });
}
















