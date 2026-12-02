// SIGAS prototype — small generic UI helpers

function badgeClassForStatus(status) {
  const map = {
    "Draft": "badge-gray",
    "Menunggu validasi": "badge-blue",
    "Disetujui": "badge-green",
    "Ditolak": "badge-red",
    "Aktif": "badge-green",
    "Nonaktif": "badge-gray",
    "Berjalan": "badge-blue",
    "Selesai": "badge-green",
    "Belum mulai": "badge-gray",
    "Terbit": "badge-green",
    "Terbuka": "badge-red",
    "Ditangani": "badge-blue",
    "Berhasil": "badge-green",
    "Sebagian error": "badge-amber",
    "Survey GPS": "badge-green",
    "As-built": "badge-blue",
    "Estimasi": "badge-gray",
  };
  return map[status] || "badge-gray";
}

function badgeHtml(status) {
  return `<span class="badge ${badgeClassForStatus(status)}">${status}</span>`;
}

// Generic tabs: any .tabs with [data-tabs] wrapper, buttons with data-tab, panels with data-tab-panel
function initTabs(root = document) {
  root.querySelectorAll("[data-tabs]").forEach(wrap => {
    const buttons = wrap.querySelectorAll(".tab-btn");
    const panelContainer = document.querySelector(wrap.dataset.tabs);
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        if (panelContainer) {
          panelContainer.querySelectorAll("[data-tab-panel]").forEach(p => {
            p.classList.toggle("active", p.dataset.tabPanel === btn.dataset.tab);
          });
        }
      });
    });
  });
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

document.addEventListener("DOMContentLoaded", () => initTabs());
