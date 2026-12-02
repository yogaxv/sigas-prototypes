// SIGAS mobile prototype — sample data for surveyor "Budi Santoso"
const MOBILE_USER = { name: "Budi Santoso", role: "Surveyor", zona: "Zona A - Cempaka", email: "budi.s@sigas.id", appVersion: "1.4.2 (build 118)" };

const SURVEY_TASKS = [
  { id: "AREA-A1", nama: "Zona A - Cempaka (RT 01-05)", periode: "01-30 Nov 2026", progres: 62, target: 500, masuk: 310 },
  { id: "AREA-A2", nama: "Zona A - Cempaka (RT 06-08)", periode: "05-28 Nov 2026", progres: 24, target: 220, masuk: 53 },
];

// Jenis data katalog: dikelompokkan sesuai Form Builder
const JENIS_DATA = [
  { group: "Inventaris aset", items: [
    { key: "pipa", label: "Pipa", geometri: "garis", icon: "➖" },
    { key: "wm", label: "Sambungan Pelanggan / WM", geometri: "titik", icon: "⭕" },
    { key: "reservoir", label: "Reservoir", geometri: "titik", icon: "🛢" },
    { key: "booster", label: "Booster Pump", geometri: "titik", icon: "⚙" },
    { key: "valve", label: "Valve", geometri: "titik", icon: "◆" },
    { key: "hydrant", label: "Hydrant", geometri: "titik", icon: "🚒" },
    { key: "meter_induk", label: "Meter Induk", geometri: "titik", icon: "◈" },
  ]},
  { group: "Pengukuran", items: [
    { key: "tekanan", label: "Tekanan", geometri: "titik", icon: "📈" },
    { key: "debit", label: "Debit", geometri: "titik", icon: "💧" },
  ]},
  { group: "Temuan", items: [
    { key: "kebocoran", label: "Kebocoran", geometri: "titik", icon: "💦" },
    { key: "kerusakan", label: "Kerusakan", geometri: "titik", icon: "⚠️" },
    { key: "sambungan_mencurigakan", label: "Sambungan Mencurigakan", geometri: "titik", icon: "❓" },
    { key: "meter_rusak", label: "Meter Rusak", geometri: "titik", icon: "🚫" },
  ]},
];

function findJenis(key) {
  for (const g of JENIS_DATA) { const f = g.items.find(i => i.key === key); if (f) return f; }
  return null;
}

