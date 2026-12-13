/* ==========================================================================
   CHROMA CRAFT STUDIO - MAIN JAVASCRIPT & JQUERY LOGIC
   Memenuhi Seluruh Ketentuan UAS Pemrograman Web 1:
   1. Function (modular)
   2. Selection (if / else if / else, switch)
   3. Looping (for, forEach, filter, reduce)
   4. Object & Array of Objects
   5. DOM Manipulation & EventListener
   6. jQuery (Filter animasi, Accordion FAQ, Modal, Toast, Mobile Nav)
   7. Form Validation & LocalStorage Persistence
   ========================================================================== */

const STORAGE_TICKETS_KEY = "chromacraft_tickets_v1";
const STORAGE_BOOKMARKS_KEY = "chromacraft_bookmarks_v1";

// ==========================================================================
// [KONSEP JS: FUNCTION & LOCALSTORAGE] Manajemen Penyimpanan Data
// ==========================================================================
function getSavedTickets() {
  const raw = localStorage.getItem(STORAGE_TICKETS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveTicketsToStorage(ticketsArray) {
  localStorage.setItem(STORAGE_TICKETS_KEY, JSON.stringify(ticketsArray));
  updateNavbarBadges();
}

function getBookmarks() {
  const raw = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function toggleBookmark(workshopId) {
  let bookmarks = getBookmarks();
  // [KONSEP JS: SELECTION] Cek apakah workshop sudah di-bookmark
  if (bookmarks.includes(workshopId)) {
    bookmarks = bookmarks.filter(id => id !== workshopId);
    showToast("Workshop dihapus dari daftar simpanan.");
  } else {
    bookmarks.push(workshopId);
    showToast("Workshop berhasil disimpan ke Wishlist!");
  }
  localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
  renderSchedulePage();
}

// ==========================================================================
// [KONSEP JS: FUNCTION & LOOPING] Hitung Sisa Kuota & Format Rupiah
// ==========================================================================
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function getBookedCountForWorkshop(workshopId) {
  const tickets = getSavedTickets();
  let totalBooked = 0;
  // [KONSEP JS: LOOPING] Menghitung total tiket yang sudah dipesan untuk workshop tertentu
  for (let i = 0; i < tickets.length; i++) {
    if (tickets[i].workshopId === workshopId) {
      totalBooked += Number(tickets[i].quantity);
    }
  }
  return totalBooked;
}

function getRemainingQuota(workshop) {
  const booked = getBookedCountForWorkshop(workshop.id);
  const sisa = workshop.totalQuota - booked;
  return sisa > 0 ? sisa : 0;
}

function updateNavbarBadges() {
  const tickets = getSavedTickets();
  let totalQty = 0;
  tickets.forEach(item => {
    totalQty += Number(item.quantity);
  });
  const badgeEls = document.querySelectorAll(".js-ticket-badge");
  badgeEls.forEach(el => {
    el.textContent = totalQty;
  });
}

// ==========================================================================
// [KONSEP JQUERY] Toast Notification Helper
// ==========================================================================
function showToast(message, isError = false) {
  const $toast = $("#appToast");
  if ($toast.length === 0) return;

  $toast
    .css("border-color", isError ? "#ff4d6d" : "#00f59b")
    .html((isError ? "⚠️ " : "✨ ") + message)
    .stop(true, true)
    .fadeIn(250);

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    $toast.fadeOut(350);
  }, 3400);
}

// ==========================================================================
// [FITUR 1] HALAMAN BERANDA (INDEX.HTML): KATALOG, STATISTIK & MODAL keterangan
// ==========================================================================
function updateHeroStats() {
  const statWorkshops = document.getElementById("statTotalWorkshops");
  if (!statWorkshops) return;

  const tickets = getSavedTickets();
  let totalSeats = 0;
  let bookedSeats = 0;

  // [KONSEP JS: LOOPING] Hitung total kapasitas seluruh kelas
  WORKSHOPS_DATA.forEach(ws => {
    totalSeats += ws.totalQuota;
  });

  tickets.forEach(t => {
    bookedSeats += Number(t.quantity);
  });

  statWorkshops.textContent = WORKSHOPS_DATA.length + " Kelas";
  document.getElementById("statRemainingSeats").textContent = (totalSeats - bookedSeats) + " Kursi";
  document.getElementById("statRegisteredCount").textContent = bookedSeats + " Peserta";
}

function renderWorkshopCatalog(selectedCategory = "Semua", searchKeyword = "") {
  const container = document.getElementById("workshopCatalogGrid");
  if (!container) return;

  const keyword = searchKeyword.trim().toLowerCase();

  // [KONSEP JS: LOOPING & SELECTION] Filter workshop berdasarkan kategori & kata kunci
  const filtered = WORKSHOPS_DATA.filter(ws => {
    const matchCategory = selectedCategory === "Semua" || ws.category === selectedCategory;
    const matchKeyword =
      ws.title.toLowerCase().includes(keyword) ||
      ws.mentor.toLowerCase().includes(keyword) ||
      ws.description.toLowerCase().includes(keyword);
    return matchCategory && matchKeyword;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="grid-column: 1 / -1; padding: 40px; text-align: center;">
        <h3>Kelas workshop tidak ditemukan</h3>
        <p style="color: var(--text-secondary); margin-top: 8px;">Coba gunakan kata kunci pencarian lain atau pilih kategori "Semua".</p>
      </div>
    `;
    return;
  }

  let html = "";
  filtered.forEach(ws => {
    const remaining = getRemainingQuota(ws);
    const percentFilled = Math.min(100, Math.round(((ws.totalQuota - remaining) / ws.totalQuota) * 100));

    // [KONSEP JS: SELECTION] Penentuan status ketersediaan kursi
    let statusBadge = `<span class="badge-glass" style="color:#00f59b;">Tersedia (${remaining} kursi)</span>`;
    if (remaining === 0) {
      statusBadge = `<span class="badge-glass" style="color:#ff4d6d;">Kuota Penuh</span>`;
    } else if (remaining <= 5) {
      statusBadge = `<span class="badge-glass" style="color:#ffe600;">Sisa ${remaining} kursi!</span>`;
    }

    html += `
      <article class="glass-rainbow workshop-card">
        <div class="card-banner" style="background: ${ws.bannerGradient};">
          <div class="card-badges">
            <span class="badge-glass">${ws.category}</span>
            ${statusBadge}
          </div>
          <span style="font-size: 0.82rem; font-weight: 700; opacity: 0.92;">Level: ${ws.level}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${ws.title}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 14px;">
            ${ws.description}
          </p>
          <div class="card-meta">
            <div>📅 <strong>${ws.day}</strong> (${ws.time})</div>
            <div>🎨 Mentor: ${ws.mentor}</div>
            <div>📍 ${ws.room}</div>
          </div>
          <div class="quota-bar-wrap">
            <div class="quota-label">
              <span>Okupansi Peserta</span>
              <span>${ws.totalQuota - remaining}/${ws.totalQuota} terisi</span>
            </div>
            <div class="quota-track">
              <div class="quota-fill" style="width: ${percentFilled}%;"></div>
            </div>
          </div>
          <div class="card-footer">
            <div class="price-tag">${formatRupiah(ws.price)} <small>/ tiket</small></div>
            <div style="display: flex; gap: 8px;">
              <button type="button" class="btn btn-glass btn-sm js-open-syllabus" data-id="${ws.id}">
                keterangan
              </button>
              <a href="tiket.html?workshop=${ws.id}" class="btn btn-rainbow btn-sm">
                Pesan Tiket
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  });

  container.innerHTML = html;
}

// ==========================================================================
// [FITUR 2] HALAMAN JADWAL (JADWAL.HTML): RUNDOWN & BOOKMARK
// ==========================================================================
function renderSchedulePage(dayFilter = "Semua") {
  const listEl = document.getElementById("scheduleTimelineList");
  if (!listEl) return;

  const bookmarks = getBookmarks();
  const filtered = WORKSHOPS_DATA.filter(ws => {
    if (dayFilter === "Semua") return true;
    return ws.day.includes(dayFilter);
  });

  let html = "";
  filtered.forEach(ws => {
    const remaining = getRemainingQuota(ws);
    const isBookmarked = bookmarks.includes(ws.id);

    html += `
      <article class="glass-rainbow schedule-item">
        <div class="schedule-time">
          <div class="schedule-day">${ws.day.split(" - ")[0]}</div>
          <div class="schedule-hour">${ws.time}</div>
          <div style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 4px;">${ws.day.split(" - ")[1]}</div>
        </div>
        <div>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 8px;">
            <span class="badge-glass">${ws.category}</span>
            <span class="badge-glass">📍 ${ws.room}</span>
            <span class="badge-glass" style="color: ${remaining > 0 ? '#00f59b' : '#ff4d6d'};">
              Sisa Kuota: ${remaining} / ${ws.totalQuota}
            </span>
          </div>
          <h3 style="font-size: 1.25rem; margin-bottom: 6px;">${ws.title}</h3>
          <p style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 8px;">${ws.description}</p>
          <div style="font-size: 0.88rem; color: #ffe600;">👨‍🏫 Pemateri: <strong>${ws.mentor}</strong></div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px; min-width: 165px;">
          <a href="tiket.html?workshop=${ws.id}" class="btn btn-rainbow btn-sm">
            🎟️ Daftar Sesi Ini
          </a>
          <button type="button" class="btn btn-glass btn-sm" onclick="toggleBookmark('${ws.id}')">
            ${isBookmarked ? "★ Tersimpan" : "☆ Simpan Jadwal"}
          </button>
        </div>
      </article>
    `;
  });

  listEl.innerHTML = html;
}

// ==========================================================================
// [FITUR 3 & 4] HALAMAN TIKET (TIKET.HTML): KALKULATOR HARGA & VALIDASI FORM
// ==========================================================================
let appliedPromoCode = "";

function initTicketBookingPage() {
  const selectWs = document.getElementById("workshopSelect");
  if (!selectWs) return;

  // Populate dropdown pilihan workshop
  WORKSHOPS_DATA.forEach(ws => {
    const remaining = getRemainingQuota(ws);
    const opt = document.createElement("option");
    opt.value = ws.id;
    opt.textContent = `${ws.title} — ${formatRupiah(ws.price)} (Sisa: ${remaining} kursi)`;
    if (remaining === 0) opt.disabled = true;
    selectWs.appendChild(opt);
  });

  // Cek query parameter URL ?workshop=WS-01
  const params = new URLSearchParams(window.location.search);
  const preselectedId = params.get("workshop");
  if (preselectedId) {
    selectWs.value = preselectedId;
  }

  // Event listeners untuk kalkulasi harga otomatis
  ["workshopSelect", "ticketTier", "ticketQty"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", calculateTicketPrice);
  });

  const btnPromo = document.getElementById("applyPromoBtn");
  if (btnPromo) {
    btnPromo.addEventListener("click", () => {
      const codeInput = document.getElementById("promoCode").value.trim().toUpperCase();
      if (!codeInput) {
        showToast("Masukkan kode promo terlebih dahulu.", true);
        return;
      }
      // [KONSEP JS: SELECTION] Validasi kode promo dari object PROMO_CODES
      if (PROMO_CODES[codeInput]) {
        appliedPromoCode = codeInput;
        showToast(`Kode ${codeInput} aktif! ${PROMO_CODES[codeInput].label}`);
      } else {
        appliedPromoCode = "";
        showToast("Kode promo tidak valid atau sudah kedaluwarsa.", true);
      }
      calculateTicketPrice();
    });
  }

  calculateTicketPrice();

  // Submit form pendaftaran & pemesanan tiket
  const form = document.getElementById("ticketBookingForm");
  if (form) {
    form.addEventListener("submit", handleTicketFormSubmit);
  }
}

