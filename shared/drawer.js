// SIGAS prototype — asset detail drawer (W-02), used on the map page.
const AssetDrawer = {
  currentId: null,
  currentKind: null, // 'pipa' | point type

  attrConfigPipa(p) {
    return [
      ["Zona/DMA", p.zona],
      ["Diameter", p.diameter + " mm"],
      ["Material", p.material],
      ["Fungsi", p.fungsi],
      ["Tahun pasang", p.tahun],
      ["Kedalaman", p.kedalaman + " m"],
      ["Kondisi", p.kondisi],
      ["Panjang", "142 m (otomatis)"],
      ["Surveyor", p.surveyor],
      ["Tanggal input", p.tglInput],
      ["Validator", p.validator],
      ["Tanggal validasi", p.tglValidasi],
    ];
  },

  attrConfigPoint(pt) {
    const common = [["Zona/DMA", pt.zona]];
    const byType = {
      wm: [["No. pelanggan/meter", pt.noMeter], ["Nama", pt.nama], ["Alamat", pt.alamat], ["Merek meter", pt.merek], ["Ukuran meter", pt.ukuran], ["Tahun pasang meter", pt.tahunPasang], ["Angka meter", pt.angkaMeter], ["Kondisi meter", pt.kondisiMeter], ["Status sambungan", pt.statusSambungan]],
      reservoir: [["Nama", pt.nama], ["Kapasitas", pt.kapasitas + " m³"], ["Elevasi", pt.elevasi + " m"], ["Jenis", pt.jenis], ["Kondisi", pt.kondisi]],
      booster: [["Nama", pt.nama], ["Kapasitas", pt.kapasitas + " L/detik"], ["Head", pt.head + " m"], ["Daya", pt.daya + " kW"], ["Jam operasi/hari", pt.jamOperasi], ["Kondisi", pt.kondisi]],
      valve: [["Jenis", pt.jenis], ["Diameter", pt.diameter + " mm"], ["Posisi", pt.posisi], ["Kondisi", pt.kondisi]],
      hydrant: [["Diameter", pt.diameter + " mm"], ["Kondisi", pt.kondisi]],
      meter_induk: [["Nama", pt.nama], ["Diameter", pt.diameter + " mm"], ["Jenis meter", pt.jenisMeter], ["Kondisi", pt.kondisi]],
    };
    return common.concat(byType[pt.type] || []);
  },

  kindLabel(kind) {
    return { pipa: "Pipa", wm: "Sambungan Pelanggan / WM", reservoir: "Reservoir", booster: "Booster Pump", valve: "Valve", hydrant: "Hydrant", meter_induk: "Meter Induk" }[kind] || "Aset";
  },

  open(id, kind) {
    this.currentId = id;
    this.currentKind = kind;
    let asset, attrs;
    if (kind === "pipa") {
      asset = SIGAS_DATA.pipes.find(p => p.id === id);
      attrs = this.attrConfigPipa(asset);
    } else {
      asset = SIGAS_DATA.points.find(p => p.id === id);
      attrs = this.attrConfigPoint(asset);
    }
    if (!asset) return;

    document.getElementById("drawerKind").textContent = this.kindLabel(kind);
    document.getElementById("drawerId").textContent = asset.id;
    document.getElementById("drawerBadges").innerHTML = badgeHtml(asset.status) + " " + badgeHtml(asset.akurasi);
    document.getElementById("drawerAttrs").innerHTML = attrs.map(([k, v]) => `
      <div class="attr-row"><span class="k">${k}</span><span class="v">${v ?? "—"}</span></div>
    `).join("") + (asset.catatan ? `<div style="margin-top:14px;"><div class="attr-row" style="border-bottom:none;"><span class="k">Catatan</span></div><div style="font-size:13px;color:var(--slate);">${asset.catatan}</div></div>` : "");

    document.getElementById("assetDrawer").classList.add("open");
    document.getElementById("drawerBackdrop").classList.add("open");
  },

  close() {
    document.getElementById("assetDrawer").classList.remove("open");
    document.getElementById("drawerBackdrop").classList.remove("open");
  },

  editCurrent() {
    if (!this.currentId) return;
    window.location.href = `edit-aset.html?id=${encodeURIComponent(this.currentId)}&kind=${this.currentKind}`;
  },

  deleteCurrent() {
    if (confirm(`Hapus aset ${this.currentId}? Tindakan ini tidak bisa dibatalkan.`)) {
      this.close();
      Shell.toast(`Aset ${this.currentId} dihapus (simulasi).`, "success");
    }
  },

  zoomToCurrent() {
    if (window.SigasMap && this.currentId) {
      window.SigasMap.zoomTo(this.currentId, this.currentKind);
    }
  },
};