// Field definitions per jenis (atribut umum ditambahkan otomatis oleh form.js)
const FORM_FIELDS = {
  pipa: [
    { key: "diameter", label: "Diameter (mm)", type: "number", required: true, hint: "Contoh: 110" },
    { key: "material", label: "Material", type: "select", required: true, options: ["PVC", "HDPE", "GIP", "DCIP", "Lainnya"] },
    { key: "fungsi", label: "Fungsi", type: "select", required: true, options: ["Transmisi", "Distribusi", "Dinas"] },
    { key: "tahun", label: "Tahun pasang", type: "number" },
    { key: "kedalaman", label: "Kedalaman (m)", type: "number" },
    { key: "kondisi", label: "Kondisi", type: "select", required: true, options: ["Baik", "Sedang", "Rusak"] },
  ],
  wm: [
    { key: "nama", label: "Nama pelanggan", type: "text", required: true },
    { key: "alamat", label: "Alamat", type: "text" },
    { key: "noMeter", label: "No. meter", type: "text", required: true },
    { key: "merek", label: "Merek meter", type: "text" },
    { key: "ukuran", label: "Ukuran meter", type: "select", options: ["1/2 inch", "3/4 inch", "1 inch"] },
    { key: "angkaMeter", label: "Angka meter saat survey", type: "number", required: true },
    { key: "kondisiMeter", label: "Kondisi meter", type: "select", required: true, options: ["Normal", "Macet", "Buram", "Rusak", "Tidak ada"] },
    { key: "statusSambungan", label: "Status sambungan", type: "select", options: ["Aktif", "Putus", "Tidak diketahui"] },
  ],
  reservoir: [
    { key: "nama", label: "Nama", type: "text", required: true },
    { key: "kapasitas", label: "Kapasitas (m³)", type: "number" },
    { key: "elevasi", label: "Elevasi (m)", type: "number" },
    { key: "jenis", label: "Jenis", type: "select", options: ["Ground", "Elevated"] },
    { key: "kondisi", label: "Kondisi", type: "select", required: true, options: ["Baik", "Sedang", "Rusak"] },
  ],
  booster: [
    { key: "nama", label: "Nama", type: "text", required: true },
    { key: "kapasitas", label: "Kapasitas (L/detik)", type: "number" },
    { key: "head", label: "Head (m)", type: "number" },
    { key: "daya", label: "Daya (kW)", type: "number" },
    { key: "kondisi", label: "Kondisi", type: "select", required: true, options: ["Baik", "Sedang", "Rusak"] },
  ],
  valve: [
    { key: "jenis", label: "Jenis", type: "select", required: true, options: ["Gate", "Butterfly", "Check", "PRV"] },
    { key: "diameter", label: "Diameter (mm)", type: "number", required: true },
    { key: "posisi", label: "Posisi", type: "select", options: ["Buka", "Tutup", "Sebagian"] },
    { key: "kondisi", label: "Kondisi", type: "select", required: true, options: ["Baik", "Sedang", "Rusak"] },
  ],
  hydrant: [
    { key: "diameter", label: "Diameter (mm)", type: "number", required: true },
    { key: "kondisi", label: "Kondisi", type: "select", required: true, options: ["Baik", "Sedang", "Rusak"] },
  ],
  meter_induk: [
    { key: "nama", label: "Nama", type: "text", required: true },
    { key: "diameter", label: "Diameter (mm)", type: "number" },
    { key: "jenisMeter", label: "Jenis meter", type: "select", options: ["Ultrasonic", "Mekanik", "Elektromagnetik"] },
    { key: "kondisi", label: "Kondisi", type: "select", required: true, options: ["Baik", "Sedang", "Rusak"] },
  ],
  tekanan: [
    { key: "tekanan", label: "Tekanan (bar)", type: "number", required: true },
    { key: "alatUkur", label: "Alat ukur", type: "text", placeholder: "Contoh: Pressure gauge A1" },
    { key: "asetTerdekat", label: "Aset terdekat", type: "text" },
  ],
  debit: [
    { key: "debit", label: "Debit (L/detik)", type: "number", required: true },
    { key: "kecepatan", label: "Kecepatan aliran (m/detik)", type: "number" },
    { key: "diameterTerukur", label: "Diameter pipa terukur (mm)", type: "number" },
    { key: "alatUkur", label: "Alat ukur", type: "text" },
  ],
  kebocoran: [
    { key: "keparahan", label: "Tingkat keparahan", type: "select", required: true, options: ["Ringan", "Sedang", "Berat"] },
    { key: "deskripsi", label: "Deskripsi", type: "textarea", required: true },
    { key: "asetTerkait", label: "Aset terkait", type: "text" },
  ],
  kerusakan: [
    { key: "keparahan", label: "Tingkat keparahan", type: "select", required: true, options: ["Ringan", "Sedang", "Berat"] },
    { key: "deskripsi", label: "Deskripsi", type: "textarea", required: true },
    { key: "asetTerkait", label: "Aset terkait", type: "text" },
  ],
  sambungan_mencurigakan: [
    { key: "keparahan", label: "Tingkat keparahan", type: "select", options: ["Ringan", "Sedang", "Berat"] },
    { key: "deskripsi", label: "Deskripsi", type: "textarea", required: true },
  ],
  meter_rusak: [
    { key: "deskripsi", label: "Deskripsi", type: "textarea", required: true },
    { key: "asetTerkait", label: "No. meter terkait", type: "text" },
  ],
};

// Existing network assets visible on the survey map (read-only reference layer)
const EXISTING_ASSETS = {
  pipes: [
    { id: "PIP-004821", coords: [[-6.8945,107.6128],[-6.8930,107.6150],[-6.8912,107.6171]] },
    { id: "PIP-004850", coords: [[-6.9010,107.6080],[-6.8980,107.6110],[-6.8945,107.6128]] },
  ],
  points: [
    { id: "RSV-01", type: "reservoir", lat: -6.8930, lng: 107.6150, nama: "Reservoir Cempaka" },
    { id: "VLV-00812", type: "valve", lat: -6.8912, lng: 107.6171 },
  ],
};

const MAP_CENTER = [-6.8945, 107.6140];
