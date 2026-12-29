/**
 * Cổng thông tin điện tử — Trung tâm GDNN – GDTX Dầu Tiếng (Bản Demo)
 * Bố cục clone chuẩn: https://edu.hochiminhcity.gov.vn/homehcm
 * Hỗ trợ 1-click đổi màu: Sở GD&ĐT (Đỏ - Xanh) <-> Xanh dương - Trắng (chuẩn PDF)
 */
(function () {
  "use strict";

  const D = window.PORTAL_DATA;
  const STORAGE_KEY = "gdnn_gdtx_dautieng_demo_v3";

  const ICONS = {
    chevronRight: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevronLeft: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="15 18 9 12 15 6"/></svg>`,
    shield: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    print: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    eye: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    lock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    db: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    arrowUpRight: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
    home: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>`,
    info: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="0.8" fill="currentColor"/></svg>`,
    news: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 5h13v14H6a2 2 0 0 1-2-2V5z"/><path d="M17 8h3v9a2 2 0 0 1-2 2"/><line x1="8" y1="9" x2="13" y2="9"/><line x1="8" y1="13" x2="13" y2="13"/></svg>`,
    book: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    cap: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M22 10l-10-5L2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/></svg>`,
    cpu: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><line x1="9" y1="2" x2="9" y2="6"/><line x1="15" y1="2" x2="15" y2="6"/><line x1="9" y1="18" x2="9" y2="22"/><line x1="15" y1="18" x2="15" y2="22"/></svg>`,
    doc: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    cal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    mail: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`
  };

  function defaultState() {
    return {
      articles: structuredClone(D.initialArticles),
      schedule: structuredClone(D.initialSchedule),
      feedback: structuredClone(D.initialFeedback),
      auditLogs: structuredClone(D.initialAuditLogs),
      activeRole: "lanh_dao",
      cmsTab: "workflow",
      theme: "blue", // Mặc định Xanh dương - Trắng chuẩn PDF; đổi 1-click sang Sở GD&ĐT (Đỏ - Xanh)
      stats: {
        online: 18,
        today: 146,
        yesterday: 182,
        week: 928,
        lastWeek: 864,
        month: 4185,
        lastMonth: 3912,
        total: 128450
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  let state = loadState();
  if (!sessionStorage.getItem("gdnn_visited_v2")) {
    state.stats.today += 1;
    state.stats.week += 1;
    state.stats.month += 1;
    state.stats.total += 1;
    sessionStorage.setItem("gdnn_visited_v2", "1");
    saveState();
  }

  // Ephemeral UI states
  let sliderIndex = 0;
  let sliderTimer = null;
  let newsPageCat = "all";
  let libraryDept = "all";
  let libraryType = "all";
  let disclosureYear = "all";
  let disclosureGroup = "all";
  let disclosureQuery = "";
  let docFilters = { code: "", type: "all", from: "", to: "", query: "" };
  let calView = "week";
  let calMonth = { year: 2026, month: 12 };
  let calOwner = "all";
  let auditRoleFilter = "all";
  let searchQuery = "";
  let admissionsTab = "gdtx";

  function applyTheme(t) {
    state.theme = t === "hcm" ? "hcm" : "blue";
    document.body.setAttribute("data-theme", state.theme);
    const lbl = document.getElementById("themeToggleLabel");
    if (lbl) lbl.textContent = state.theme === "blue" ? "Màu: Xanh – Trắng" : "Màu: Sở GD&ĐT";
    saveState();
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtDate(iso) {
    if (!iso) return "";
    const p = iso.split("-");
    return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : esc(iso);
  }

  function nowStamp() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function todayIso() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function catLabel(id) {
    return (D.categories.find((c) => c.id === id) || {}).label || "Tin tức";
  }

  function statusBadge(s) {
    if (s === "published") return `<span class="badge badge-green">Đã xuất bản</span>`;
    if (s === "pending_approval") return `<span class="badge badge-gold">Chờ Lãnh đạo duyệt</span>`;
    if (s === "pending_edit") return `<span class="badge badge-amber">Chờ biên tập</span>`;
    return `<span class="badge badge-blue">${esc(s)}</span>`;
  }

  function currentRole() {
    return D.roles.find((r) => r.id === state.activeRole) || D.roles[0];
  }

  function addAudit(action, target, note = "") {
    const r = currentRole();
    state.auditLogs.unshift({
      id: "log-" + Date.now(),
      time: nowStamp(),
      actor: r.userName.split(" (")[0],
      role: r.label,
      action,
      target,
      note
    });
    saveState();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 3400);
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  // ---------- MODAL ----------
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitleEl = document.getElementById("modalTitle");
  const modalBodyEl = document.getElementById("modalBody");
  const modalFooterEl = document.getElementById("modalFooter");

  function openModal(title, bodyHtml, footerHtml = "") {
    modalTitleEl.textContent = title;
    modalBodyEl.innerHTML = bodyHtml;
    modalFooterEl.innerHTML = footerHtml || `<button class="btn btn-secondary" data-close-modal>Đóng</button>`;
    modalBackdrop.hidden = false;
    modalFooterEl.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeModal));
  }
  function closeModal() { modalBackdrop.hidden = true; }
  function printCurrentModal() {
    document.body.classList.add("printing-modal");
    window.print();
    setTimeout(() => document.body.classList.remove("printing-modal"), 250);
  }
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modalBackdrop.hidden) closeModal(); });

  function openArticleModal(id) {
    const a = state.articles.find((x) => x.id === id);
    if (!a) return;
    if (a.status === "published") {
      a.views = (a.views || 0) + 1;
      saveState();
    }
    openModal(
      catLabel(a.category),
      `
      <div class="meta-row" style="margin-bottom:8px;">
        <span class="badge badge-blue">${esc(catLabel(a.category))}</span>
        ${statusBadge(a.status)}
        <span>Ngày đăng: <strong>${fmtDate(a.date)}</strong></span>
        <span>Nguồn: <strong>${esc(a.author)}</strong></span>
        <span>${ICONS.eye} ${a.views.toLocaleString("vi-VN")} lượt xem</span>
      </div>
      <h2 style="margin:0 0 10px;font-size:20px;line-height:1.35;color:var(--navy);">${esc(a.title)}</h2>
      ${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%;max-height:320px;object-fit:cover;border-radius:4px;margin-bottom:12px;" />` : ""}
      <p style="font-weight:700;color:var(--ink-2);background:#f1f5f9;border-left:4px solid var(--accent);padding:9px 12px;border-radius:3px;">${esc(a.summary)}</p>
      ${a.content.map((p) => `<p style="font-size:14.5px;line-height:1.68;color:var(--ink);">${esc(p)}</p>`).join("")}
      `,
      `<button class="btn btn-secondary" data-print-modal>${ICONS.print} In bài viết</button><button class="btn btn-primary" data-close-modal>Đóng</button>`
    );
    modalFooterEl.querySelector("[data-print-modal]")?.addEventListener("click", printCurrentModal);
  }

  function openPdfModal(doc) {
    const isDisc = !!doc.schoolYear;
    openModal(
      `Xem trước PDF — ${doc.code}`,
      `
      <div class="pdf-sheet">
        <div class="pdf-header-grid">
          <div>
            <div>SỞ GD&amp;ĐT TP. HỒ CHÍ MINH</div>
            <strong>TRUNG TÂM GDNN – GDTX DẦU TIẾNG</strong>
            <div style="margin-top:4px;">Số: <strong>${esc(doc.code)}</strong></div>
          </div>
          <div>
            <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong>
            <div>Độc lập – Tự do – Hạnh phúc</div>
            <div style="margin-top:4px;font-style:italic;">Dầu Tiếng, ngày ${esc((doc.date || "2026-12-20").slice(8, 10))} tháng ${esc((doc.date || "2026-12-20").slice(5, 7))} năm ${esc((doc.date || "2026-12-20").slice(0, 4))}</div>
          </div>
        </div>
        <h3 style="text-align:center;text-transform:uppercase;margin:16px 0 6px;font-size:16px;">${esc(isDisc ? doc.group : doc.type)}</h3>
        <p style="text-align:center;font-weight:bold;margin:0 0 16px;font-size:14.5px;">${esc(doc.title)}</p>
        <p><strong>Kính gửi:</strong> Toàn thể cán bộ, giáo viên, học viên, phụ huynh và các cơ quan, tổ chức liên quan.</p>
        <p>${esc(doc.summary || "Tài liệu minh họa chức năng xem trực tiếp và tải tệp PDF gốc trên Cổng thông tin điện tử Trung tâm GDNN – GDTX Dầu Tiếng.")}</p>
        <p>${isDisc
          ? `Văn bản thuộc nhóm <strong>${esc(doc.group)}</strong> năm học <strong>${esc(doc.schoolYear)}</strong>, lưu trữ công khai tối thiểu <strong>05 năm học</strong> theo Thông tư số 09/2024/TT-BGDĐT.`
          : `Đề nghị các tổ chuyên môn, bộ phận hành chính – tổng hợp và học viên căn cứ nội dung văn bản để phối hợp triển khai thực hiện.`
        }</p>
        <div style="display:flex;justify-content:flex-end;margin-top:26px;">
          <div style="text-align:center;min-width:210px;">
            <strong>PHÓ GIÁM ĐỐC PHỤ TRÁCH</strong><br/>
            <span style="font-size:12px;color:#555;">(Bản minh họa giao diện Demo)</span><br/><br/>
            <strong>Nguyễn Văn Giáp</strong>
          </div>
        </div>
      </div>
      `,
      `<button class="btn btn-secondary" data-print-modal>${ICONS.print} In tài liệu</button>
       <button class="btn btn-primary" id="btnMockPdfDl">${ICONS.download} Tải tệp mẫu (${esc(doc.size || "420 KB")})</button>
       <button class="btn btn-secondary" data-close-modal>Đóng</button>`
    );
    modalFooterEl.querySelector("[data-print-modal]")?.addEventListener("click", printCurrentModal);
    document.getElementById("btnMockPdfDl").addEventListener("click", () => {
      downloadFile(`${doc.code.replace(/[^a-zA-Z0-9_-]/g, "_")}_DEMO.txt`, `TRUNG TÂM GDNN-GDTX DẦU TIẾNG\nSố: ${doc.code}\nTiêu đề: ${doc.title}\n`, "text/plain;charset=utf-8");
      showToast(`Đã tải mẫu: ${doc.code}`);
    });
  }

  function openExternalLinkModal(id) {
    const lk = D.externalLinks.find((x) => x.id === id);
    if (!lk) return;
    openModal(
      "Liên kết an toàn tới hệ thống ngoài",
      `
      <div style="display:flex;gap:10px;background:#f1f7fd;border:1px solid #cce3f6;padding:12px;border-radius:4px;margin-bottom:10px;">
        <div style="color:var(--green);margin-top:2px;">${ICONS.lock}</div>
        <div>
          <strong style="display:block;color:var(--navy);">${esc(lk.title)}</strong>
          <div style="font-size:12.8px;color:var(--ink-2);">${esc(lk.desc)}</div>
          <div style="font-size:11.5px;color:var(--muted);margin-top:4px;">Đích: <code>${esc(lk.url)}</code></div>
        </div>
      </div>
      <p style="font-size:13px;margin:0;color:var(--ink-2);">Theo yêu cầu kỹ thuật của Trung tâm, website chỉ đặt đường dẫn an toàn (HTTPS) sang cổng Sở GD&amp;ĐT TP.HCM và các công cụ đang sử dụng.</p>
      `,
      `<button class="btn btn-secondary" data-close-modal>Hủy</button>
       <a class="btn btn-primary" href="${esc(lk.url)}" target="_blank" rel="noopener noreferrer">${ICONS.external} Mở tab mới</a>`
    );
  }

  function openGalleryModal(id) {
    const g = (D.gallery || []).find((x) => x.id === id);
    if (!g) return;
    openModal(
      g.cat,
      `<img src="${esc(g.image)}" alt="${esc(g.title)}" style="width:100%;max-height:460px;object-fit:cover;border-radius:4px;margin-bottom:10px;" />
       <div class="meta-row"><span class="badge badge-blue">${esc(g.cat)}</span><span>${esc(g.date)}</span></div>
       <h3 style="margin:6px 0 0;color:var(--navy);">${esc(g.title)}</h3>`,
      `<button class="btn btn-primary" data-close-modal>Đóng</button>`
    );
  }

  function openSitemapModal() {
    const items = [
      ["#/", "Trang chủ"], ["#/gioi-thieu", "Giới thiệu"], ["#/tin-tuc", "Tin tức & Sự kiện"],
      ["#/day-va-hoc", "Hoạt động dạy và học"], ["#/thu-vien", "Thư viện & Học liệu số"], ["#/tuyen-sinh", "Tuyển sinh & Hướng nghiệp"],
      ["#/chuyen-doi-so", "CĐS & Bình dân học vụ số"], ["#/cai-cach-hanh-chinh", "Cải cách hành chính"], ["#/cong-khai", "Công khai giáo dục (≥ 05 năm)"],
      ["#/van-ban", "Văn bản & Biểu mẫu PDF"], ["#/lich-cong-tac", "Lịch công tác Tuần & Tháng"], ["#/lien-he", "Liên hệ & Góp ý"],
      ["#/quan-tri", "Quản trị & Duyệt bài 4 cấp (Demo)"]
    ];
    openModal(
      "Sơ đồ chuyên mục Cổng thông tin",
      `<div class="cards-grid-3">${items.map(([h, t]) => `<a href="${h}" data-close-modal class="app-pill-btn" style="margin:0;border-radius:4px;"><span>${esc(t)}</span>${ICONS.chevronRight}</a>`).join("")}</div>`,
      `<button class="btn btn-primary" data-close-modal>Đóng</button>`
    );
    modalBodyEl.querySelectorAll("[data-close-modal]").forEach((a) => a.addEventListener("click", closeModal));
  }

  function openAddScheduleModal() {
    openModal(
      "Thêm sự kiện Lịch công tác (Demo)",
      `
      <div class="filter-bar" style="grid-template-columns:1fr 1fr;background:#fff;border:none;padding:0;margin:0;">
        <div class="field"><label>Ngày *</label><input id="schDate" type="date" value="2026-12-30" /></div>
        <div class="field"><label>Khung giờ *</label><input id="schTime" type="text" value="14:00 – 16:00" /></div>
        <div class="field" style="grid-column:span 2;"><label>Nội dung công tác *</label><input id="schTitle" type="text" placeholder="Nhập nội dung cuộc họp / hoạt động..." /></div>
        <div class="field"><label>Đơn vị</label><select id="schOwner"><option>Ban Giám đốc</option><option>Tổ HC-TH</option><option>Ban CĐS</option><option>Tổ KHTN &amp; KHXH</option></select></div>
        <div class="field"><label>Địa điểm</label><input id="schLocation" type="text" value="Phòng họp số 1" /></div>
        <div class="field" style="grid-column:span 2;"><label>Ghi chú</label><input id="schNote" type="text" placeholder="Thành phần tham dự..." /></div>
      </div>`,
      `<button class="btn btn-secondary" data-close-modal>Hủy</button><button class="btn btn-primary" id="saveSchBtn">${ICONS.plus} Lưu lịch</button>`
    );
    document.getElementById("saveSchBtn").addEventListener("click", () => {
      const date = document.getElementById("schDate").value;
      const time = document.getElementById("schTime").value.trim();
      const title = document.getElementById("schTitle").value.trim();
      if (!date || !time || !title) { showToast("Vui lòng nhập đủ Ngày, Giờ, Nội dung."); return; }
      state.schedule.push({
        id: "sch-" + Date.now(), date, time, title,
        owner: document.getElementById("schOwner").value,
        location: document.getElementById("schLocation").value.trim() || "Trung tâm",
        note: document.getElementById("schNote").value.trim()
      });
      state.schedule.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
      addAudit("Cập nhật lịch công tác", title, `${fmtDate(date)} (${time})`);
      closeModal();
      showToast("Đã thêm sự kiện mới vào lịch công tác.");
      render();
    });
  }

  // ---------- SHARED HCM WIDGETS ----------
  function renderOdometerWidget() {
    const s = state.stats;
    const digits = String(s.total).padStart(9, "0").split("");
    return `
      <div class="hcm-box">
        <div class="hcm-box-head"><h3 class="hcm-box-title">Thống kê truy cập</h3></div>
        <div class="hcm-box-body">
          <div class="odometer-panel">
            <div class="odo-live-row"><span class="odo-live-dot"></span>${s.online} người đang trực tuyến</div>
            <div class="odometer" style="margin-bottom:0;" aria-label="Tổng lượt truy cập ${s.total}">
              ${digits.map((d) => `<span class="odo-digit">${d}</span>`).join("")}
            </div>
          </div>
          <ul class="counter-rows">
            <li><span><i class="c-dot" style="background:#16a34a;"></i>Hôm nay</span><strong>${s.today.toLocaleString("vi-VN")}</strong></li>
            <li><span><i class="c-dot" style="background:#64748b;"></i>Hôm qua</span><strong>${s.yesterday.toLocaleString("vi-VN")}</strong></li>
            <li><span><i class="c-dot" style="background:#c81e24;"></i>Tuần này</span><strong>${s.week.toLocaleString("vi-VN")}</strong></li>
            <li><span><i class="c-dot" style="background:#94a3b8;"></i>Tuần trước</span><strong>${s.lastWeek.toLocaleString("vi-VN")}</strong></li>
            <li><span><i class="c-dot" style="background:#f59e0b;"></i>Tháng này</span><strong>${s.month.toLocaleString("vi-VN")}</strong></li>
            <li><span><i class="c-dot" style="background:#006bb6;"></i>Tháng trước</span><strong>${s.lastMonth.toLocaleString("vi-VN")}</strong></li>
          </ul>
        </div>
      </div>
    `;
  }

  function renderQrWidget() {
    return `
      <div class="hcm-box">
        <div class="hcm-box-head"><h3 class="hcm-box-title">Mã QRCode truy cập web</h3></div>
        <div class="hcm-box-body qr-box">
          <img src="assets/qr-demo.png" alt="Mã QR mở Cổng thông tin trên điện thoại" />
          <div>Quét bằng camera điện thoại để mở bản Demo trực tiếp</div>
        </div>
      </div>
    `;
  }

  function renderSoftwareAppsWidget() {
    return `
      <div class="hcm-box">
        <div class="hcm-box-head"><h3 class="hcm-box-title">Phần mềm tác nghiệp</h3></div>
        <div class="hcm-box-body">
          ${D.externalLinks.map((lk) => `
            <button type="button" class="app-pill-btn" data-ext-link="${esc(lk.id)}">
              <span>${esc(lk.title)}</span>
              ${ICONS.db}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderRightSidebarCompact() {
    const pendingArt = state.articles.filter((a) => a.status !== "published").length;
    const pendingFb = state.feedback.filter((f) => f.status === "pending").length;
    return `
      <aside class="col-right">
        <div class="hcm-box">
          <div class="hcm-box-head"><h3 class="hcm-box-title">Lịch công tác tuần</h3><a href="#/lich-cong-tac" class="see-more-pill">In A4 ›</a></div>
          <div class="hcm-box-body">
            ${state.schedule.slice(0, 4).map((ev) => `
              <div class="v-list-item">
                <h4>${esc(ev.title)}</h4>
                <div class="v-list-meta"><span>${fmtDate(ev.date)}</span><span>· ${esc(ev.time)}</span></div>
              </div>
            `).join("")}
          </div>
        </div>
        ${renderSoftwareAppsWidget()}
        <div class="hcm-box">
          <div class="hcm-box-head"><h3 class="hcm-box-title">Quản trị &amp; Duyệt 4 cấp</h3></div>
          <div class="hcm-box-body">
            <div style="display:flex;gap:8px;margin-bottom:8px;">
              <div style="flex:1;background:var(--amber-soft);padding:6px;border-radius:4px;text-align:center;"><strong style="display:block;font-size:17px;color:var(--amber);">${pendingArt}</strong><span style="font-size:10.5px;">Bài chờ duyệt</span></div>
              <div style="flex:1;background:#e8f1fc;padding:6px;border-radius:4px;text-align:center;"><strong style="display:block;font-size:17px;color:#0b4690;">${pendingFb}</strong><span style="font-size:10.5px;">Góp ý chờ</span></div>
            </div>
            <a href="#/quan-tri" class="btn btn-primary btn-sm" style="width:100%;">${ICONS.shield} Mở CMS Demo</a>
          </div>
        </div>
        ${renderOdometerWidget()}
        ${renderQrWidget()}
      </aside>
    `;
  }

  function renderTicker() {
    const pubs = state.articles.filter((a) => a.status === "published").slice(0, 4);
    document.getElementById("tickerItems").innerHTML = pubs
      .map((a, idx) => `<a class="ticker-link" data-open-article="${esc(a.id)}">${idx === 0 ? `<span class="badge-new" style="margin-right:2px;">MỚI</span>` : `<span style="width:5px;height:5px;border-radius:50%;background:var(--accent);display:inline-block;"></span>`}${esc(a.title)}</a>`)
      .join("");
  }

  // ---------- DEPARTMENT CARD HELPER (50/50 EXACT homehcm) ----------
  function renderDeptBox(title, moreHref, leadImg, leadTitle, leadMeta, leadDesc, leadClickAttr, items) {
    return `
      <section class="hcm-box">
        <div class="hcm-box-head">
          <h3 class="hcm-box-title">${esc(title)}</h3>
          <a href="${moreHref}" class="see-more-pill">Xem thêm ›</a>
        </div>
        <div class="hcm-box-body">
          <div class="dept-split">
            <div class="dept-lead" ${leadClickAttr}>
              <div class="dept-lead-img">
                <img src="${esc(leadImg)}" alt="${esc(leadTitle)}" />
                <span class="dept-lead-pill">Nổi bật</span>
              </div>
              <h4>${esc(leadTitle)}</h4>
              <div class="v-list-meta">${leadMeta}</div>
              ${leadDesc ? `<p>${esc(leadDesc)}</p>` : ""}
            </div>
            <div>
              ${items.map((it) => `
                <div class="v-list-item" ${it.attr}>
                  <h4>${it.isNew ? `<span class="badge-new">NEW</span>` : ""}${esc(it.title)}</h4>
                  <div class="v-list-meta">${it.meta}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ---------- PAGE: HOME (EXACT edu.hochiminhcity.gov.vn/homehcm 3-COL CLONE) ----------
  function renderHome() {
    const pub = state.articles.filter((a) => a.status === "published");
    const slides = pub.filter((a) => a.featured).slice(0, 3);
    if (sliderIndex >= slides.length) sliderIndex = 0;

    const topRead = [...pub].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 6);
    const notices = pub.filter((a) => a.isNotice || a.category === "thong-bao").slice(0, 4);
    const docsTop = D.documents.slice(0, 4);
    const disclosuresTop = D.disclosures.slice(0, 4);
    const pendingArt = state.articles.filter((a) => a.status !== "published").length;
    const pendingFb = state.feedback.filter((f) => f.status === "pending").length;

    return `
      <!-- QUICK-ACTION COMMAND STRIP (UNIFORM BLUE) -->
      <section class="quick-cmd-strip" aria-label="Truy cập nhanh">
        <a href="#/cong-khai" class="q-cmd"><span class="q-ico">${ICONS.shield}</span><div><strong>Công khai 5 năm</strong><span>Thông tư 09/2024</span></div></a>
        <a href="#/van-ban" class="q-cmd"><span class="q-ico">${ICONS.doc}</span><div><strong>Văn bản &amp; PDF</strong><span>Lọc &amp; tải trực tiếp</span></div></a>
        <a href="#/lich-cong-tac" class="q-cmd"><span class="q-ico">${ICONS.cal}</span><div><strong>Lịch công tác</strong><span>Tuần, tháng &amp; In A4</span></div></a>
        <a href="#/thu-vien" class="q-cmd"><span class="q-ico">${ICONS.book}</span><div><strong>Thư viện số</strong><span>Học liệu KHXH – KHTN</span></div></a>
        <a href="#/tuyen-sinh" class="q-cmd"><span class="q-ico">${ICONS.cap}</span><div><strong>Tuyển sinh &amp; Nghề</strong><span>GDTX THPT · Doanh nghiệp</span></div></a>
        <a href="#/chuyen-doi-so" class="q-cmd"><span class="q-ico">${ICONS.cpu}</span><div><strong>Học vụ số</strong><span>Kỹ năng số cộng đồng</span></div></a>
      </section>

      <!-- EXACT 3-COLUMN GRID: LEFT | CENTER | RIGHT -->
      <div class="hcm-3col">
        <!-- LEFT COLUMN -->
        <aside class="col-left">
          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Danh mục</h3></div>
            <ul class="cat-menu">
              <li><a href="#/" class="active-cat"><span class="cat-left-group"><span class="cat-ico">${ICONS.home}</span>Trang chủ</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/gioi-thieu"><span class="cat-left-group"><span class="cat-ico">${ICONS.info}</span>Giới thiệu Trung tâm</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/tin-tuc"><span class="cat-left-group"><span class="cat-ico">${ICONS.news}</span>Tin tức &amp; Sự kiện</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/day-va-hoc"><span class="cat-left-group"><span class="cat-ico">${ICONS.book}</span>Hoạt động dạy &amp; học</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/thu-vien"><span class="cat-left-group"><span class="cat-ico">${ICONS.db}</span>Thư viện &amp; Học liệu số</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/tuyen-sinh"><span class="cat-left-group"><span class="cat-ico">${ICONS.cap}</span>Tuyển sinh &amp; Hướng nghiệp</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/chuyen-doi-so"><span class="cat-left-group"><span class="cat-ico">${ICONS.cpu}</span>CĐS &amp; Bình dân học vụ số</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/cai-cach-hanh-chinh"><span class="cat-left-group"><span class="cat-ico">${ICONS.doc}</span>Cải cách hành chính</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/cong-khai"><span class="cat-left-group"><span class="cat-ico">${ICONS.shield}</span>Công khai giáo dục (≥ 5 năm)</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/van-ban"><span class="cat-left-group"><span class="cat-ico">${ICONS.doc}</span>Văn bản &amp; Biểu mẫu PDF</span><span class="cat-caret">›</span></a></li>
              <li><a href="#/lien-he"><span class="cat-left-group"><span class="cat-ico">${ICONS.mail}</span>Liên hệ &amp; Góp ý</span><span class="cat-caret">›</span></a></li>
            </ul>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Chọn bộ màu giao diện</h3></div>
            <div class="hcm-box-body">
              <select id="leftThemeSelect" style="width:100%;padding:6px 8px;border:1px solid var(--line-strong);border-radius:3px;font-size:12.5px;">
                <option value="hcm" ${state.theme === "hcm" ? "selected" : ""}>Chuẩn Sở GD&amp;ĐT (Đỏ – Xanh)</option>
                <option value="blue" ${state.theme === "blue" ? "selected" : ""}>Xanh dương – Trắng (Chuẩn yêu cầu)</option>
              </select>
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Công khai giáo dục</h3><a href="#/cong-khai" class="see-more-pill">5 năm ›</a></div>
            <div class="hcm-box-body">
              ${disclosuresTop.map((d) => `
                <div class="v-list-item" data-pdf-disclosure="${esc(d.id)}">
                  <h4>${esc(d.title)}</h4>
                  <div class="v-list-meta"><span class="badge badge-navy">${esc(d.schoolYear)}</span><span>${fmtDate(d.date)}</span></div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Bình dân học vụ số</h3></div>
            <div class="hcm-box-body">
              ${D.libraryItems.filter((i) => i.dept === "Ban CĐS").concat(D.libraryItems.slice(0, 2)).map((it) => `
                <div class="v-list-item" data-mock-dl="${esc(it.title)}">
                  <h4>${esc(it.title)}</h4>
                  <div class="v-list-meta"><span>${esc(it.format)}</span><span>· ${fmtDate(it.date)}</span></div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Hình ảnh – Video</h3></div>
            <div class="hcm-box-body">
              <div class="video-thumb" data-open-gallery="gal-2">
                <img src="assets/news-vocational.jpg" alt="Giờ thực hành nghề" />
                <div class="video-play">${ICONS.play}</div>
                <div class="video-cap">Giờ thực hành nghề Điện – Kỹ thuật số gắn với doanh nghiệp</div>
              </div>
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Đọc nhiều nhất</h3></div>
            <div class="hcm-box-body">
              ${topRead.map((a, idx) => `
                <div class="rank-item" data-open-article="${esc(a.id)}">
                  <span class="rank-badge rank-${idx + 1}">${idx + 1}</span>
                  <div>
                    <div class="rank-title">${esc(a.title)}</div>
                    <div class="v-list-meta">${a.views.toLocaleString("vi-VN")} lượt xem</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Liên kết website</h3></div>
            <div class="hcm-box-body">
              <select id="extLinkSelect" style="width:100%;padding:6px 8px;border:1px solid var(--line-strong);border-radius:3px;font-size:12.5px;">
                <option value="">-- Lựa chọn website --</option>
                ${D.externalLinks.map((lk) => `<option value="${esc(lk.id)}">${esc(lk.title)}</option>`).join("")}
              </select>
            </div>
          </div>
        </aside>

        <!-- CENTER COLUMN -->
        <div class="col-center">
          <!-- HERO SLIDER + 3 THUMBNAIL STRIP DIRECTLY BENEATH -->
          <section class="center-hero">
            <div class="hero-stage" id="heroSlider">
              ${slides.map((s, idx) => `
                <div class="slide ${idx === sliderIndex ? "active" : ""}">
                  <img src="${esc(s.image)}" alt="${esc(s.title)}" />
                  <div class="slide-caption" data-open-article="${esc(s.id)}">
                    <span class="badge badge-gold">${esc(catLabel(s.category))}</span>
                    <h2>${esc(s.title)}</h2>
                  </div>
                </div>
              `).join("")}
              <button type="button" class="slider-arrow slider-prev" id="slidePrev" aria-label="Ảnh trước">${ICONS.chevronLeft}</button>
              <button type="button" class="slider-arrow slider-next" id="slideNext" aria-label="Ảnh tiếp">${ICONS.chevronRight}</button>
            </div>
            <div class="hero-thumbs-3">
              ${slides.map((s, idx) => `
                <div class="hero-thumb ${idx === sliderIndex ? "active" : ""}" data-slide-to="${idx}">
                  <div class="hero-thumb-img"><img src="${esc(s.image)}" alt="${esc(s.title)}" /></div>
                  <div class="hero-thumb-title">${esc(s.title)}</div>
                </div>
              `).join("")}
            </div>
          </section>

          <!-- GRAPHIC CAMPAIGN BANNER -->
          <section class="graphic-strip">
            <div>
              <span class="badge badge-gold" style="margin-bottom:6px;">TRỌNG TÂM 2026–2027</span>
              <h3>Chuyển đổi số &amp; Bình dân học vụ số</h3>
              <p>Phổ cập kỹ năng số cộng đồng · Không quảng cáo · Tối ưu tốc độ 4G</p>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="banner-strip-kpi">
                <div class="banner-kpi-chip"><strong>100%</strong><span>Không QC</span></div>
                <div class="banner-kpi-chip"><strong>4 Cấp</strong><span>Duyệt bài</span></div>
              </div>
              <a href="#/chuyen-doi-so" class="btn-arrow-pill">Khám phá <span class="btn-arrow-circle">${ICONS.arrowUpRight}</span></a>
            </div>
          </section>

          <!-- 2-COL SPLIT: THÔNG BÁO | VĂN BẢN MỚI -->
          <div class="center-split-2">
            <section class="hcm-box">
              <div class="hcm-box-head">
                <h3 class="hcm-box-title">Thông báo</h3>
                <a href="#/tin-tuc" class="see-more-pill">Xem thêm ›</a>
              </div>
              <div class="hcm-box-body">
                ${notices.map((a) => `
                  <div class="v-list-item" data-open-article="${esc(a.id)}">
                    <h4>${a.isNew ? `<span class="badge-new">NEW</span>` : ""}${esc(a.title)}</h4>
                    <div class="v-list-meta"><span>${fmtDate(a.date)}</span><span>· ${esc(catLabel(a.category))}</span></div>
                  </div>
                `).join("")}
              </div>
            </section>

            <section class="hcm-box">
              <div class="hcm-box-head">
                <h3 class="hcm-box-title">Văn bản &amp; Biểu mẫu</h3>
                <a href="#/van-ban" class="see-more-pill">Xem thêm ›</a>
              </div>
              <div class="hcm-box-body">
                ${docsTop.map((d, idx) => `
                  <div class="v-list-item" data-pdf-doc="${esc(d.id)}">
                    <h4>${idx < 2 ? `<span class="badge-new">PDF</span>` : ""}${esc(d.code)} — ${esc(d.title)}</h4>
                    <div class="v-list-meta"><span>${fmtDate(d.date)}</span><span>· ${esc(d.type)}</span></div>
                  </div>
                `).join("")}
              </div>
            </section>
          </div>

          <!-- GRAPHIC SERVICE BANNER #2 -->
          <section class="graphic-strip graphic-strip-soft">
            <div>
              <span class="badge badge-blue" style="margin-bottom:6px;">Thông tư 09/2024/TT-BGDĐT</span>
              <h3>Công khai giáo dục lưu trữ tối thiểu 05 năm</h3>
              <p>Tra cứu báo cáo thường niên &amp; dữ liệu công khai từng năm học (2022–2023 → 2026–2027)</p>
            </div>
            <a href="#/cong-khai" class="btn-arrow-pill">Tra cứu ngay <span class="btn-arrow-circle">${ICONS.arrowUpRight}</span></a>
          </section>

          <!-- STACKED 50/50 DEPARTMENT BOXES (EXACT hcm.edu.vn DNA) -->
          ${renderDeptBox(
            "Tuyển sinh & Hướng nghiệp", "#/tuyen-sinh",
            "assets/news-career.jpg",
            "Ngày hội Tư vấn Hướng nghiệp và Kết nối Doanh nghiệp năm học 2026–2027",
            "<span>15/12/2026</span> · <span>685 lượt xem</span>",
            "Hơn 300 học viên tham gia tìm hiểu lộ trình học văn hóa GDTX cấp THPT kết hợp đào tạo nghề.",
            `data-open-article="art-4"`,
            [
              { title: "Kế hoạch tuyển sinh GDTX cấp THPT và đào tạo nghề năm học 2026–2027", meta: "26/12/2026 · Tuyển sinh", attr: `data-open-article="art-1"`, isNew: true },
              { title: "Đơn đăng ký xét tuyển hệ GDTX kết hợp học nghề (Mẫu BM-01/HC)", meta: "15/11/2026 · Biểu mẫu PDF", attr: `data-pdf-doc="doc-5"` },
              { title: "Phối hợp tổ chức tư vấn hướng nghiệp và kết nối doanh nghiệp tuyển dụng", meta: "28/11/2026 · Công văn", attr: `data-pdf-doc="doc-4"` }
            ]
          )}

          ${renderDeptBox(
            "Hoạt động dạy và học (Tổ KHXH – KHTN)", "#/day-va-hoc",
            "assets/news-classroom.jpg",
            "Tổ KHXH sinh hoạt chuyên môn đổi mới phương pháp ôn tập và kiểm tra đánh giá",
            "<span>08/12/2026</span> · <span>534 lượt xem</span>",
            "Thống nhất bộ câu hỏi định hướng phát triển năng lực và ngân hàng học liệu số dùng chung.",
            `data-open-article="art-6"`,
            [
              { title: "Giờ thực hành nghề Điện – Kỹ thuật số gắn với tiêu chuẩn an toàn doanh nghiệp", meta: "19/12/2026 · Tổ KHTN", attr: `data-open-article="art-3"` },
              { title: "Kế hoạch kiểm tra cuối học kỳ I năm học 2026–2027 và lịch trực", meta: "24/12/2026 · Thông báo", attr: `data-pdf-doc="doc-1"`, isNew: true },
              { title: "Hoạt động CLB Truyền thông và gắn kết học viên toàn Trung tâm", meta: "28/12/2026 · Đời sống HV", attr: `data-open-gallery="gal-8"` }
            ]
          )}

          ${renderDeptBox(
            "Thư viện & Học liệu số", "#/thu-vien",
            "assets/lib-library.jpg",
            "Đề cương ôn tập học kỳ I môn Ngữ văn GDTX cấp THPT (Tổ KHXH)",
            "<span>16/12/2026</span> · <span>PDF · 342 lượt tải</span>",
            "Kho bài giảng điện tử, đề cương, video và học liệu nghề gọn nhẹ dễ tải trên điện thoại.",
            `data-mock-dl="Đề cương Ngữ văn HK I"`,
            D.libraryItems.slice(0, 3).map((it) => ({
              title: it.title,
              meta: `${it.dept} · ${it.format} · ${it.downloads} lượt tải`,
              attr: `data-mock-dl="${esc(it.title)}"`
            }))
          )}

          ${renderDeptBox(
            "Cải cách hành chính & Phục vụ người học", "#/cai-cach-hanh-chinh",
            "assets/news-cchc.jpg",
            "Công khai quy trình tiếp nhận, giải quyết thủ tục hành chính và lịch tiếp công dân",
            "<span>04/12/2026</span> · <span>492 lượt xem</span>",
            "Chuẩn hóa biểu mẫu PDF/DOCX gọn nhẹ, rõ thời gian xử lý và đầu mối phụ trách.",
            `data-open-article="art-7"`,
            [
              { title: "Phiếu đề nghị xác nhận đang theo học / cấp bản sao giấy chứng nhận (BM-04/ĐT)", meta: "22/10/2026 · Biểu mẫu", attr: `data-pdf-doc="doc-6"` },
              { title: "Quy chế hoạt động và phân quyền quản trị Cổng thông tin điện tử (62/QĐ)", meta: "10/12/2026 · Quyết định", attr: `data-pdf-doc="doc-3"` },
              { title: "Gửi câu hỏi, góp ý trực tuyến (có kiểm duyệt trước khi công khai)", meta: "Liên hệ & Góp ý", attr: `onclick="location.hash='#/lien-he'"` }
            ]
          )}
        </div>

        <!-- RIGHT COLUMN -->
        <aside class="col-right">
          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Tiêu điểm</h3></div>
            <div class="hcm-box-body">
              <div class="v-list-item" data-open-article="art-1">
                <h4><span class="badge-new">NEW</span>${esc(pub[0]?.title || "")}</h4>
                <div class="v-list-meta">${fmtDate(pub[0]?.date)}</div>
              </div>
              <div class="v-list-item" data-open-article="art-5">
                <h4>${esc(pub.find((x) => x.id === "art-5")?.title || "")}</h4>
                <div class="v-list-meta">12/12/2026</div>
              </div>
              <div class="spotlight-thumb-item" data-open-article="art-2">
                <img src="assets/news-digital.jpg" alt="Bình dân học vụ số" />
                <h4>Tập huấn Bình dân học vụ số &amp; an toàn mạng</h4>
              </div>
              <div class="spotlight-thumb-item" data-open-article="art-3">
                <img src="assets/news-vocational.jpg" alt="Thực hành nghề" />
                <h4>Thực hành nghề Điện gắn doanh nghiệp</h4>
              </div>
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Lịch công tác tuần</h3><a href="#/lich-cong-tac" class="see-more-pill">In A4 ›</a></div>
            <div class="hcm-box-body">
              ${state.schedule.slice(0, 4).map((ev) => `
                <div class="v-list-item">
                  <h4>${esc(ev.title)}</h4>
                  <div class="v-list-meta"><span>${fmtDate(ev.date)}</span><span>· ${esc(ev.time)}</span></div>
                </div>
              `).join("")}
            </div>
          </div>

          ${renderSoftwareAppsWidget()}

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Duyệt bài 4 cấp (Demo)</h3></div>
            <div class="hcm-box-body">
              <div style="display:flex;gap:8px;margin-bottom:8px;">
                <div style="flex:1;background:var(--amber-soft);padding:6px;border-radius:4px;text-align:center;"><strong style="display:block;font-size:17px;color:var(--amber);">${pendingArt}</strong><span style="font-size:10.5px;">Bài chờ duyệt</span></div>
                <div style="flex:1;background:#e8f1fc;padding:6px;border-radius:4px;text-align:center;"><strong style="display:block;font-size:17px;color:#0b4690;">${pendingFb}</strong><span style="font-size:10.5px;">Góp ý chờ</span></div>
              </div>
              <a href="#/quan-tri" class="btn btn-primary btn-sm" style="width:100%;">${ICONS.shield} Mở không gian CMS Demo</a>
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Hỏi đáp &amp; Góp ý</h3><a href="#/lien-he" class="see-more-pill">Gửi ›</a></div>
            <div class="hcm-box-body">
              ${state.feedback.filter((f) => f.status === "approved").slice(0, 3).map((f) => `
                <div class="v-list-item" onclick="location.hash='#/lien-he'">
                  <h4>${esc(f.question)}</h4>
                  <div class="v-list-meta"><span>${esc(f.sender)}</span><span>· ${fmtDate(f.date)}</span></div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="hcm-box">
            <div class="hcm-box-head"><h3 class="hcm-box-title">Văn bản chỉ đạo – Quy chế</h3><a href="#/van-ban" class="see-more-pill">Tất cả ›</a></div>
            <div class="hcm-box-body">
              ${D.documents.slice(2, 6).map((d) => `
                <div class="v-list-item" data-pdf-doc="${esc(d.id)}">
                  <h4>${esc(d.code)} — ${esc(d.title)}</h4>
                  <div class="v-list-meta">${fmtDate(d.date)} · ${esc(d.type)}</div>
                </div>
              `).join("")}
            </div>
          </div>

          ${renderOdometerWidget()}
          ${renderQrWidget()}
        </aside>
      </div>

      <!-- FULL-WIDTH BENTO EDITORIAL GALLERY -->
      <section class="full-gallery-band">
        <div class="hcm-box-head">
          <h3 class="hcm-box-title">Hoạt động qua hình ảnh</h3>
          <a href="#/tin-tuc" class="see-more-pill">Xem tất cả ›</a>
        </div>
        <div class="gallery-bento">
          ${(D.gallery || []).slice(0, 5).map((g, idx) => `
            <div class="gallery-item ${idx === 0 ? "bento-hero" : ""}" data-open-gallery="${esc(g.id)}" role="button" tabindex="0">
              <img src="${esc(g.image)}" alt="${esc(g.title)}" />
              <span class="gallery-pill-top">${esc(g.cat)}</span>
              <div class="gallery-overlay">
                <strong>${esc(g.title)}</strong>
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- FULL-WIDTH 4-STEP GOVERNANCE STRIP -->
      <section class="full-gallery-band">
        <div class="hcm-box-head">
          <h3 class="hcm-box-title">Quy trình duyệt bài 4 cấp &amp; Nhật ký Audit Log</h3>
          <a href="#/quan-tri" class="see-more-pill">Bấm thử CMS Demo ›</a>
        </div>
        <div class="ops-strip">
          <div class="ops-card"><strong><span class="ops-card-num">1</span>Tổ KHXH &amp; KHTN</strong><p>Gửi bài viết chuyên môn, học liệu số ở trạng thái chờ biên tập.</p></div>
          <div class="ops-card"><strong><span class="ops-card-num">2</span>Tổ HC-TH &amp; CLB TT</strong><p>Biên tập tin bài, văn bản, công khai và trình Lãnh đạo.</p></div>
          <div class="ops-card"><strong><span class="ops-card-num">3</span>Lãnh đạo Trung tâm</strong><p>Ông Nguyễn Văn Giáp phê duyệt hoặc xuất bản công khai.</p></div>
          <div class="ops-card"><strong><span class="ops-card-num">4</span>Ban Chuyển đổi số</strong><p>Ông Lưu Văn Dân quản trị kỹ thuật, bảo mật, backup &amp; xuất dữ liệu.</p></div>
        </div>
      </section>

      <!-- EXECUTIVE PRE-FOOTER CTA BAND -->
      <section class="pre-footer-cta" aria-label="Hỗ trợ và kết nối">
        <div>
          <h3>Đồng hành cùng học viên, phụ huynh &amp; người dân xã Dầu Tiếng</h3>
          <p>Cần tư vấn tuyển sinh GDTX – học nghề, tra cứu hồ sơ công khai 05 năm hoặc trải nghiệm quy trình duyệt bài 4 bước?</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="#/lien-he" class="btn-arrow-pill">Gửi câu hỏi / góp ý <span class="btn-arrow-circle">${ICONS.arrowUpRight}</span></a>
          <a href="#/quan-tri" class="btn btn-light">Mở Quản trị 4 cấp</a>
        </div>
      </section>
    `;
  }

  // ---------- INNER PAGES ----------
  function pageShell(crumb, title, desc, rightHtml = "") {
    return `
      <nav class="breadcrumb"><a href="#/">Trang chủ</a> <span>/</span> <span>${esc(crumb)}</span></nav>
      <div class="page-hero">
        <div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>
        ${rightHtml}
      </div>
    `;
  }

  function renderAbout() {
    return `
      ${pageShell("Giới thiệu", "Giới thiệu Trung tâm GDNN – GDTX Dầu Tiếng", "Đơn vị sự nghiệp công lập trực thuộc Sở Giáo dục và Đào tạo Thành phố Hồ Chí Minh.")}
      <div class="inner-2col">
        <div class="inner-main">
          <section class="section-card">
            <div class="section-header"><h2 class="section-title">Tổng quan &amp; Sứ mệnh</h2></div>
            <div class="section-body">
              <img src="assets/hero-campus.jpg" alt="Khuôn viên Trung tâm" style="width:100%;max-height:300px;object-fit:cover;border-radius:4px;margin-bottom:12px;" />
              <p>Trung tâm Giáo dục nghề nghiệp – Giáo dục thường xuyên Dầu Tiếng thực hiện nhiệm vụ giáo dục thường xuyên cấp THPT, đào tạo nghề, tư vấn hướng nghiệp và phổ cập kỹ năng số trên địa bàn xã Dầu Tiếng cùng các khu vực lân cận.</p>
              <p>Cổng thông tin điện tử đáp ứng <strong>Thông tư 37/2020/TT-BGDĐT</strong> và <strong>Thông tư 09/2024/TT-BGDĐT</strong>, không quảng cáo, tối ưu 4G và tương thích hoàn toàn chuẩn bố cục ngành GD&amp;ĐT TP.HCM.</p>
            </div>
          </section>
          <section class="section-card">
            <div class="section-header"><h2 class="section-title">Cơ cấu tổ chức &amp; Phân quyền quản trị</h2></div>
            <div class="section-body">
              <div class="cards-grid-2">
                ${D.staff.map((g) => `
                  <div class="ops-card">
                    <strong>${esc(g.group)}</strong>
                    ${g.members.map((m) => `<p><strong>${esc(m.name)}</strong> (${esc(m.role)}): ${esc(m.responsibility)}</p>`).join("")}
                  </div>
                `).join("")}
              </div>
            </div>
          </section>
        </div>
        ${renderRightSidebarCompact()}
      </div>
    `;
  }

  function renderNewsPage(forcedCat = null, titleOv = null, descOv = null) {
    const active = forcedCat || newsPageCat;
    const list = state.articles.filter((a) => a.status === "published" && (active === "all" || a.category === active));
    return `
      ${pageShell(titleOv || "Tin tức & Sự kiện", titleOv || "Tin tức, Thông báo & Sự kiện", descOv || "Cập nhật hoạt động chính thức của Trung tâm GDNN – GDTX Dầu Tiếng.")}
      <div class="inner-2col">
        <div class="inner-main">
          ${forcedCat ? "" : `
            <div class="filter-pills">
              <button class="pill-btn ${active === "all" ? "active" : ""}" data-news-cat="all">Tất cả</button>
              ${D.categories.map((c) => `<button class="pill-btn ${active === c.id ? "active" : ""}" data-news-cat="${c.id}">${esc(c.label)}</button>`).join("")}
            </div>
          `}
          <div class="cards-grid-2">
            ${list.map((a) => `
              <article class="article-card" data-open-article="${esc(a.id)}">
                <div class="article-card-img"><img src="${esc(a.image)}" alt="${esc(a.title)}" /></div>
                <div class="article-card-body">
                  <div class="meta-row"><span class="badge badge-blue">${esc(catLabel(a.category))}</span><span>${fmtDate(a.date)}</span></div>
                  <h3>${a.isNew ? `<span class="badge-new">NEW</span>` : ""}${esc(a.title)}</h3>
                  <p>${esc(a.summary)}</p>
                  <div class="meta-row" style="margin-top:auto;"><span>${esc(a.author)}</span><span>· ${a.views.toLocaleString("vi-VN")} lượt xem</span></div>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
        ${renderRightSidebarCompact()}
      </div>
    `;
  }

  function renderLibrary() {
    const items = D.libraryItems.filter((i) => (libraryDept === "all" || i.dept === libraryDept) && (libraryType === "all" || i.type === libraryType));
    return `
      ${pageShell("Thư viện & Học liệu số", "Thư viện & Kho Học liệu số dùng chung", "Bài giảng, đề cương, video và học liệu nghề do Tổ KHXH, Tổ KHTN và Ban CĐS đóng góp.")}
      <div class="inner-2col">
        <div class="inner-main">
          <section class="section-card">
            <div class="section-body">
              <div class="filter-bar">
                <div class="field"><label>Tổ / Bộ phận</label><select id="libDeptSel"><option value="all" ${libraryDept === "all" ? "selected" : ""}>Tất cả</option><option value="Tổ KHXH" ${libraryDept === "Tổ KHXH" ? "selected" : ""}>Tổ KHXH</option><option value="Tổ KHTN" ${libraryDept === "Tổ KHTN" ? "selected" : ""}>Tổ KHTN</option><option value="Ban CĐS" ${libraryDept === "Ban CĐS" ? "selected" : ""}>Ban CĐS</option></select></div>
                <div class="field"><label>Loại học liệu</label><select id="libTypeSel"><option value="all" ${libraryType === "all" ? "selected" : ""}>Tất cả loại</option>${["Bài giảng", "Đề cương", "Học liệu số", "Học liệu nghề", "Video"].map((t) => `<option value="${t}" ${libraryType === t ? "selected" : ""}>${t}</option>`).join("")}</select></div>
              </div>
              <div class="cards-grid-2">
                ${items.map((it) => `
                  <div class="lib-card">
                    <div class="lib-card-img">
                      <img src="${esc(it.image)}" alt="${esc(it.title)}" />
                      <span class="badge badge-teal">${esc(it.type)}</span>
                      <span class="lib-format-pill">${esc(it.format)}</span>
                    </div>
                    <div class="lib-card-body">
                      <h4>${esc(it.title)}</h4>
                      <div class="meta-row"><span>${esc(it.dept)}</span><span>· ${esc(it.grade)}</span></div>
                      <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:6px;">
                        <span style="font-size:11.5px;color:var(--muted);">${it.downloads} lượt tải</span>
                        <button class="btn btn-primary btn-sm" data-mock-dl="${esc(it.title)}">${ICONS.download} Tải</button>
                      </div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </section>
        </div>
        ${renderRightSidebarCompact()}
      </div>
    `;
  }

  function renderAdmissions() {
    return `
      ${pageShell("Tuyển sinh & Hướng nghiệp", "Tuyển sinh & Hướng nghiệp năm học 2026–2027", "GDTX cấp THPT · Đào tạo nghề · Kết nối doanh nghiệp tuyển dụng tại địa phương.", `<button class="btn btn-gold" data-ext-link="bieu_mau_online">${ICONS.external} Đăng ký biểu mẫu an toàn</button>`)}
      <div class="inner-2col">
        <div class="inner-main">
          <div class="filter-pills">
            <button class="pill-btn ${admissionsTab === "gdtx" ? "active" : ""}" data-adm-tab="gdtx">Hệ GDTX cấp THPT</button>
            <button class="pill-btn ${admissionsTab === "nghe" ? "active" : ""}" data-adm-tab="nghe">Đào tạo nghề</button>
            <button class="pill-btn ${admissionsTab === "dn" ? "active" : ""}" data-adm-tab="dn">Kết nối doanh nghiệp</button>
          </div>
          <section class="section-card">
            <div class="section-body">
              ${admissionsTab === "gdtx" ? `
                <img src="assets/news-classroom.jpg" alt="Lớp GDTX THPT" style="width:100%;max-height:260px;object-fit:cover;border-radius:4px;margin-bottom:12px;" />
                <div class="table-wrap"><table class="data-table">
                  <thead><tr><th>Hạng mục</th><th>Nội dung (Minh họa)</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Đối tượng</strong></td><td>Học sinh tốt nghiệp THCS và người lao động có nhu cầu học văn hóa THPT.</td></tr>
                    <tr><td><strong>Hồ sơ</strong></td><td>Đơn đăng ký BM-01/HC, bản sao học bạ/bằng tốt nghiệp THCS, giấy khai sinh.</td></tr>
                    <tr><td><strong>Bằng cấp</strong></td><td>Dự thi &amp; cấp bằng tốt nghiệp THPT theo quy định của Bộ GD&amp;ĐT.</td></tr>
                  </tbody>
                </table></div>
              ` : admissionsTab === "nghe" ? `
                <img src="assets/news-vocational.jpg" alt="Thực hành nghề" style="width:100%;max-height:260px;object-fit:cover;border-radius:4px;margin-bottom:12px;" />
                <div class="cards-grid-2">
                  <div class="ops-card"><strong>Kỹ thuật Điện – Điện công nghiệp</strong><p>Thực hành đấu nối, đo kiểm và an toàn lao động.</p></div>
                  <div class="ops-card"><strong>Tin học ứng dụng &amp; Văn phòng</strong><p>Soạn thảo, bảng tính, kỹ năng số và dịch vụ công.</p></div>
                  <div class="ops-card"><strong>Kế toán doanh nghiệp cơ bản</strong><p>Hạch toán, chứng từ và quản lý hộ kinh doanh.</p></div>
                  <div class="ops-card"><strong>Bảo trì &amp; sửa chữa thiết bị</strong><p>Lắp đặt, chẩn đoán và bảo dưỡng cơ bản.</p></div>
                </div>
              ` : `
                <img src="assets/news-career.jpg" alt="Tư vấn hướng nghiệp" style="width:100%;max-height:260px;object-fit:cover;border-radius:4px;margin-bottom:12px;" />
                <p>Phối hợp với các trường cao đẳng/trung cấp và doanh nghiệp đối tác tổ chức ngày hội hướng nghiệp, tham quan xưởng, thực tập nghề và giới thiệu việc làm.</p>
              `}
            </div>
          </section>
        </div>
        ${renderRightSidebarCompact()}
      </div>
    `;
  }

  function renderCdsPage() {
    return `
      ${pageShell("CĐS & Bình dân học vụ số", "Chuyển đổi số & Bình dân học vụ số", "Phổ cập kỹ năng số cộng đồng, an toàn thông tin và công cụ số hỗ trợ dạy – học.")}
      <div class="inner-2col">
        <div class="inner-main">
          <section class="section-card">
            <div class="section-body">
              <img src="assets/news-digital.jpg" alt="Bình dân học vụ số" style="width:100%;max-height:270px;object-fit:cover;border-radius:4px;margin-bottom:12px;" />
              <div class="cards-grid-2">
                ${D.libraryItems.filter((i) => i.dept === "Ban CĐS").map((it) => `
                  <div class="lib-card">
                    <div class="lib-card-img"><img src="${esc(it.image)}" alt="${esc(it.title)}" /><span class="badge badge-teal">${esc(it.type)}</span><span class="lib-format-pill">${esc(it.format)}</span></div>
                    <div class="lib-card-body"><h4>${esc(it.title)}</h4><button class="btn btn-primary btn-sm" style="margin-top:auto;align-self:flex-start;" data-mock-dl="${esc(it.title)}">${ICONS.download} Tải</button></div>
                  </div>
                `).join("")}
              </div>
            </div>
          </section>
        </div>
        ${renderRightSidebarCompact()}
      </div>
    `;
  }

  function renderCchcPage() {
    return `
      ${pageShell("Cải cách hành chính", "Cải cách hành chính & Biểu mẫu thủ tục", "Công khai quy trình giải quyết hồ sơ, đầu mối hỗ trợ và biểu mẫu PDF dễ tải.")}
      <div class="inner-2col">
        <div class="inner-main">
          <section class="section-card">
            <div class="section-header"><h2 class="section-title">Danh mục thủ tục tiêu biểu</h2></div>
            <div class="section-body">
              <img src="assets/news-cchc.jpg" alt="Tiếp nhận thủ tục hành chính" style="width:100%;max-height:240px;object-fit:cover;border-radius:4px;margin-bottom:12px;" />
              <div class="table-wrap"><table class="data-table">
                <thead><tr><th>Thủ tục</th><th>Thời gian</th><th>Biểu mẫu</th></tr></thead>
                <tbody>
                  <tr><td>Xác nhận đang theo học tại Trung tâm</td><td>Trong ngày làm việc</td><td>BM-04/ĐT</td></tr>
                  <tr><td>Cấp bản sao hồ sơ học tập / chứng nhận</td><td>1–3 ngày làm việc</td><td>Phiếu đề nghị</td></tr>
                  <tr><td>Đăng ký xét tuyển GDTX THPT &amp; học nghề</td><td>Theo đợt tuyển sinh</td><td>BM-01/HC</td></tr>
                  <tr><td>Tiếp nhận phản ánh, kiến nghị</td><td>1–3 ngày làm việc</td><td>Liên hệ &amp; Góp ý</td></tr>
                </tbody>
              </table></div>
            </div>
          </section>
        </div>
        ${renderRightSidebarCompact()}
      </div>
    `;
  }

  function renderDisclosures() {
    const years = ["2026–2027", "2025–2026", "2024–2025", "2023–2024", "2022–2023"];
    const groups = [...new Set(D.disclosures.map((d) => d.group))];
    const q = disclosureQuery.trim().toLowerCase();
    const list = D.disclosures.filter((d) =>
      (disclosureYear === "all" || d.schoolYear === disclosureYear) &&
      (disclosureGroup === "all" || d.group === disclosureGroup) &&
      (!q || `${d.title} ${d.code}`.toLowerCase().includes(q))
    );
    return `
      ${pageShell("Công khai giáo dục", "Công khai giáo dục (Thông tư 09/2024/TT-BGDĐT)", "Lưu trữ và cho phép tra cứu báo cáo thường niên, thông tin công khai theo từng năm học trong ít nhất 05 năm.")}
      <section class="section-card">
        <div class="section-body">
          <div class="filter-bar">
            <div class="field"><label>Năm học (≥ 05 năm)</label><select id="ckYear"><option value="all" ${disclosureYear === "all" ? "selected" : ""}>Tất cả 05 năm học</option>${years.map((y) => `<option value="${y}" ${disclosureYear === y ? "selected" : ""}>Năm học ${y}</option>`).join("")}</select></div>
            <div class="field"><label>Nhóm nội dung</label><select id="ckGroup"><option value="all" ${disclosureGroup === "all" ? "selected" : ""}>Tất cả nhóm</option>${groups.map((g) => `<option value="${esc(g)}" ${disclosureGroup === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
            <div class="field"><label>Từ khóa / Mã</label><input id="ckQuery" type="text" value="${esc(disclosureQuery)}" placeholder="VD: Báo cáo thường niên..." /></div>
          </div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Năm học</th><th>Mã số</th><th>Nhóm công khai</th><th>Nội dung</th><th>Ngày</th><th>Tệp PDF</th></tr></thead>
            <tbody>${list.length ? list.map((d) => `
              <tr>
                <td><span class="badge badge-navy">${esc(d.schoolYear)}</span></td>
                <td class="doc-code">${esc(d.code)}</td>
                <td><span class="badge badge-blue">${esc(d.group)}</span></td>
                <td>${esc(d.title)}</td>
                <td style="white-space:nowrap;">${fmtDate(d.date)}</td>
                <td><button class="btn btn-primary btn-sm" data-pdf-disclosure="${esc(d.id)}">${ICONS.eye} Xem / Tải</button></td>
              </tr>`).join("") : `<tr><td colspan="6" style="text-align:center;padding:18px;">Không tìm thấy hồ sơ phù hợp.</td></tr>`}
            </tbody>
          </table></div>
        </div>
      </section>
    `;
  }

  function renderDocuments() {
    const types = [...new Set(D.documents.map((d) => d.type))];
    const f = docFilters;
    const list = D.documents.filter((d) => {
      if (f.code && !d.code.toLowerCase().includes(f.code.toLowerCase())) return false;
      if (f.type !== "all" && d.type !== f.type) return false;
      if (f.from && d.date < f.from) return false;
      if (f.to && d.date > f.to) return false;
      if (f.query && !`${d.title} ${d.summary}`.toLowerCase().includes(f.query.toLowerCase())) return false;
      return true;
    });
    return `
      ${pageShell("Văn bản & Biểu mẫu", "Tra cứu Văn bản & Biểu mẫu PDF", "Lọc kết hợp theo số, ký hiệu, loại văn bản, ngày ban hành và trích yếu; xem trực tiếp và tải PDF.")}
      <section class="section-card">
        <div class="section-body">
          <div class="filter-bar filter-bar-docs">
            <div class="field"><label>Số / Ký hiệu</label><input id="dfCode" type="text" value="${esc(f.code)}" placeholder="VD: 145/TB" /></div>
            <div class="field"><label>Loại văn bản</label><select id="dfType"><option value="all" ${f.type === "all" ? "selected" : ""}>Tất cả loại</option>${types.map((t) => `<option value="${esc(t)}" ${f.type === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
            <div class="field"><label>Từ ngày</label><input id="dfFrom" type="date" value="${esc(f.from)}" /></div>
            <div class="field"><label>Đến ngày</label><input id="dfTo" type="date" value="${esc(f.to)}" /></div>
            <div class="field"><label>Trích yếu nội dung</label><input id="dfQuery" type="text" value="${esc(f.query)}" placeholder="Nhập từ khóa trích yếu..." /></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:12.5px;color:var(--muted);">Tìm thấy <strong>${list.length}</strong> văn bản</span>
            <button class="btn btn-secondary btn-sm" id="resetDocFiltersBtn">Xóa bộ lọc</button>
          </div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Số / Ký hiệu</th><th>Loại</th><th>Ngày</th><th>Trích yếu</th><th>Xem / Tải PDF</th></tr></thead>
            <tbody>${list.length ? list.map((d) => `
              <tr>
                <td class="doc-code">${esc(d.code)}</td>
                <td><span class="badge badge-blue">${esc(d.type)}</span></td>
                <td style="white-space:nowrap;">${fmtDate(d.date)}</td>
                <td><strong>${esc(d.title)}</strong><div style="font-size:11.8px;color:var(--muted);">${esc(d.summary)}</div></td>
                <td style="white-space:nowrap;"><button class="btn btn-primary btn-sm" data-pdf-doc="${esc(d.id)}">${ICONS.eye} Xem PDF</button></td>
              </tr>`).join("") : `<tr><td colspan="5" style="text-align:center;padding:18px;">Không có văn bản phù hợp.</td></tr>`}
            </tbody>
          </table></div>
        </div>
      </section>
    `;
  }

  function renderSchedule() {
    const owners = ["Ban Giám đốc", "Tổ HC-TH", "Ban CĐS", "Tổ KHTN & KHXH"];
    const filtered = state.schedule.filter((s) => calOwner === "all" || s.owner === calOwner);
    let body = "";
    if (calView === "week") {
      body = `<div class="table-wrap"><table class="data-table"><thead><tr><th>Ngày</th><th>Giờ</th><th>Nội dung công tác</th><th>Chủ trì</th><th>Địa điểm</th><th>Ghi chú</th></tr></thead><tbody>
        ${filtered.map((ev) => `<tr><td style="white-space:nowrap;font-weight:700;color:var(--sky-blue);">${fmtDate(ev.date)}</td><td style="white-space:nowrap;">${esc(ev.time)}</td><td><strong>${esc(ev.title)}</strong></td><td><span class="badge badge-blue">${esc(ev.owner)}</span></td><td>${esc(ev.location)}</td><td style="font-size:12px;color:var(--muted);">${esc(ev.note)}</td></tr>`).join("")}
      </tbody></table></div>`;
    } else {
      const { year, month } = calMonth;
      const startOffset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(year, month, 0).getDate();
      const cells = [];
      for (let i = 0; i < startOffset; i++) cells.push(`<div class="cal-cell empty"></div>`);
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const evs = filtered.filter((e) => e.date === iso);
        const isToday = iso === "2026-12-28";
        cells.push(`<div class="cal-cell ${isToday ? "today" : ""}"><div class="cal-day-num">${d}${isToday ? ` <span class="badge badge-red" style="font-size:9px;padding:0 4px;">Hôm nay</span>` : ""}</div>${evs.map((e) => `<div class="cal-event-chip">${esc(e.time.slice(0, 5))} · ${esc(e.title)}</div>`).join("")}</div>`);
      }
      body = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;" class="no-print">
        <button class="btn btn-secondary btn-sm" id="prevMonthBtn">${ICONS.chevronLeft} Tháng trước</button>
        <strong style="font-size:15px;">Tháng ${String(month).padStart(2, "0")} / ${year}</strong>
        <button class="btn btn-secondary btn-sm" id="nextMonthBtn">Tháng sau ${ICONS.chevronRight}</button>
      </div><div class="cal-grid">${["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "CN"].map((x) => `<div class="cal-dow">${x}</div>`).join("")}${cells.join("")}</div>`;
    }
    return `
      ${pageShell("Lịch công tác", "Lịch công tác tuần & tháng", "Chuyển đổi Tuần/Tháng, hỗ trợ cập nhật và in lịch chuẩn A4.", `<div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-gold btn-sm" id="addScheduleBtn">${ICONS.plus} Thêm sự kiện</button><button class="btn btn-light btn-sm" onclick="window.print()">${ICONS.print} In lịch A4</button></div>`)}
      <section class="section-card">
        <div class="section-header no-print">
          <div class="filter-pills">
            <button class="pill-btn ${calView === "week" ? "active" : ""}" data-cal-view="week">Xem theo tuần</button>
            <button class="pill-btn ${calView === "month" ? "active" : ""}" data-cal-view="month">Xem theo tháng</button>
          </div>
          <select id="calOwnerSel" style="padding:4px 8px;border:1px solid var(--line-strong);border-radius:3px;font-size:12px;">
            <option value="all" ${calOwner === "all" ? "selected" : ""}>Tất cả đơn vị</option>
            ${owners.map((o) => `<option value="${esc(o)}" ${calOwner === o ? "selected" : ""}>${esc(o)}</option>`).join("")}
          </select>
        </div>
        <div class="section-body">${body}</div>
      </section>
    `;
  }

  function renderContact() {
    const approved = state.feedback.filter((f) => f.status === "approved");
    const pendingCount = state.feedback.filter((f) => f.status === "pending").length;
    return `
      ${pageShell("Liên hệ & Góp ý", "Liên hệ & Hỏi đáp – Góp ý (Có kiểm duyệt)", "Câu hỏi gửi lên sẽ vào hàng chờ kiểm duyệt trước khi hiển thị công khai.")}
      <div class="inner-2col">
        <div class="inner-main">
          <section class="section-card"><div class="section-body">
            <div class="cards-grid-2">
              <div style="font-size:13px;">
                <p style="margin-top:0;"><strong>Đơn vị:</strong> ${esc(D.unit.fullName)}</p>
                <p><strong>Chủ quản:</strong> Sở GD&amp;ĐT TP. Hồ Chí Minh</p>
                <p><strong>Đầu mối:</strong> ${esc(D.unit.director)}</p>
                <p><strong>SĐT:</strong> <strong>${esc(D.unit.phone)}</strong></p>
                <p><strong>Email:</strong> ${esc(D.unit.email)}</p>
              </div>
              <div style="border:1px solid var(--line);border-radius:4px;overflow:hidden;background:#e8f2fd;">
                <svg viewBox="0 0 360 200" width="100%" height="100%" style="display:block;">
                  <rect width="360" height="200" fill="#e6f0fb"/><path d="M0 140 Q90 110 180 135 T360 120 L360 200 L0 200 Z" fill="#cfe2f7"/>
                  <path d="M20 35 L340 85" stroke="#fff" stroke-width="9"/><path d="M120 0 L190 200" stroke="#fff" stroke-width="11"/>
                  <path d="M160 62 C148 62 140 71 140 82 C140 96 160 112 160 112 C160 112 180 96 180 82 C180 71 172 62 160 62 Z" fill="#c81e24" stroke="#fff" stroke-width="2.5"/>
                  <circle cx="160" cy="82" r="5" fill="#ffd56b"/>
                  <rect x="190" y="38" width="152" height="40" rx="5" fill="#0f2947"/>
                  <text x="200" y="55" fill="#ffd56b" font-size="10.5" font-weight="bold" font-family="Arial">GDNN – GDTX DẦU TIẾNG</text>
                  <text x="200" y="69" fill="#e6f0fc" font-size="9.5" font-family="Arial">Xã Dầu Tiếng, TP. Hồ Chí Minh</text>
                </svg>
              </div>
            </div>
          </div></section>

          <section class="section-card">
            <div class="section-header"><h2 class="section-title">Gửi câu hỏi / góp ý</h2></div>
            <div class="section-body">
              <div style="background:#f1f7fd;border:1px solid #cce3f6;padding:9px 12px;border-radius:4px;font-size:12.5px;margin-bottom:10px;">
                Câu hỏi sau khi gửi vào trạng thái <strong>Chờ kiểm duyệt</strong> (hiện có <strong>${pendingCount}</strong> mục chờ trong <a href="#/quan-tri" style="color:var(--sky-blue);font-weight:700;">Quản trị Demo</a>).
              </div>
              <form id="feedbackForm" class="form-constrained form-grid-2">
                <div class="field"><label>Họ tên *</label><input id="fbSender" required placeholder="VD: Nguyễn Văn A" /></div>
                <div class="field"><label>Email / SĐT *</label><input id="fbEmail" required placeholder="VD: email@gmail.com" /></div>
                <div class="field form-span-2"><label>Chủ đề</label><select id="fbTopic"><option>Tuyển sinh &amp; Hướng nghiệp</option><option>Công khai &amp; Văn bản</option><option>Lịch công tác</option><option>Góp ý chung</option></select></div>
                <div class="field form-span-2"><label>Nội dung *</label><textarea id="fbQuestion" rows="3" required placeholder="Nhập nội dung câu hỏi hoặc góp ý..."></textarea></div>
                <div class="form-actions"><button type="submit" class="btn btn-primary">Gửi câu hỏi (vào hàng chờ kiểm duyệt)</button></div>
              </form>
            </div>
          </section>

          <section class="section-card">
            <div class="section-header"><h2 class="section-title">Đã kiểm duyệt công khai (${approved.length})</h2></div>
            <div class="section-body">
              ${approved.map((f) => `
                <div style="border:1px solid var(--line);border-radius:4px;padding:11px;margin-bottom:10px;">
                  <div class="meta-row" style="margin-bottom:4px;"><span class="badge badge-blue">${esc(f.topic)}</span><span class="badge badge-green">Đã duyệt</span><span>${esc(f.sender)} · ${fmtDate(f.date)}</span></div>
                  <div style="font-weight:700;margin-bottom:5px;">${esc(f.question)}</div>
                  <div style="font-size:12.8px;background:#f8fafc;border-left:3px solid var(--accent);padding:7px 10px;"><strong>Phản hồi:</strong> ${esc(f.reply)}</div>
                </div>
              `).join("")}
            </div>
          </section>
        </div>
        ${renderRightSidebarCompact()}
      </div>
    `;
  }

  function renderCmsDemo() {
    const role = currentRole();
    const publishedCount = state.articles.filter((a) => a.status === "published").length;
    const pendingEdit = state.articles.filter((a) => a.status === "pending_edit").length;
    const pendingApproval = state.articles.filter((a) => a.status === "pending_approval").length;
    const pendingFb = state.feedback.filter((f) => f.status === "pending").length;
    let body = "";
    if (state.cmsTab === "workflow") {
      body = `
        <div class="workflow-steps">
          <div class="wf-step"><span class="wf-step-num">1</span><strong>Tổ KHXH / KHTN</strong><div>Gửi bài ở trạng thái <em>Chờ biên tập</em>.</div></div>
          <div class="wf-step"><span class="wf-step-num">2</span><strong>Tổ HC-TH &amp; CLB TT</strong><div>Biên tập &amp; trình Lãnh đạo.</div></div>
          <div class="wf-step"><span class="wf-step-num">3</span><strong>Lãnh đạo Trung tâm</strong><div>Ông Nguyễn Văn Giáp phê duyệt.</div></div>
          <div class="wf-step"><span class="wf-step-num">4</span><strong>Ban Chuyển đổi số</strong><div>Giám sát Audit Log, backup.</div></div>
        </div>
        <section class="section-card" style="margin-bottom:12px;">
          <div class="section-header"><h2 class="section-title">Tạo bài viết mới (${esc(role.label)})</h2></div>
          <div class="section-body">
            <form id="cmsNewArticleForm" class="cms-editor-grid">
              <div class="cms-editor-main">
                <div class="field"><label for="newArtTitle">Tiêu đề bài viết / thông báo *</label><input id="newArtTitle" required placeholder="Nhập tiêu đề bài viết..." /></div>
                <div class="field"><label for="newArtSummary">Tóm tắt ngắn (hiển thị trên Trang chủ) *</label><textarea id="newArtSummary" rows="3" required placeholder="Mô tả 1–2 câu ngắn gọn, súc tích..."></textarea></div>
              </div>
              <div class="cms-editor-side">
                <div class="field"><label for="newArtCat">Chuyên mục</label><select id="newArtCat">${D.categories.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join("")}</select></div>
                <div class="cms-editor-note">
                  <strong>Người gửi:</strong> ${esc(role.label)}<br/>
                  <strong>Trạng thái sau gửi:</strong> Chờ biên tập (ghi vào Audit Log)
                </div>
                <button type="submit" class="btn btn-primary" style="width:100%;">${ICONS.plus} Gửi bài chờ duyệt</button>
              </div>
            </form>
          </div>
        </section>
        <section class="section-card"><div class="section-body">
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Tiêu đề</th><th>Chuyên mục</th><th>Nguồn</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody>${state.articles.map((a) => {
              let act = `<button class="btn btn-secondary btn-sm" data-open-article="${esc(a.id)}">Xem</button>`;
              if (a.status === "pending_edit" && state.activeRole !== "to_cm") act += ` <button class="btn btn-primary btn-sm" data-art-action="submit_approval" data-art-id="${esc(a.id)}">Biên tập &amp; Trình duyệt</button>`;
              if (a.status === "pending_approval" && (state.activeRole === "lanh_dao" || state.activeRole === "ban_cds")) act += ` <button class="btn btn-success btn-sm" data-art-action="publish" data-art-id="${esc(a.id)}">Phê duyệt &amp; Xuất bản</button> <button class="btn btn-danger btn-sm" data-art-action="return_edit" data-art-id="${esc(a.id)}">Trả lại sửa</button>`;
              return `<tr><td><strong>${esc(a.title)}</strong></td><td><span class="badge badge-blue">${esc(catLabel(a.category))}</span></td><td>${esc(a.author)}</td><td>${statusBadge(a.status)}</td><td style="white-space:nowrap;">${act}</td></tr>`;
            }).join("")}</tbody>
          </table></div>
        </div></section>
      `;
    } else if (state.cmsTab === "feedback") {
      body = `<section class="section-card"><div class="section-body">${state.feedback.map((f) => `
        <div class="fb-mod-card">
          <div>
            <div class="meta-row" style="margin-bottom:5px;"><span class="badge badge-blue">${esc(f.topic)}</span><span class="badge ${f.status === "approved" ? "badge-green" : f.status === "rejected" ? "badge-red" : "badge-amber"}">${f.status === "approved" ? "Đã công khai" : f.status === "rejected" ? "Đã ẩn" : "Chờ duyệt"}</span><span>${esc(f.sender)} · ${fmtDate(f.date)}</span></div>
            <p style="margin:0 0 8px;font-weight:700;">${esc(f.question)}</p>
            <div class="field"><label>Phản hồi của Trung tâm</label><input type="text" data-fb-reply="${esc(f.id)}" value="${esc(f.reply)}" placeholder="Nhập nội dung phản hồi trước khi duyệt công khai..." /></div>
          </div>
          <div class="fb-mod-actions">
            ${f.status !== "approved" ? `<button class="btn btn-success btn-sm" data-fb-action="approve" data-fb-id="${esc(f.id)}">Duyệt công khai</button>` : ""}
            ${f.status !== "rejected" ? `<button class="btn btn-danger btn-sm" data-fb-action="reject" data-fb-id="${esc(f.id)}">Ẩn</button>` : ""}
          </div>
        </div>`).join("")}</div></section>`;
    } else if (state.cmsTab === "audit") {
      const roles = ["all", ...new Set(state.auditLogs.map((l) => l.role))];
      const logs = state.auditLogs.filter((l) => auditRoleFilter === "all" || l.role === auditRoleFilter);
      body = `<section class="section-card"><div class="section-header"><h2 class="section-title">Nhật ký Audit Log</h2><select id="auditRoleSel" style="padding:4px 8px;border:1px solid var(--line-strong);border-radius:3px;font-size:12px;">${roles.map((r) => `<option value="${esc(r)}" ${auditRoleFilter === r ? "selected" : ""}>${r === "all" ? "Tất cả vai trò" : esc(r)}</option>`).join("")}</select></div><div>${logs.map((l) => `<div class="audit-item"><div style="color:var(--muted);">${esc(l.time)}</div><div><strong>${esc(l.actor)}</strong><div style="font-size:11px;color:var(--sky-blue);">${esc(l.role)}</div></div><div><span class="badge badge-blue" style="margin-right:5px;">${esc(l.action)}</span><strong>${esc(l.target)}</strong>${l.note ? `<div style="font-size:11.5px;color:var(--muted);">${esc(l.note)}</div>` : ""}</div></div>`).join("")}</div></section>`;
    } else {
      body = `<div class="cards-grid-2">
        <section class="section-card"><div class="section-header"><h2 class="section-title">Hạ tầng &amp; An toàn (Minh họa)</h2></div><div class="section-body"><div class="table-wrap"><table class="data-table"><tbody>
          <tr><td><strong>Máy chủ chính</strong></td><td><span class="badge badge-green">Việt Nam (Data Center Tier 3)</span></td></tr>
          <tr><td><strong>Bảo mật kết nối</strong></td><td>HTTPS / TLS 1.3</td></tr>
          <tr><td><strong>Chống dò mật khẩu</strong></td><td>Giới hạn đăng nhập sai + hỗ trợ 2FA</td></tr>
          <tr><td><strong>Sao lưu định kỳ</strong></td><td>Tự động, tách biệt máy chủ chính</td></tr>
        </tbody></table></div></div></section>
        <section class="section-card"><div class="section-header"><h2 class="section-title">Xuất dữ liệu gốc</h2></div><div class="section-body">
          <p style="margin-top:0;font-size:13px;">Chủ động xuất toàn bộ bài viết, văn bản, công khai 5 năm, lịch công tác, góp ý và Audit Log sang định dạng mở:</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-primary btn-sm" id="exportJsonBtn">${ICONS.download} Tải JSON toàn bộ</button>
            <button class="btn btn-secondary btn-sm" id="exportCsvBtn">${ICONS.download} Tải CSV bài viết</button>
          </div>
          <button class="btn btn-danger btn-sm" id="resetDemoBtn">Đặt lại dữ liệu mẫu</button>
        </div></section>
      </div>`;
    }
    return `
      ${pageShell("Quản trị & Duyệt bài", "Không gian Quản trị & Duyệt bài 4 bước (Demo)", "Chuyển vai trò trực tiếp để thử gửi bài → biên tập → phê duyệt → xuất bản, kiểm duyệt góp ý và xem Audit Log.")}
      <div class="cms-banner">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div><strong>Đang đóng vai: ${esc(role.userName)}</strong><div style="font-size:12px;opacity:0.9;">${esc(role.perms)}</div></div>
          <a href="#/" class="btn btn-light btn-sm">Về Trang chủ</a>
        </div>
        <div class="role-switcher">${D.roles.map((r) => `<button type="button" class="role-card ${r.id === state.activeRole ? "active" : ""}" data-switch-role="${r.id}"><strong>${esc(r.label)}</strong><span>${esc(r.short)}</span></button>`).join("")}</div>
      </div>
      <div class="kpi-grid">
        <div class="kpi-card"><span>Đã xuất bản</span><strong>${publishedCount}</strong></div>
        <div class="kpi-card" style="border-left-color:#d97706;"><span>Chờ biên tập</span><strong>${pendingEdit}</strong></div>
        <div class="kpi-card" style="border-left-color:#f5b700;"><span>Chờ Lãnh đạo duyệt</span><strong>${pendingApproval}</strong></div>
        <div class="kpi-card" style="border-left-color:var(--teal);"><span>Góp ý chờ duyệt</span><strong>${pendingFb}</strong></div>
      </div>
      <div class="filter-pills" style="margin-bottom:12px;">
        ${[["workflow", "1. Quy trình bài viết"], ["feedback", `2. Kiểm duyệt góp ý (${pendingFb})`], ["audit", `3. Audit Log (${state.auditLogs.length})`], ["infra", "4. Hạ tầng & Xuất dữ liệu"]].map(([id, lb]) => `<button class="pill-btn ${state.cmsTab === id ? "active" : ""}" data-cms-tab="${id}">${lb}</button>`).join("")}
      </div>
      ${body}
    `;
  }

  function renderSearchPage() {
    const q = searchQuery.trim().toLowerCase();
    const artHits = state.articles.filter((a) => a.status === "published" && (!q || `${a.title} ${a.summary}`.toLowerCase().includes(q)));
    const docHits = D.documents.filter((d) => !q || `${d.code} ${d.title} ${d.summary}`.toLowerCase().includes(q));
    const ckHits = D.disclosures.filter((c) => !q || `${c.code} ${c.title} ${c.schoolYear}`.toLowerCase().includes(q));
    return `
      ${pageShell("Tìm kiếm", `Kết quả tìm kiếm${searchQuery ? `: "${searchQuery}"` : ""}`, `${artHits.length} bài viết · ${docHits.length} văn bản · ${ckHits.length} hồ sơ công khai.`)}
      <div class="inner-main">
        <section class="section-card"><div class="section-header"><h2 class="section-title">Tin tức (${artHits.length})</h2></div><div class="section-body">${artHits.map((a) => `<div class="v-list-item" data-open-article="${esc(a.id)}"><h4>${esc(a.title)}</h4><div class="v-list-meta">${fmtDate(a.date)}</div></div>`).join("") || "Không có kết quả."}</div></section>
        <section class="section-card"><div class="section-header"><h2 class="section-title">Văn bản (${docHits.length})</h2></div><div class="section-body">${docHits.map((d) => `<div class="v-list-item" data-pdf-doc="${esc(d.id)}"><h4>${esc(d.code)} — ${esc(d.title)}</h4><div class="v-list-meta">${fmtDate(d.date)}</div></div>`).join("") || "Không có kết quả."}</div></section>
        <section class="section-card"><div class="section-header"><h2 class="section-title">Công khai (${ckHits.length})</h2></div><div class="section-body">${ckHits.map((c) => `<div class="v-list-item" data-pdf-disclosure="${esc(c.id)}"><h4>[${esc(c.schoolYear)}] ${esc(c.code)} — ${esc(c.title)}</h4></div>`).join("") || "Không có kết quả."}</div></section>
      </div>
    `;
  }

  // ---------- ROUTER & EVENTS ----------
  function getRoute() {
    const raw = (location.hash || "#/").slice(1);
    const [path, qs] = raw.split("?");
    if (path === "/tim-kiem" && qs) searchQuery = new URLSearchParams(qs).get("q") || "";
    return path || "/";
  }

  function startSliderAuto(count) {
    clearInterval(sliderTimer);
    if (count <= 1) return;
    sliderTimer = setInterval(() => {
      sliderIndex = (sliderIndex + 1) % count;
      document.querySelectorAll("#heroSlider .slide").forEach((el, i) => el.classList.toggle("active", i === sliderIndex));
      document.querySelectorAll(".hero-thumb").forEach((el, i) => el.classList.toggle("active", i === sliderIndex));
    }, 5500);
  }

  function bindEvents(route) {
    document.querySelectorAll("[data-open-article]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); openArticleModal(el.dataset.openArticle); }));
    document.querySelectorAll("[data-pdf-doc]").forEach((el) => el.addEventListener("click", () => { const d = D.documents.find((x) => x.id === el.dataset.pdfDoc); if (d) openPdfModal(d); }));
    document.querySelectorAll("[data-pdf-disclosure]").forEach((el) => el.addEventListener("click", () => { const d = D.disclosures.find((x) => x.id === el.dataset.pdfDisclosure); if (d) openPdfModal(d); }));
    document.querySelectorAll("[data-ext-link]").forEach((el) => el.addEventListener("click", () => openExternalLinkModal(el.dataset.extLink)));
    document.querySelectorAll("[data-open-gallery]").forEach((el) => el.addEventListener("click", () => openGalleryModal(el.dataset.openGallery)));
    document.querySelectorAll("[data-mock-dl]").forEach((el) => el.addEventListener("click", () => {
      downloadFile("HOC_LIEU_DEMO.txt", `Tài liệu minh họa: ${el.dataset.mockDl}\nTrung tâm GDNN - GDTX Dầu Tiếng\n`, "text/plain;charset=utf-8");
      showToast(`Đã tải mẫu: ${el.dataset.mockDl}`);
    }));

    document.getElementById("leftThemeSelect")?.addEventListener("change", (e) => {
      applyTheme(e.target.value);
      showToast(state.theme === "hcm" ? "Đã chuyển sang màu chuẩn Sở GD&ĐT TP.HCM" : "Đã chuyển sang màu Xanh dương – Trắng");
    });
    document.getElementById("extLinkSelect")?.addEventListener("change", (e) => {
      if (e.target.value) { openExternalLinkModal(e.target.value); e.target.value = ""; }
    });

    if (route === "/") {
      const cnt = document.querySelectorAll("#heroSlider .slide").length;
      const go = (i) => {
        sliderIndex = (i + cnt) % cnt;
        document.querySelectorAll("#heroSlider .slide").forEach((el, k) => el.classList.toggle("active", k === sliderIndex));
        document.querySelectorAll(".hero-thumb").forEach((el, k) => el.classList.toggle("active", k === sliderIndex));
      };
      document.getElementById("slidePrev")?.addEventListener("click", () => go(sliderIndex - 1));
      document.getElementById("slideNext")?.addEventListener("click", () => go(sliderIndex + 1));
      document.querySelectorAll("[data-slide-to]").forEach((el) => el.addEventListener("click", () => go(Number(el.dataset.slideTo))));
      startSliderAuto(cnt);
    } else {
      clearInterval(sliderTimer);
    }

    document.querySelectorAll("[data-news-cat]").forEach((b) => b.addEventListener("click", () => { newsPageCat = b.dataset.newsCat; render(); }));
    document.getElementById("libDeptSel")?.addEventListener("change", (e) => { libraryDept = e.target.value; render(); });
    document.getElementById("libTypeSel")?.addEventListener("change", (e) => { libraryType = e.target.value; render(); });
    document.querySelectorAll("[data-adm-tab]").forEach((b) => b.addEventListener("click", () => { admissionsTab = b.dataset.admTab; render(); }));

    document.getElementById("ckYear")?.addEventListener("change", (e) => { disclosureYear = e.target.value; render(); });
    document.getElementById("ckGroup")?.addEventListener("change", (e) => { disclosureGroup = e.target.value; render(); });
    document.getElementById("ckQuery")?.addEventListener("input", (e) => {
      disclosureQuery = e.target.value; const pos = e.target.selectionStart; render();
      const inp = document.getElementById("ckQuery"); if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });

    const bindDoc = (id, key, ev = "input") => document.getElementById(id)?.addEventListener(ev, (e) => {
      docFilters[key] = e.target.value; const pos = ev === "input" ? e.target.selectionStart : null; render();
      if (pos !== null) { const inp = document.getElementById(id); if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); } }
    });
    bindDoc("dfCode", "code"); bindDoc("dfType", "type", "change"); bindDoc("dfFrom", "from", "change"); bindDoc("dfTo", "to", "change"); bindDoc("dfQuery", "query");
    document.getElementById("resetDocFiltersBtn")?.addEventListener("click", () => { docFilters = { code: "", type: "all", from: "", to: "", query: "" }; render(); });

    document.querySelectorAll("[data-cal-view]").forEach((b) => b.addEventListener("click", () => { calView = b.dataset.calView; render(); }));
    document.getElementById("calOwnerSel")?.addEventListener("change", (e) => { calOwner = e.target.value; render(); });
    document.getElementById("addScheduleBtn")?.addEventListener("click", openAddScheduleModal);
    document.getElementById("prevMonthBtn")?.addEventListener("click", () => { calMonth.month--; if (calMonth.month < 1) { calMonth.month = 12; calMonth.year--; } render(); });
    document.getElementById("nextMonthBtn")?.addEventListener("click", () => { calMonth.month++; if (calMonth.month > 12) { calMonth.month = 1; calMonth.year++; } render(); });

    document.getElementById("feedbackForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.feedback.unshift({
        id: "fb-" + Date.now(),
        sender: document.getElementById("fbSender").value.trim(),
        email: document.getElementById("fbEmail").value.trim(),
        topic: document.getElementById("fbTopic").value,
        question: document.getElementById("fbQuestion").value.trim(),
        reply: "", status: "pending", date: todayIso()
      });
      addAudit("Gửi góp ý mới (chờ duyệt)", document.getElementById("fbQuestion").value.trim().slice(0, 60));
      showToast("Đã gửi góp ý vào hàng chờ kiểm duyệt!");
      render();
    });

    document.querySelectorAll("[data-switch-role]").forEach((b) => b.addEventListener("click", () => { state.activeRole = b.dataset.switchRole; saveState(); showToast(`Vai trò: ${currentRole().label}`); render(); }));
    document.querySelectorAll("[data-cms-tab]").forEach((b) => b.addEventListener("click", () => { state.cmsTab = b.dataset.cmsTab; saveState(); render(); }));
    document.getElementById("cmsNewArticleForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("newArtTitle").value.trim();
      const cat = document.getElementById("newArtCat").value;
      const summary = document.getElementById("newArtSummary").value.trim();
      state.articles.unshift({ id: "art-" + Date.now(), title, category: cat, author: currentRole().label, status: "pending_edit", featured: false, isNotice: cat === "thong-bao", isNew: true, date: todayIso(), views: 0, image: "assets/news-classroom.jpg", summary, content: [summary, "Bài viết minh họa quy trình duyệt 4 cấp và lưu Audit Log."] });
      addAudit("Gửi bài chờ biên tập", title);
      showToast("Đã gửi bài vào hàng chờ biên tập!");
      render();
    });
    document.querySelectorAll("[data-art-action]").forEach((b) => b.addEventListener("click", () => {
      const a = state.articles.find((x) => x.id === b.dataset.artId); if (!a) return;
      if (b.dataset.artAction === "submit_approval") { a.status = "pending_approval"; addAudit("Biên tập & Trình Lãnh đạo", a.title); showToast("Đã trình Lãnh đạo phê duyệt."); }
      else if (b.dataset.artAction === "publish") { a.status = "published"; addAudit("Phê duyệt & Xuất bản", a.title); showToast("Đã xuất bản lên Trang chủ!"); }
      else if (b.dataset.artAction === "return_edit") { a.status = "pending_edit"; addAudit("Trả lại sửa", a.title); showToast("Đã trả về bước biên tập."); }
      render();
    }));
    document.querySelectorAll("[data-fb-action]").forEach((b) => b.addEventListener("click", () => {
      const f = state.feedback.find((x) => x.id === b.dataset.fbId); if (!f) return;
      const inp = document.querySelector(`[data-fb-reply="${f.id}"]`); if (inp) f.reply = inp.value.trim();
      if (b.dataset.fbAction === "approve") { f.status = "approved"; if (!f.reply) f.reply = "Trung tâm đã tiếp nhận và phản hồi."; addAudit("Duyệt góp ý công khai", f.question.slice(0, 60)); showToast("Đã duyệt công khai!"); }
      else { f.status = "rejected"; addAudit("Ẩn góp ý", f.question.slice(0, 60)); showToast("Đã ẩn góp ý."); }
      render();
    }));
    document.getElementById("auditRoleSel")?.addEventListener("change", (e) => { auditRoleFilter = e.target.value; render(); });
    document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
      downloadFile("gdnn_gdtx_dautieng_export.json", JSON.stringify({ articles: state.articles, documents: D.documents, disclosures: D.disclosures, schedule: state.schedule, feedback: state.feedback, auditLogs: state.auditLogs }, null, 2), "application/json;charset=utf-8");
      addAudit("Xuất dữ liệu gốc", "Định dạng JSON");
      showToast("Đã xuất tệp JSON.");
    });
    document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
      const rows = ["ID,Tiêu đề,Chuyên mục,Nguồn,Trạng thái,Ngày", ...state.articles.map((a) => `${a.id},"${a.title.replace(/"/g, '""')}",${catLabel(a.category)},"${a.author}",${a.status},${a.date}`)];
      downloadFile("bai_viet_dautieng.csv", "\uFEFF" + rows.join("\n"), "text/csv;charset=utf-8");
      showToast("Đã xuất tệp CSV.");
    });
    document.getElementById("resetDemoBtn")?.addEventListener("click", () => { localStorage.removeItem(STORAGE_KEY); state = defaultState(); applyTheme(state.theme); showToast("Đã đặt lại dữ liệu mẫu."); render(); });
  }

  function render() {
    const route = getRoute();
    document.querySelectorAll(".hcm-nav-list a").forEach((a) => a.classList.toggle("active", a.dataset.route === route));
    renderTicker();
    const map = {
      "/": renderHome,
      "/gioi-thieu": renderAbout,
      "/tin-tuc": () => renderNewsPage(),
      "/day-va-hoc": () => renderNewsPage("day-va-hoc", "Hoạt động dạy và học", "Thông tin từ Tổ KHXH, Tổ KHTN và các hoạt động thực hành."),
      "/thu-vien": renderLibrary,
      "/tuyen-sinh": renderAdmissions,
      "/chuyen-doi-so": renderCdsPage,
      "/cai-cach-hanh-chinh": renderCchcPage,
      "/cong-khai": renderDisclosures,
      "/van-ban": renderDocuments,
      "/lich-cong-tac": renderSchedule,
      "/lien-he": renderContact,
      "/quan-tri": renderCmsDemo,
      "/tim-kiem": renderSearchPage
    };
    document.getElementById("appRoot").innerHTML = route === "/" ? renderHome() : `<div class="inner-constrained">${(map[route] || renderHome)()}</div>`;
    bindEvents(route);
    initScrollReveals();
  }

  function initScrollReveals() {
    // Pure GPU-safe CSS softRise animation (never traps cards at opacity: 0)
    document.querySelectorAll(".hcm-box, .full-gallery-band, .graphic-strip, .section-card").forEach((el, idx) => {
      el.classList.add("reveal");
      el.style.animationDelay = `${Math.min(idx * 25, 180)}ms`;
    });
  }

  // ---------- INIT ----------
  applyTheme(state.theme);
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    applyTheme(state.theme === "hcm" ? "blue" : "hcm");
    showToast(state.theme === "hcm" ? "Giao diện: Chuẩn Sở GD&ĐT TP.HCM (Đỏ – Xanh)" : "Giao diện: Xanh dương – Trắng (Chuẩn yêu cầu)");
    render();
  });
  document.getElementById("sitemapGridBtn").addEventListener("click", openSitemapModal);
  document.getElementById("globalSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    searchQuery = document.getElementById("globalSearchInput").value.trim();
    location.hash = `#/tim-kiem?q=${encodeURIComponent(searchQuery)}`;
  });
  const mb = document.getElementById("mobileMenuBtn");
  const nl = document.getElementById("mainNavList");
  mb.addEventListener("click", () => mb.setAttribute("aria-expanded", String(nl.classList.toggle("open"))));
  nl.addEventListener("click", (e) => { if (e.target.closest("a")) { nl.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); } });
  window.addEventListener("hashchange", () => { window.scrollTo({ top: 0, behavior: "instant" }); render(); });

  const days = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const now = new Date();
  document.getElementById("liveDate").textContent = `${days[now.getDay()]}, ${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;

  render();
})();