function calculateTicketPrice() {
  const selectWs = document.getElementById("workshopSelect");
  if (!selectWs) return null;

  const selectedWs = WORKSHOPS_DATA.find(w => w.id === selectWs.value) || WORKSHOPS_DATA[0];
  const tier = document.getElementById("ticketTier").value;
  const qty = Math.max(1, Math.min(5, parseInt(document.getElementById("ticketQty").value || "1", 10)));

  let unitPrice = selectedWs.price;
  let tierLabel = "Regular Pass";

  // [KONSEP JS: SELECTION SWITCH] Penyesuaian harga berdasarkan jenis tiket
  switch (tier) {
    case "student":
      unitPrice = Math.round(selectedWs.price * 0.8); // Diskon mahasiswa 20%
      tierLabel = "Student Pass (-20%)";
      break;
    case "vip":
      unitPrice = selectedWs.price + 75000; // Tambah merchandise kit & sertifikat cetak
      tierLabel = "VIP Creative Kit (+Rp 75.000)";
      break;
    default:
      unitPrice = selectedWs.price;
      tierLabel = "Regular Pass";
      break;
  }

  const subtotal = unitPrice * qty;
  let discountAmount = 0;

  if (appliedPromoCode && PROMO_CODES[appliedPromoCode]) {
    discountAmount = Math.round(subtotal * (PROMO_CODES[appliedPromoCode].discountPercent / 100));
  }

  const grandTotal = subtotal - discountAmount;

  // Update DOM Ringkasan Pesanan
  document.getElementById("sumWorkshopName").textContent = selectedWs.title;
  document.getElementById("sumSchedule").textContent = `${selectedWs.day} | ${selectedWs.time}`;
  document.getElementById("sumTier").textContent = `${tierLabel} × ${qty}`;
  document.getElementById("sumSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("sumDiscount").textContent = "- " + formatRupiah(discountAmount);
  document.getElementById("sumGrandTotal").textContent = formatRupiah(grandTotal);

  return {
    workshop: selectedWs,
    tierLabel,
    qty,
    unitPrice,
    subtotal,
    discountAmount,
    grandTotal
  };
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errorId);
  if (message) {
    input.classList.add("is-invalid");
    err.textContent = message;
  } else {
    input.classList.remove("is-invalid");
    err.textContent = "";
  }
}

