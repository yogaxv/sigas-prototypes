// SIGAS mobile prototype — shared app shell, state (localStorage) & helpers
const STORAGE_KEY = "sigas_mobile_entries_v1";
const ONLINE_KEY = "sigas_mobile_online_v1";

function seedEntries() {
  return [
    { id: "SV-1001", jenis: "wm", jenisLabel: "Sambungan Pelanggan / WM", geometri: "titik", area: "AREA-A1", status: "ditolak", waktu: "03 Nov 2026, 08:40", fields: { nama: "Herman S.", noMeter: "MT-29310", kondisiMeter: "Normal" }, foto: 1, alasanTolak: "Foto meter kurang jelas, mohon ambil ulang dari jarak dekat.", lokasi: { lat: -6.8958, lng: 107.6135 } },
    { id: "SV-1002", jenis: "valve", jenisLabel: "Valve", geometri: "titik", area: "AREA-A1", status: "menunggu", waktu: "03 Nov 2026, 10:12", fields: { jenis: "Gate", diameter: "110", posisi: "Buka", kondisi: "Baik" }, foto: 2, lokasi: { lat: -6.8922, lng: 107.6160 } },
    { id: "SV-1003", jenis: "pipa", jenisLabel: "Pipa", geometri: "garis", area: "AREA-A1", status: "menunggu", waktu: "03 Nov 2026, 11:05", fields: { diameter: "63", material: "PVC", fungsi: "Dinas", kondisi: "Sedang" }, panjang: 48, foto: 1, coords: [[-6.8912,107.6171],[-6.8900,107.6180]] },
    { id: "SV-1004", jenis: "kebocoran", jenisLabel: "Kebocoran", geometri: "titik", area: "AREA-A1", status: "terkirim", waktu: "02 Nov 2026, 15:20", fields: { keparahan: "Sedang", deskripsi: "Rembesan kecil di sambungan pipa dinas." }, foto: 2, lokasi: { lat: -6.8965, lng: 107.6155 } },
    { id: "SV-1005", jenis: "wm", jenisLabel: "Sambungan Pelanggan / WM", geometri: "titik", area: "AREA-A1", status: "disetujui", waktu: "01 Nov 2026, 09:30", fields: { nama: "Siti Rahma", noMeter: "MT-29288", kondisiMeter: "Normal" }, foto: 2, lokasi: { lat: -6.8938, lng: 107.6118 } },
    { id: "SV-1006", jenis: "pipa", jenisLabel: "Pipa", geometri: "garis", area: "AREA-A1", status: "disetujui", waktu: "31 Okt 2026, 14:00", fields: { diameter: "110", material: "HDPE", fungsi: "Distribusi", kondisi: "Baik" }, panjang: 86, foto: 1, coords: [[-6.9010,107.6080],[-6.8990,107.6100]] },
    { id: "SV-1007", jenis: "reservoir", jenisLabel: "Reservoir", geometri: "titik", area: "AREA-A1", status: "draft", waktu: "03 Nov 2026, 13:50", fields: { nama: "Reservoir Baru RT04" }, foto: 0, lokasi: { lat: -6.8975, lng: 107.6145 } },
  ];
}

const Store = {
  getEntries() {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { const seed = seedEntries(); localStorage.setItem(STORAGE_KEY, JSON.stringify(seed)); return seed; }
    try { return JSON.parse(raw); } catch (e) { return []; }
  },
  saveEntries(list) { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); },
  addEntry(entry) {
    const list = this.getEntries();
    entry.id = "SV-" + Date.now().toString().slice(-7);
    list.unshift(entry);
    this.saveEntries(list);
    return entry;
  },
  updateEntry(id, patch) {
    const list = this.getEntries();
    const idx = list.findIndex(e => e.id === id);
    if (idx >= 0) { list[idx] = { ...list[idx], ...patch }; this.saveEntries(list); }
    return list[idx];
  },
  getEntry(id) { return this.getEntries().find(e => e.id === id); },
  counts() {
    const list = this.getEntries();
    return {
      hariIni: list.filter(e => e.waktu.startsWith("03 Nov")).length,
      menungguTerkirim: list.filter(e => e.status === "menunggu").length,
      ditolak: list.filter(e => e.status === "ditolak").length,
      draft: list.filter(e => e.status === "draft").length,
    };
  },
  isOnline() { return localStorage.getItem(ONLINE_KEY) !== "0"; },
  setOnline(v) { localStorage.setItem(ONLINE_KEY, v ? "1" : "0"); },
  syncAll() {
    const list = this.getEntries().map(e => e.status === "menunggu" ? { ...e, status: "terkirim" } : e);
    this.saveEntries(list);
  },
};

function toast(message, type = "success") {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    (document.querySelector(".device") || document.body).appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function renderStatusBar(targetId = "statusBar") {
  const el = document.getElementById(targetId);
  if (!el) return;
  const online = Store.isOnline();
  const queue = Store.counts().menungguTerkirim;
  el.className = "status-bar " + (online ? "online" : "offline");
  el.innerHTML = online
    ? `<span>🟢 Online</span><span class="queue">${queue > 0 ? queue + " data menunggu terkirim" : "Semua data tersinkron"}</span>`
    : `<span>🔴 Offline</span><span class="queue">${queue} data menunggu terkirim</span>`;
  el.onclick = () => { if (!location.pathname.endsWith("sinkronisasi.html")) window.location.href = "sinkronisasi.html"; };
}

function renderBottomNav(active) {
  const el = document.getElementById("bottomNav");
  if (!el) return;
  const items = [
    { key: "tugas", label: "Tugas", icon: "🏠", href: "tugas.html" },
    { key: "peta", label: "Peta", icon: "🗺️", href: "peta.html" },
    { key: "riwayat", label: "Riwayat", icon: "🗂️", href: "riwayat.html" },
    { key: "profil", label: "Profil", icon: "👤", href: "profil.html" },
  ];
  el.innerHTML = items.map(it => `
    <a href="${it.href}" class="${it.key === active ? 'active' : ''}"><span class="ic">${it.icon}</span>${it.label}</a>
  `).join("");
}

function badgeForStatus(status) {
  const map = {
    draft: ["badge-gray", "Draft"], menunggu: ["badge-blue", "Menunggu terkirim"],
    terkirim: ["badge-blue", "Terkirim"], ditolak: ["badge-red", "Ditolak"], disetujui: ["badge-green", "Disetujui"],
  };
  const [cls, label] = map[status] || ["badge-gray", status];
  return `<span class="badge ${cls}">${label}</span>`;
}

function qs(name) { return new URLSearchParams(location.search).get(name); }
