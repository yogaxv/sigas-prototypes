// SIGAS prototype — centralized sample data
const SIGAS_DATA = {
  appName: "SIGAS",
  appTagline: "Sistem Informasi GIS Jaringan SPAM/RPAM",

  currentUser: { name: "Admin SIGAS", role: "Administrator", email: "admin@sigas.id", phone: "0812-3456-7890", initial: "A" },

  zones: [
    { code: "ZA-01", name: "Zona A - Cempaka", luas: "182,4", meterInduk: "MI-ZA-01", color: "#7dd3fc", center: [-6.8930, 107.6150], radius: 900 },
    { code: "ZA-02", name: "Zona B - Melati", luas: "210,1", meterInduk: "MI-ZA-02", color: "#c4b5fd", center: [-6.8995, 107.6112], radius: 850 },
    { code: "ZA-03", name: "Zona C - Anggrek", luas: "165,0", meterInduk: "MI-ZA-03", color: "#86efac", center: [-6.9050, 107.6250], radius: 950 },
    { code: "ZA-04", name: "Zona D - Dahlia", luas: "198,7", meterInduk: "—", color: "#fdba74", center: [-6.8860, 107.6230], radius: 800 },
    { code: "ZA-05", name: "Zona E - Flamboyan", luas: "120,5", meterInduk: "MI-ZA-05", color: "#a5b4fc", center: [-6.9100, 107.6050], radius: 700 },
    { code: "ZA-06", name: "Zona F - Kenanga", luas: "140,2", meterInduk: "MI-ZA-06", color: "#a7c4a0", center: [-6.8800, 107.6300], radius: 700 },
  ],

  users: [
    { name: "Admin SIGAS", email: "admin@sigas.id", role: "Admin", zona: "—", status: "Aktif", lastLogin: "04 Nov 2026, 08:10" },
    { name: "Dewi Lestari", email: "dewi.l@sigas.id", role: "Validator", zona: "—", status: "Aktif", lastLogin: "03 Nov 2026, 16:40" },
    { name: "Hendra Saputra", email: "hendra.s@sigas.id", role: "Viewer", zona: "—", status: "Aktif", lastLogin: "01 Nov 2026, 09:05" },
    { name: "Budi Santoso", email: "budi.s@sigas.id", role: "Surveyor", zona: "Zona A", status: "Aktif", lastLogin: "03 Nov 2026, 14:22" },
    { name: "Agus Wijaya", email: "agus.w@sigas.id", role: "Surveyor", zona: "Zona C", status: "Nonaktif", lastLogin: "20 Okt 2026, 11:00" },
    { name: "Siti Aminah", email: "siti.a@sigas.id", role: "Surveyor", zona: "Zona B", status: "Aktif", lastLogin: "03 Nov 2026, 16:02" },
    { name: "Rina Kartika", email: "rina.k@sigas.id", role: "Surveyor", zona: "Zona D", status: "Aktif", lastLogin: "02 Nov 2026, 10:44" },
    { name: "Dedi Hermawan", email: "dedi.h@sigas.id", role: "Surveyor", zona: "Zona E", status: "Aktif", lastLogin: "01 Nov 2026, 08:15" },
  ],

  // Sample pipe network (GeoJSON-ish, around a generic small-town area)
  pipes: [
    { id: "PIP-004821", zona: "Zona A - Cempaka", diameter: 110, material: "HDPE", fungsi: "Distribusi", tahun: 2019, kedalaman: "0,8", kondisi: "Baik", status: "Disetujui", akurasi: "Survey GPS", surveyor: "Budi Santoso", tglInput: "28 Okt 2026", validator: "Admin SIGAS", tglValidasi: "30 Okt 2026", catatan: "Pipa dalam kondisi baik, tidak ada temuan kebocoran saat survey.",
      coords: [[-6.8945,107.6128],[-6.8930,107.6150],[-6.8912,107.6171],[-6.8895,107.6190]] },
    { id: "PIP-004822", zona: "Zona A - Cempaka", diameter: 63, material: "PVC", fungsi: "Dinas", tahun: 2016, kedalaman: "0,6", kondisi: "Sedang", status: "Menunggu validasi", akurasi: "Survey GPS", surveyor: "Budi Santoso", tglInput: "03 Nov 2026", validator: "—", tglValidasi: "—", catatan: "Menunggu validasi, ditemukan kemungkinan duplikat titik.",
      coords: [[-6.8895,107.6190],[-6.8880,107.6205],[-6.8865,107.6220]] },
    { id: "PIP-004850", zona: "Zona B - Melati", diameter: 200, material: "DCIP", fungsi: "Transmisi", tahun: 2012, kedalaman: "1,2", kondisi: "Baik", status: "Disetujui", akurasi: "As-built", surveyor: "Siti Aminah", tglInput: "25 Okt 2026", validator: "Dewi Lestari", tglValidasi: "26 Okt 2026", catatan: "Data diambil dari gambar as-built lama.",
      coords: [[-6.9010,107.6080],[-6.8980,107.6110],[-6.8945,107.6128]] },
    { id: "PIP-004900", zona: "Zona C - Anggrek", diameter: 350, material: "GIP", fungsi: "Transmisi", tahun: 2008, kedalaman: "1,5", kondisi: "Rusak", status: "Disetujui", akurasi: "Estimasi", surveyor: "Agus Wijaya", tglInput: "18 Okt 2026", validator: "Dewi Lestari", tglValidasi: "19 Okt 2026", catatan: "Estimasi posisi dari peta lama, perlu verifikasi lapangan lanjutan.",
      coords: [[-6.9080,107.6220],[-6.9050,107.6250],[-6.9010,107.6080]], dashed: true },
    { id: "PIP-004910", zona: "Zona D - Dahlia", diameter: 150, material: "PVC", fungsi: "Distribusi", tahun: 2020, kedalaman: "0,9", kondisi: "Baik", status: "Disetujui", akurasi: "Survey GPS", surveyor: "Rina Kartika", tglInput: "15 Okt 2026", validator: "Admin SIGAS", tglValidasi: "16 Okt 2026", catatan: "—",
      coords: [[-6.8850,107.6245],[-6.8870,107.6260],[-6.8895,107.6190]] },
  ],

  points: [
    { id: "SR-029104", type: "wm", label: "Sambungan Pelanggan", zona: "Zona B - Melati", status: "Disetujui", akurasi: "Survey GPS", lat: -6.8995, lng: 107.6112, nama: "Siti Aminah", alamat: "Jl. Melati No. 12", noMeter: "MT-29104", merek: "Itron", ukuran: "1/2 inch", tahunPasang: 2018, angkaMeter: "01245", kondisiMeter: "Normal", statusSambungan: "Aktif" },
    { id: "RSV-01", type: "reservoir", label: "Reservoir", zona: "Zona A - Cempaka", status: "Disetujui", akurasi: "As-built", lat: -6.8930, lng: 107.6150, nama: "Reservoir Cempaka", kapasitas: "500", elevasi: "120", jenis: "Ground", kondisi: "Baik" },
    { id: "BST-01", type: "booster", label: "Booster Pump", zona: "Zona C - Anggrek", status: "Disetujui", akurasi: "Survey GPS", lat: -6.9050, lng: 107.6250, nama: "Booster Anggrek 1", kapasitas: "15", head: "40", daya: "11", jamOperasi: "18", kondisi: "Baik" },
    { id: "VLV-00812", type: "valve", label: "Valve", zona: "Zona A - Cempaka", status: "Disetujui", akurasi: "Survey GPS", lat: -6.8912, lng: 107.6171, jenis: "Gate", diameter: 110, posisi: "Buka", kondisi: "Baik" },
    { id: "HYD-04", type: "hydrant", label: "Hydrant", zona: "Zona B - Melati", status: "Disetujui", akurasi: "Survey GPS", lat: -6.8980, lng: 107.6110, diameter: 100, kondisi: "Baik" },
    { id: "MI-ZA-01", type: "meter_induk", label: "Meter Induk", zona: "Zona A - Cempaka", status: "Disetujui", akurasi: "As-built", lat: -6.8945, lng: 107.6128, nama: "Meter Induk Cempaka", diameter: 150, jenisMeter: "Ultrasonic", kondisi: "Baik" },
  ],

  findings: [
    { id: "TMN-101", jenis: "Kebocoran", zona: "Zona C - Anggrek", tanggal: "03 Nov 2026", status: "Terbuka", keparahan: "Berat", deskripsi: "Kebocoran di sambungan pipa transmisi 350mm.", surveyor: "Agus Wijaya", lat: -6.9060, lng: 107.6245 },
    { id: "TMN-102", jenis: "Kerusakan", zona: "Zona B - Melati", tanggal: "02 Nov 2026", status: "Ditangani", keparahan: "Sedang", deskripsi: "Valve macet, tidak bisa ditutup penuh.", surveyor: "Siti Aminah", lat: -6.8990, lng: 107.6115 },
    { id: "TMN-103", jenis: "Sambungan mencurigakan", zona: "Zona F - Kenanga", tanggal: "01 Nov 2026", status: "Terbuka", keparahan: "Sedang", deskripsi: "Sambungan ilegal diduga di jalur distribusi.", surveyor: "Dedi Hermawan", lat: -6.8805, lng: 107.6295 },
    { id: "TMN-104", jenis: "Meter rusak", zona: "Zona A - Cempaka", tanggal: "31 Okt 2026", status: "Selesai", keparahan: "Ringan", deskripsi: "Meter buram, sudah diganti unit baru.", surveyor: "Budi Santoso", lat: -6.8920, lng: 107.6145 },
    { id: "TMN-105", jenis: "Kebocoran", zona: "Zona H - Dahlia", tanggal: "30 Okt 2026", status: "Ditangani", keparahan: "Sedang", deskripsi: "Rembesan kecil pada sambungan pipa dinas.", surveyor: "Rina Kartika", lat: -6.8860, lng: 107.6255 },
  ],

  surveyAreas: [
    { nama: "Zona A - Cempaka (RT 01-05)", zona: "Zona A", zonaCode: "ZA-01", surveyor: "Budi Santoso", target: "Pipa, WM — 500", progres: 62, periode: "01-30 Nov 2026", status: "Berjalan",
      detail: { perSurveyor: [{ nama: "Budi Santoso", jumlah: 310, disetujui: 260, menunggu: 35, ditolak: 15 }] } },
    { nama: "Zona C - Anggrek (RT 02-04)", zona: "Zona C", zonaCode: "ZA-03", surveyor: "Agus Wijaya", target: "Pipa — 600", progres: 28, periode: "05-25 Nov 2026", status: "Berjalan",
      detail: { perSurveyor: [{ nama: "Agus Wijaya", jumlah: 168, disetujui: 120, menunggu: 30, ditolak: 18 }] } },
    { nama: "Zona B - Melati (RT 01-03)", zona: "Zona B", zonaCode: "ZA-02", surveyor: "Siti Aminah", target: "WM — 450", progres: 100, periode: "01-20 Okt 2026", status: "Selesai",
      detail: { perSurveyor: [{ nama: "Siti Aminah", jumlah: 450, disetujui: 450, menunggu: 0, ditolak: 0 }] } },
    { nama: "Zona E - Flamboyan", zona: "Zona E", zonaCode: "ZA-05", surveyor: "—", target: "Temuan — 200", progres: 0, periode: "10-30 Nov 2026", status: "Belum mulai",
      detail: { perSurveyor: [] } },
  ],

  surveyProgressPerSurveyor: [
    { name: "Budi Santoso", value: 420 },
    { name: "Siti Aminah", value: 380 },
    { name: "Agus Wijaya", value: 310 },
    { name: "Rina Kartika", value: 275 },
    { name: "Dedi Hermawan", value: 190 },
  ],

  validationQueue: [
    { id: "PIP-004822", jenis: "Pipa", zona: "Zona A", surveyor: "Budi Santoso", tanggal: "03 Nov 2026",
      warnings: ["Titik duplikat terdeteksi (jarak 1,4 m dari titik sejenis)", "Pipa belum tersambung ke pipa lain di ujung akhir"],
      attrs: { "Zona/DMA": "Zona A - Cempaka", "Diameter": "110 mm", "Material": "HDPE", "Kondisi": "Baik", "Surveyor": "Budi Santoso", "Tanggal input": "03 Nov 2026, 09:12" },
      coords: [[-6.8895,107.6190],[-6.8880,107.6205],[-6.8865,107.6220]] },
    { id: "SR-029201", jenis: "WM", zona: "Zona B", surveyor: "Siti Aminah", tanggal: "03 Nov 2026",
      warnings: ["No. pelanggan tidak ditemukan di data existing"],
      attrs: { "Zona/DMA": "Zona B - Melati", "No. meter": "MT-29201", "Kondisi meter": "Normal", "Surveyor": "Siti Aminah", "Tanggal input": "03 Nov 2026, 10:40" },
      lat: -6.8970, lng: 107.6100 },
    { id: "TMN-110", jenis: "Temuan", zona: "Zona C", surveyor: "Agus Wijaya", tanggal: "02 Nov 2026",
      warnings: [],
      attrs: { "Jenis": "Kebocoran", "Keparahan": "Sedang", "Zona/DMA": "Zona C - Anggrek", "Surveyor": "Agus Wijaya", "Tanggal input": "02 Nov 2026, 14:05" },
      lat: -6.9045, lng: 107.6230 },
    { id: "VLV-00812", jenis: "Valve", zona: "Zona A", surveyor: "Budi Santoso", tanggal: "02 Nov 2026",
      warnings: [],
      attrs: { "Zona/DMA": "Zona A - Cempaka", "Jenis": "Gate", "Diameter": "110 mm", "Posisi": "Buka", "Surveyor": "Budi Santoso" },
      lat: -6.8912, lng: 107.6171 },
    { id: "PIP-004819", jenis: "Pipa", zona: "Zona D", surveyor: "Rina Kartika", tanggal: "01 Nov 2026",
      warnings: [],
      attrs: { "Zona/DMA": "Zona D - Dahlia", "Diameter": "150 mm", "Material": "PVC", "Kondisi": "Baik", "Surveyor": "Rina Kartika" },
      coords: [[-6.8870,107.6245],[-6.8855,107.6255]] },
  ],

  importHistory: [
    { tanggal: "28 Okt 2026", user: "Admin SIGAS", file: "pipa_zona_a.zip", jenis: "Pipa", jumlah: "1.240", status: "Berhasil" },
    { tanggal: "20 Okt 2026", user: "Admin SIGAS", file: "wm_zona_b.csv", jenis: "WM", jumlah: "3.802", status: "Berhasil" },
    { tanggal: "12 Okt 2026", user: "Validator A", file: "pipa_zona_c.kml", jenis: "Pipa", jumlah: "880", status: "Sebagian error" },
  ],

  exportReady: [
    { file: "export_pipa_20261103.zip", jenis: "Pipa", format: "SHP", ukuran: "4,2 MB", dibuat: "3 menit lalu" },
    { file: "export_wm_20261102.xlsx", jenis: "WM", format: "Excel", ukuran: "1,1 MB", dibuat: "1 jam lalu" },
  ],

  reportHistory: [
    { nama: "Laporan Ringkasan - Okt 2026", jenis: "Ringkasan", periode: "Okt 2026", dibuat: "01 Nov 2026" },
    { nama: "Laporan Inventaris - Q3 2026", jenis: "Inventaris", periode: "Jul-Sep 2026", dibuat: "05 Okt 2026" },
  ],

  formBuilderForms: [
    { nama: "Form Survey Pipa Distribusi", jenis: "Inventaris aset", geometri: "Garis", versi: 3, status: "Draft", update: "03 Nov 2026" },
    { nama: "Form Survey WM / Sambungan", jenis: "Inventaris aset", geometri: "Titik", versi: 5, status: "Terbit", update: "28 Okt 2026" },
    { nama: "Form Pengukuran Tekanan", jenis: "Pengukuran", geometri: "Titik", versi: 2, status: "Terbit", update: "20 Okt 2026" },
    { nama: "Form Temuan Kerusakan", jenis: "Temuan", geometri: "Titik", versi: 4, status: "Terbit", update: "15 Okt 2026" },
  ],

  formFields: [
    { label: "Informasi Umum", sub: "Judul bagian", type: "section" },
    { label: "Zona / DMA *", sub: "Dropdown — wajib diisi", type: "dropdown" },
    { label: "ID Aset Pipa *", sub: "Teks — wajib diisi", type: "text", active: true },
    { label: "Diameter (mm) *", sub: "Angka — min 15, maks 1000", type: "number" },
    { label: "Material", sub: "Dropdown — PVC, HDPE, GIP, DCIP, Lainnya", type: "dropdown" },
    { label: "Foto Kondisi Pipa", sub: "Foto — bisa lebih dari satu", type: "foto" },
  ],

  kpiHome: {
    panjangPipa: "1.245,8 km",
    jumlahWM: "48.230 SR",
    jumlahReservoir: "18 unit",
    boosterPump: "24 unit",
    temuanTerbuka: "37 temuan",
  },
};