function validateRegistrationForm() {
  let isValid = true;

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const institution = document.getElementById("institution").value.trim();
  const qty = parseInt(document.getElementById("ticketQty").value, 10);
  const wsId = document.getElementById("workshopSelect").value;
  const agreeTerms = document.getElementById("agreeTerms").checked;

  const selectedWs = WORKSHOPS_DATA.find(w => w.id === wsId);
  const remaining = selectedWs ? getRemainingQuota(selectedWs) : 0;

  // 1. Validasi Nama Lengkap
  if (fullName.length < 3) {
    setFieldError("fullName", "errFullName", "Nama lengkap minimal 3 karakter.");
    isValid = false;
  } else {
    setFieldError("fullName", "errFullName", "");
  }

  // 2. Validasi Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setFieldError("email", "errEmail", "Format alamat email tidak valid (contoh: nama@email.com).");
    isValid = false;
  } else {
    setFieldError("email", "errEmail", "");
  }

  // 3. Validasi Nomor WhatsApp Indonesia
  const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{7,11}$/;
  if (!phoneRegex.test(phone)) {
    setFieldError("phone", "errPhone", "Masukkan nomor WhatsApp valid (diawali 08 atau +62, 10-14 digit).");
    isValid = false;
  } else {
    setFieldError("phone", "errPhone", "");
  }

  // 4. Validasi Instansi / Kampus
  if (institution.length < 2) {
    setFieldError("institution", "errInstitution", "Asal kampus / instansi wajib diisi.");
    isValid = false;
  } else {
    setFieldError("institution", "errInstitution", "");
  }

  // 5. Validasi Kuota & Jumlah Tiket
  if (isNaN(qty) || qty < 1 || qty > 5) {
    setFieldError("ticketQty", "errQty", "Jumlah tiket minimal 1 dan maksimal 5 per transaksi.");
    isValid = false;
  } else if (qty > remaining) {
    setFieldError("ticketQty", "errQty", `Kuota tersisa hanya ${remaining} kursi.`);
    isValid = false;
  } else {
    setFieldError("ticketQty", "errQty", "");
  }

  // 6. Validasi Checkbox Syarat & Ketentuan
  const errAgree = document.getElementById("errAgree");
  if (!agreeTerms) {
    errAgree.textContent = "Anda wajib menyetujui syarat & ketentuan workshop.";
    isValid = false;
  } else {
    errAgree.textContent = "";
  }

  return isValid;
}

