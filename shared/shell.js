// SIGAS prototype — shared app shell (sidebar + header)
const SIGAS_NAV = [
  { group: "Peta & Data", items: [
    { key: "peta-gis", label: "Peta GIS", href: "peta-gis.html" },
    { key: "validasi", label: "Validasi Data Survey", href: "validasi.html" },
    { key: "import", label: "Import Data", href: "import.html" },
    { key: "export", label: "Export Data", href: "export.html" },
    { key: "zona-dma", label: "Zona/DMA", href: "zona-dma.html" },
  ]},
  { group: "Dashboard", items: [
    { key: "ringkasan", label: "Ringkasan", href: "dashboard-ringkasan.html" },
    { key: "progres-survey", label: "Progres Survey", href: "progres-survey.html" },
    { key: "inventaris", label: "Inventaris Jaringan", href: "inventaris.html" },
    { key: "laporan", label: "Laporan", href: "laporan.html" },
  ]},
  { group: "Survey", items: [
    { key: "manajemen-survey", label: "Manajemen Survey", href: "manajemen-survey.html" },
    { key: "form-builder", label: "Form Builder", href: "form-builder.html" },
  ]},
  { group: "Administrasi", items: [
    { key: "user-role", label: "User & Role", href: "user-role.html" },
  ]},
];

const Shell = {
  mount(opts) {
    const { active, breadcrumb, notifCount = 7 } = opts;
    const u = SIGAS_DATA.currentUser;

    const sidebarHtml = `
      <div class="sidebar-top">
        <div class="sidebar-logo">${SIGAS_DATA.appName}</div>
        <div class="sidebar-sub">${SIGAS_DATA.appTagline.replace("Jaringan ", "")}</div>
      </div>
      <nav class="sidebar-nav">
        ${SIGAS_NAV.map(g => `
          <div class="nav-group">
            <div class="nav-group-label">${g.group}</div>
            ${g.items.map(it => `<a class="nav-item${it.key === active ? ' active' : ''}" href="${it.href}">${it.label}</a>`).join("")}
          </div>
        `).join("")}
      </nav>
      <a class="sidebar-bottom" href="profil.html" style="cursor:pointer;">
        <div class="avatar-circle">${u.initial}</div>
        <div>
          <div class="name">${u.name}</div>
          <div class="role">${u.role}</div>
        </div>
      </a>
    `;

    const headerHtml = `
      <div class="breadcrumb">${breadcrumb}</div>
      <div class="header-right">
        <button class="icon-btn" id="notifBtn" title="Notifikasi">
          🔔${notifCount ? `<span class="notif-badge">${notifCount}</span>` : ""}
        </button>
        <div style="position:relative;">
          <div class="profile-chip" id="profileChip">
            <div class="avatar-circle">${u.initial}</div>
            <span>${u.name.split(" ")[0]}</span>
            <span class="chev">▾</span>
          </div>
          <div class="profile-menu" id="profileMenu">
            <a href="profil.html">Profil Saya</a>
            <a href="index.html">Keluar</a>
          </div>
        </div>
      </div>
    `;

    const sidebarEl = document.getElementById("sidebar-root");
    const headerEl = document.getElementById("header-root");
    if (sidebarEl) sidebarEl.innerHTML = sidebarHtml;
    if (headerEl) headerEl.innerHTML = headerHtml;

    const chip = document.getElementById("profileChip");
    const menu = document.getElementById("profileMenu");
    if (chip && menu) {
      chip.addEventListener("click", (e) => { e.stopPropagation(); menu.classList.toggle("open"); });
      document.addEventListener("click", () => menu.classList.remove("open"));
    }
    const notifBtn = document.getElementById("notifBtn");
    if (notifBtn) notifBtn.addEventListener("click", () => Shell.toast("Belum ada notifikasi baru di prototype ini.", "info"));
  },

  toast(message, type = "success") {
    let wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const el = document.createElement("div");
    el.className = `toast ${type === "success" ? "success" : type === "error" ? "error" : ""}`;
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  },
};