function generateBookingCode() {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `CC-2026-${randomNum}`;
}

function handleTicketFormSubmit(event) {
  event.preventDefault();

  if (!validateRegistrationForm()) {
    showToast("Periksa kembali kolom formulir yang bertanda merah.", true);
    return;
  }

  const calc = calculateTicketPrice();

  // [KONSEP JS: OBJECT] Membuat objek data transaksi tiket baru
  const newTicketOrder = {
    bookingCode: generateBookingCode(),
    workshopId: calc.workshop.id,
    workshopTitle: calc.workshop.title,
    category: calc.workshop.category,
    schedule: `${calc.workshop.day} (${calc.workshop.time})`,
    room: calc.workshop.room,
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    institution: document.getElementById("institution").value.trim(),
    tierLabel: calc.tierLabel,
    quantity: calc.qty,
    totalPaid: calc.grandTotal,
    bookedAt: new Date().toLocaleString("id-ID")
  };

  const existingTickets = getSavedTickets();
  existingTickets.unshift(newTicketOrder);
  saveTicketsToStorage(existingTickets);

  showToast(`Pemesanan berhasil! Kode Booking: ${newTicketOrder.bookingCode}`);

  setTimeout(() => {
    window.location.href = "peserta.html";
  }, 1100);
}

// ==========================================================================
// [FITUR 5] HALAMAN E-TICKET & PESERTA (PESERTA.HTML)
// ==========================================================================
function generateVisualQrSvg(seedText) {
  // Membuat pola QR visual SVG deterministik dari kode booking
  let cells = "";
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 7; col++) {
      const charCode = seedText.charCodeAt((row * 7 + col) % seedText.length);
      const isCorner = (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2);
      if (isCorner || (charCode + row + col) % 2 === 0) {
        cells += `<rect x="${col * 10}" y="${row * 10}" width="8" height="8" rx="1.5" fill="#090714"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 70 70" width="74" height="74" aria-label="QR Code Tiket">${cells}</svg>`;
}

function renderMyTicketsPage(searchQuery = "") {
  const grid = document.getElementById("eticketListGrid");
  if (!grid) return;

  const tickets = getSavedTickets();
  const q = searchQuery.trim().toLowerCase();

  const filtered = tickets.filter(t =>
    t.bookingCode.toLowerCase().includes(q) ||
    t.fullName.toLowerCase().includes(q) ||
    t.workshopTitle.toLowerCase().includes(q)
  );

  // Update summary bar peserta
  const totalOrdersEl = document.getElementById("totalOrdersStat");
  const totalSeatsEl = document.getElementById("totalSeatsStat");
  const totalSpentEl = document.getElementById("totalSpentStat");

  if (totalOrdersEl) {
    let seats = 0;
    let spent = 0;
    tickets.forEach(t => {
      seats += Number(t.quantity);
      spent += Number(t.totalPaid);
    });
    totalOrdersEl.textContent = tickets.length + " Transaksi";
    totalSeatsEl.textContent = seats + " Tiket Aktif";
    totalSpentEl.textContent = formatRupiah(spent);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="glass-card" style="grid-column: 1 / -1; padding: 48px 24px; text-align: center;">
        <h3 style="margin-bottom: 10px;">Belum ada E-Ticket ditemukan</h3>
        <p style="color: var(--text-secondary); margin-bottom: 20px;">
          Silakan lakukan pendaftaran peserta dan pemesanan tiket workshop terlebih dahulu.
        </p>
        <a href="tiket.html" class="btn btn-rainbow">🎟️ Pesan Tiket Sekarang</a>
      </div>
    `;
    return;
  }

  let html = "";
  filtered.forEach(ticket => {
    html += `
      <article class="glass-rainbow eticket-card">
        <div class="eticket-top">
          <div>
            <span class="badge-glass" style="margin-bottom: 8px; display: inline-block;">${ticket.category}</span>
            <h3 style="font-size: 1.15rem;">${ticket.workshopTitle}</h3>
          </div>
          <span class="booking-code">${ticket.bookingCode}</span>
        </div>

        <div class="eticket-body">
          <div style="font-size: 0.88rem; display: grid; gap: 5px; color: var(--text-secondary);">
            <div>👤 <strong>${ticket.fullName}</strong> (${ticket.institution})</div>
            <div>📅 ${ticket.schedule}</div>
            <div>📍 ${ticket.room}</div>
            <div>🎫 ${ticket.tierLabel} — <strong>${ticket.quantity} Tiket</strong></div>
            <div>💳 Total Bayar: <strong style="color: #00f59b;">${formatRupiah(ticket.totalPaid)}</strong></div>
          </div>
          <div class="qr-box">
            ${generateVisualQrSvg(ticket.bookingCode)}
          </div>
        </div>

        <div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.14); display: flex; justify-content: space-between; align-items: center; gap: 10px;" class="no-print">
          <small style="color: var(--text-muted);">Dipesan: ${ticket.bookedAt}</small>
          <div style="display: flex; gap: 8px;">
            <button type="button" class="btn btn-glass btn-sm" onclick="window.print()">🖨️ Cetak</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="cancelTicketOrder('${ticket.bookingCode}')">Batalkan</button>
          </div>
        </div>
      </article>
    `;
  });

  grid.innerHTML = html;
}

function cancelTicketOrder(bookingCode) {
  const tickets = getSavedTickets();
  const updated = tickets.filter(t => t.bookingCode !== bookingCode);
  saveTicketsToStorage(updated);
  renderMyTicketsPage();
  showToast(`Tiket ${bookingCode} berhasil dibatalkan & kuota dikembalikan.`);
}

// ==========================================================================
// [KONSEP JQUERY] INISIALISASI INTERAKSI JQUERY & DOM READY
// ==========================================================================
$(document).ready(function () {
  updateNavbarBadges();
  updateHeroStats();
  renderWorkshopCatalog();
  renderSchedulePage();
  initTicketBookingPage();
  renderMyTicketsPage();

  // 1. jQuery Mobile Menu Toggle
  $("#mobileMenuBtn").on("click", function () {
    $("#primaryNavLinks").slideToggle(240);
  });

  // 2. jQuery Filter Kategori Workshop pada Beranda dengan efek transisi halus
  $(".js-cat-filter").on("click", function () {
    $(".js-cat-filter").removeClass("active");
    $(this).addClass("active");

    const category = $(this).data("category");
    const keyword = $("#workshopSearchInput").val() || "";

    $("#workshopCatalogGrid").fadeOut(150, function () {
      renderWorkshopCatalog(category, keyword);
      $(this).fadeIn(220);
    });
  });

  // 3. Pencarian Real-Time Workshop
  $("#workshopSearchInput").on("input", function () {
    const keyword = $(this).val();
    const activeCat = $(".js-cat-filter.active").data("category") || "Semua";
    renderWorkshopCatalog(activeCat, keyword);
  });

  // 4. jQuery Filter Hari pada Halaman Jadwal
  $(".js-day-filter").on("click", function () {
    $(".js-day-filter").removeClass("active");
    $(this).addClass("active");
    const dayVal = $(this).data("day");

    $("#scheduleTimelineList").fadeOut(150, function () {
      renderSchedulePage(dayVal);
      $(this).fadeIn(220);
    });
  });

  // 5. jQuery Modal keterangan Workshop
  $(document).on("click", ".js-open-syllabus", function () {
    const wsId = $(this).data("id");
    const ws = WORKSHOPS_DATA.find(item => item.id === wsId);
    if (!ws) return;

    $("#modalWsCategory").text(ws.category + " • " + ws.level);
    $("#modalWsTitle").text(ws.title);
    $("#modalWsMentor").text("Mentor: " + ws.mentor + " | " + ws.room);

    let listHtml = "";
    ws.syllabus.forEach((topic, idx) => {
      listHtml += `<li style="margin-bottom: 8px;"><strong>Modul ${idx + 1}:</strong> ${topic}</li>`;
    });
    $("#modalWsSyllabusList").html(listHtml);
    $("#modalBookLink").attr("href", "tiket.html?workshop=" + ws.id);

    $("#syllabusModal").css("display", "flex").hide().fadeIn(220);
  });

  $("#closeSyllabusModal, #syllabusModal").on("click", function (e) {
    if (e.target === this) {
      $("#syllabusModal").fadeOut(200);
    }
  });

  // 6. jQuery Accordion FAQ
  $(".faq-question").on("click", function () {
    const $answer = $(this).next(".faq-answer");
    const $icon = $(this).find(".faq-icon");

    $(".faq-answer").not($answer).slideUp(200);
    $(".faq-icon").not($icon).text("+");

    $answer.slideToggle(220);
    $icon.text($icon.text() === "+" ? "−" : "+");
  });

  // 7. Pencarian E-Ticket di Halaman Peserta
  $("#ticketSearchInput").on("input", function () {
    renderMyTicketsPage($(this).val());
  });
});
