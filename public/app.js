const GAS_EXEC_URL = 'https://script.google.com/macros/s/AKfycbywyPy9shmF3G19KMuxCY2YX6SqGL2qGvAtLhJtb__d-JGsb2i4UAZsR9_nmBudNvEM/exec';
const APP_PUBLIC_URL = 'https://ansor-jatimakmur.vercel.app';
const DEFAULT_LOGO_URL = 'https://ui-avatars.com/api/?name=AN&background=006837&color=d4af37&bold=true&size=128';
const NOTIF_HISTORY_KEY = 'ansor_jatimakmur_notif_history';

let loginRole = 'admin';
let currentUser = null;
let activeModule = 'home';
let activeAmaliyyah = 'tahlil';
let arabFontSize = 22;
let confirmCallback = null;
let isBusy = false;
let db = {
  logo: DEFAULT_LOGO_URL,
  adminUser: '',
  members: [],
  keuangan: [],
  rapat: [],
  pengumuman: [],
  rutinan: [],
  inventaris: [],
  surat_masuk: [],
  surat_keluar: [],
  surat_tugas: [],
  notif_riwayat: loadNotifHistory()
};

const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

function loadNotifHistory() {
  try {
    const raw = localStorage.getItem(NOTIF_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveNotifHistory(list) {
  try {
    localStorage.setItem(NOTIF_HISTORY_KEY, JSON.stringify((list || []).slice(0, 30)));
  } catch (_) {}
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toArabicNum(val) {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(val).replace(/[0-9]/g, d => digits[Number(d)]);
}

const showLoad = (show, txt = 'Memuat data...') => {
  isBusy = Boolean(show);
  document.getElementById('loaderText').innerText = txt;
  document.getElementById('loader').classList.toggle('hidden', !show);
};

function getNamaHariIndonesia(tglStr) {
  if (!tglStr) return '-';
  const hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const parts = String(tglStr).split('-');
  if (parts.length !== 3) return '-';
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return hari[dateObj.getDay()] || '-';
}

function formatDateBox(tglStr) {
  const bulan = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
  const parts = String(tglStr || '').split('-');
  if (parts.length !== 3) return { mon: 'TGL', day: '--' };
  const m = bulan[Number(parts[1]) - 1] || 'TGL';
  const d = parts[2] || '--';
  return { mon: m, day: d };
}

// --- GOOGLE APPS SCRIPT REAL-TIME API CLIENT ---
async function callGasApi(action, payload = {}, method = 'POST') {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 25000);

  try {
    let resp;
    if (method === 'GET') {
      const qs = new URLSearchParams({ action, ...payload }).toString();
      resp = await fetch(`${GAS_EXEC_URL}?${qs}`, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal
      });
    } else {
      // Gunakan text/plain agar browser tidak mengirim preflight OPTIONS ke Google Apps Script
      resp = await fetch(GAS_EXEC_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, ...payload }),
        redirect: 'follow',
        signal: controller.signal
      });
    }

    const rawText = await resp.text();
    let data;
    try {
      data = JSON.parse(rawText);
    } catch (_) {
      throw new Error('Respon server bukan JSON valid. Pastikan Code.gs sudah di-deploy ulang dengan doGet/doPost JSON.');
    }

    if (!resp.ok) {
      throw new Error(data.message || `HTTP ${resp.status}`);
    }
    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Waktu koneksi ke Google Spreadsheet habis (timeout 25 detik). Silakan coba lagi.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

// --- ONESIGNAL PUSH NOTIFICATION HELPERS ---
function isNotifGranted() {
  try {
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') return true;
  } catch (_) {}
  return false;
}

function syncNotifBanner() {
  const dot = document.getElementById('notifDot');
  const btn = document.getElementById('btnHeaderNotif');
  if (!dot || !btn) return;
  const active = isNotifGranted();
  dot.classList.toggle('hidden', !active);
  btn.title = active ? 'Notifikasi Aktif' : 'Aktifkan Notifikasi';
}

function triggerOneSignalPrompt() {
  if (isNotifGranted()) {
    showAlert('Notifikasi sudah aktif di perangkat ini.', 'success', 'Notifikasi Aktif');
    return;
  }

  window.OneSignalDeferred = window.OneSignalDeferred || [];
  let handledBySdk = false;

  OneSignalDeferred.push(async function(OneSignal) {
    handledBySdk = true;
    try {
      if (OneSignal.Slidedown && typeof OneSignal.Slidedown.promptPush === 'function') {
        await OneSignal.Slidedown.promptPush();
      } else if (OneSignal.Notifications && typeof OneSignal.Notifications.requestPermission === 'function') {
        await OneSignal.Notifications.requestPermission();
      }
      syncNotifBanner();
    } catch (err) {
      if (typeof Notification !== 'undefined' && Notification.requestPermission) {
        await Notification.requestPermission();
        syncNotifBanner();
      } else {
        showAlert('Gagal memicu izin notifikasi: ' + (err.message || err), 'error');
      }
    }
  });

  setTimeout(async () => {
    if (!handledBySdk && typeof Notification !== 'undefined' && Notification.requestPermission) {
      await Notification.requestPermission();
      syncNotifBanner();
    }
  }, 600);
}

async function kirimPushNotifikasi(title, message) {
  if (isBusy) return;
  const cleanTitle = String(title || 'Pengumuman ANSOR JATIMAKMUR').trim();
  const cleanMsg = String(message || '').trim();
  if (!cleanMsg) {
    alert('Isi pesan notifikasi tidak boleh kosong.');
    return;
  }

  showLoad(true, 'Mengirim Push Notification...');
  const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');
  let status = 'Gagal';
  let detail = '';

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const resp = await fetch('/api/send-notification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: cleanTitle,
        message: cleanMsg,
        url: APP_PUBLIC_URL
      }),
      signal: controller.signal
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && data.success) {
      status = 'Terkirim';
      detail = data.recipients != null
        ? `Terkirim ke ${data.recipients} perangkat`
        : 'Berhasil dikirim via OneSignal';
    } else {
      status = 'Gagal';
      detail = data.message || `HTTP ${resp.status}`;
    }
  } catch (err) {
    status = 'Gagal';
    detail = err.name === 'AbortError'
      ? 'Waktu koneksi habis (timeout 15 detik). Silakan coba lagi.'
      : 'API /api/send-notification hanya aktif saat dijalankan di Vercel atau vercel dev (' + (err.message || 'Network error') + ')';
  } finally {
    clearTimeout(timeoutId);
  }

  db.notif_riwayat = db.notif_riwayat || [];
  db.notif_riwayat.unshift({
    ID: 'NOTIF-' + Date.now(),
    Waktu: nowStr,
    Judul: cleanTitle,
    Pesan: cleanMsg,
    Status: status,
    Detail: detail
  });
  saveNotifHistory(db.notif_riwayat);

  showLoad(false);
  renderActiveView();
  if (status === 'Terkirim') {
    showAlert(`Notifikasi berhasil dikirim! (${detail})`, 'success', 'Notifikasi Terkirim');
  } else {
    showAlert(`Pengiriman notifikasi gagal: ${detail}`, 'error', 'Gagal Kirim');
  }
}

function handlePushFormSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('pushTitleInput').value;
  const msg = document.getElementById('pushMsgInput').value;
  kirimPushNotifikasi(title, msg);
}

function kirimNotifAcara(mod, id) {
  const list = db[mod] || [];
  const item = list.find(x => x.ID === id);
  if (!item) return;

  if (mod === 'pengumuman') {
    kirimPushNotifikasi('Pengumuman: ' + item.Judul, item.Isi);
    return;
  }

  const prefix = mod === 'rutinan' ? 'Jadwal Rutinan' : 'Info Rapat';
  const hariStr = item.Hari || getNamaHariIndonesia(item.Tanggal);
  const title = `${prefix}: ${item.Judul}`;
  const msg = `${hariStr}, ${item.Tanggal} pukul ${item.Waktu} di ${item.Tempat}`;
  kirimPushNotifikasi(title, msg);
}

// --- CUSTOM MODAL POP-UP ---
function showAlert(msg, type = 'success', title = '') {
  const iconEl = document.getElementById('dialogIcon');
  iconEl.className = 'dialog-icon ' + type;
  iconEl.innerHTML = type === 'error'
    ? '<i class="fa-solid fa-circle-xmark"></i>'
    : '<i class="fa-solid fa-circle-check"></i>';
  document.getElementById('dialogTitle').innerText = title || (type === 'error' ? 'Perhatian' : 'Informasi');
  document.getElementById('dialogMsg').innerText = String(msg);
  document.getElementById('dialogActions').innerHTML =
    '<button class="dialog-btn dialog-btn-ok" onclick="closeDialog()">Oke</button>';
  document.getElementById('customDialog').classList.remove('hidden');
}

window.alert = function(message) {
  const teks = String(message || '');
  const isError = /salah|gagal|error|tidak ditemukan|tidak valid|kosong|belum|habis|timeout/i.test(teks);
  showAlert(teks, isError ? 'error' : 'success', isError ? 'Perhatian' : 'Informasi');
};

function showConfirm(msg, onYes) {
  confirmCallback = onYes;
  const iconEl = document.getElementById('dialogIcon');
  iconEl.className = 'dialog-icon confirm';
  iconEl.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
  document.getElementById('dialogTitle').innerText = 'Konfirmasi';
  document.getElementById('dialogMsg').innerText = msg;
  document.getElementById('dialogActions').innerHTML = `
    <button class="dialog-btn dialog-btn-cancel" onclick="closeDialog()">Batal</button>
    <button class="dialog-btn dialog-btn-danger" onclick="executeConfirm()">Ya, Lanjutkan</button>`;
  document.getElementById('customDialog').classList.remove('hidden');
}

function executeConfirm() {
  const cb = confirmCallback;
  closeDialog();
  if (typeof cb === 'function') cb();
}

function closeDialog() {
  confirmCallback = null;
  document.getElementById('customDialog').classList.add('hidden');
}

window.onload = async () => {
  document.getElementById('loginLogo').src = DEFAULT_LOGO_URL;
  document.getElementById('headerLogo').src = DEFAULT_LOGO_URL;
  syncNotifBanner();

  try {
    const cfg = await callGasApi('getPublicConfig', {}, 'GET');
    if (cfg && cfg.logo) {
      db.logo = cfg.logo;
      document.getElementById('loginLogo').src = cfg.logo;
      document.getElementById('headerLogo').src = cfg.logo;
    }
  } catch (err) {
    console.warn('Gagal memuat konfigurasi logo awal:', err.message || err);
  }
};

function switchRole(r) {
  loginRole = r;
  document.getElementById('tabAdmin').classList.toggle('active', r === 'admin');
  document.getElementById('tabMember').classList.toggle('active', r === 'member');
  document.getElementById('lblUser').innerText = r === 'admin' ? 'Username Admin' : 'Username Member';
}

async function handleLogin(e) {
  e.preventDefault();
  if (isBusy) return;
  const u = document.getElementById('inUser').value.trim();
  const p = document.getElementById('inPass').value.trim();
  showLoad(true, 'Memverifikasi akun...');

  try {
    const res = await callGasApi('loginUser', { role: loginRole, username: u, password: p });
    if (res && res.success && res.user) {
      currentUser = res.user;
      await refreshData(true);
    } else {
      showLoad(false);
      alert((res && res.message) || 'Username atau Password salah!');
    }
  } catch (err) {
    showLoad(false);
    alert('Gagal terhubung ke server: ' + (err.message || err));
  }
}

async function refreshData(firstEnter = false) {
  if (!currentUser) return;
  showLoad(true, 'Menyinkronkan Spreadsheet...');

  try {
    const res = await callGasApi('getAllData', { role: currentUser.role });
    db = {
      logo: (res && res.logo) || DEFAULT_LOGO_URL,
      adminUser: (res && res.adminUser) || '',
      members: (res && Array.isArray(res.members)) ? res.members : [],
      keuangan: (res && Array.isArray(res.keuangan)) ? res.keuangan : [],
      rapat: (res && Array.isArray(res.rapat)) ? res.rapat : [],
      pengumuman: (res && Array.isArray(res.pengumuman)) ? res.pengumuman : [],
      rutinan: (res && Array.isArray(res.rutinan)) ? res.rutinan : [],
      inventaris: (res && Array.isArray(res.inventaris)) ? res.inventaris : [],
      surat_masuk: (res && Array.isArray(res.surat_masuk)) ? res.surat_masuk : [],
      surat_keluar: (res && Array.isArray(res.surat_keluar)) ? res.surat_keluar : [],
      surat_tugas: (res && Array.isArray(res.surat_tugas)) ? res.surat_tugas : [],
      notif_riwayat: db.notif_riwayat || loadNotifHistory()
    };

    document.getElementById('loginLogo').src = db.logo;
    document.getElementById('headerLogo').src = db.logo;

    if (firstEnter) {
      document.getElementById('loginScreen').classList.add('hidden');
      document.getElementById('appScreen').classList.remove('hidden');
      document.getElementById('userBadge').innerText = `${currentUser.name} • ${currentUser.role.toUpperCase()}`;
      document.querySelectorAll('.admin-only').forEach(el => {
        el.classList.toggle('hidden', currentUser.role !== 'admin');
      });
      syncNotifBanner();
      goHome();
    } else {
      updateSaldo();
      renderActiveView();
    }
    showLoad(false);
  } catch (err) {
    showLoad(false);
    alert('Gagal memuat data dari Spreadsheet: ' + (err.message || err));
  }
}

function logout() {
  currentUser = null;
  document.getElementById('appScreen').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('inPass').value = '';
}

function toggleDark() {
  document.body.classList.toggle('dark-mode');
}

function updateSaldo() {
  const masuk = db.keuangan.filter(x => x.Jenis === 'Pemasukan').reduce((a, b) => a + Number(b.Nominal || 0), 0);
  const keluar = db.keuangan.filter(x => x.Jenis === 'Pengeluaran').reduce((a, b) => a + Number(b.Nominal || 0), 0);
  document.getElementById('homeMasuk').innerText = rp(masuk);
  document.getElementById('homeKeluar').innerText = rp(keluar);
  document.getElementById('homeSaldo').innerText = rp(masuk - keluar);
}

function updateBottomNav(mod) {
  document.querySelectorAll('.bottom-nav .nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === mod);
  });
}

function goHome() {
  activeModule = 'home';
  const searchEl = document.getElementById('searchInput');
  if (searchEl) searchEl.value = '';
  document.getElementById('viewHome').classList.remove('hidden');
  document.getElementById('viewModule').classList.add('hidden');
  updateBottomNav('home');
  updateSaldo();
  syncNotifBanner();
}

function openModule(mod) {
  if (!currentUser) return;
  const titles = {
    keuangan: 'Laporan Keuangan',
    rapat: 'Info Rapat',
    pengumuman: 'Pengumuman Ranting',
    rutinan: 'Jadwal Rutinan',
    amaliyyah: 'Amaliyyah NU',
    inventaris: 'Inventaris Ranting',
    member: 'Manajemen Member',
    surat_masuk: 'Surat Masuk',
    surat_keluar: 'Surat Keluar',
    surat_tugas: 'Surat Tugas',
    pengaturan: 'Pengaturan Admin'
  };
  if (!titles[mod]) return;
  activeModule = mod;
  const searchEl = document.getElementById('searchInput');
  if (searchEl) searchEl.value = '';
  document.getElementById('viewHome').classList.add('hidden');
  document.getElementById('viewModule').classList.remove('hidden');
  document.getElementById('modTitle').innerText = titles[mod];
  const hideAdd = ['pengaturan', 'amaliyyah'].includes(mod) || currentUser.role !== 'admin';
  document.getElementById('btnAddData').classList.toggle('hidden', hideAdd);
  updateBottomNav(mod);
  renderActiveView();
}

function setAmaliyyah(tab) {
  activeAmaliyyah = tab;
  renderActiveView();
}

function changeArabFont(delta) {
  arabFontSize = Math.min(34, Math.max(16, arabFontSize + delta));
  renderActiveView();
}

function renderAmaliyyahView(box, q) {
  const tabs = [
    { key: 'tahlil', label: 'Tahlil', sub: '٢٧ فقرة' },
    { key: 'yasin', label: 'Yasin', sub: '٨٣ آية' },
    { key: 'nariyyah', label: 'Nariyyah', sub: 'صلاة كاملة' },
    { key: 'asmaul_husna', label: 'Asmaul Husna', sub: '٩٩ اسماً' }
  ];
  const currentTab = tabs.find(t => t.key === activeAmaliyyah) || tabs[0];
  const current = AMALIYYAH_DATA[activeAmaliyyah] || AMALIYYAH_DATA.tahlil;
  const filteredItems = current.items.filter(t => !q || t.toLowerCase().includes(q));

  box.innerHTML = `
    <div class="amaliyyah-tabs">
      ${tabs.map(t => `<button type="button" class="amaliyyah-tab ${activeAmaliyyah === t.key ? 'active' : ''}" onclick="setAmaliyyah('${t.key}')">${t.label}</button>`).join('')}
    </div>
    <div class="arab-toolbar">
      <span style="font-size:0.78rem;color:var(--text-muted);font-weight:700;">الخط العربي • ${toArabicNum(arabFontSize)}</span>
      <div class="arab-size-group">
        <button type="button" class="btn-size" onclick="changeArabFont(-2)">أ-</button>
        <button type="button" class="btn-size" onclick="changeArabFont(2)">أ+</button>
      </div>
    </div>
    <div class="arab-card">
      <div class="arab-header">
        <div class="arab-title">${current.title}</div>
        <div class="arab-subtitle">${currentTab.sub}</div>
      </div>
      <div class="arab-list">
        ${filteredItems.length
          ? filteredItems.map((line, idx) => `
            <div class="arab-item" style="font-size:${arabFontSize}px;">
              <span class="arab-item-num">${toArabicNum(idx + 1)}</span>${line}
            </div>`).join('')
          : '<div style="text-align:center;padding:18px;color:var(--text-muted);direction:ltr;">Bacaan tidak ditemukan.</div>'}
      </div>
    </div>`;
}

function renderPushComposer(mod) {
  const cfg = {
    rapat: {
      title: 'Kirim Notifikasi Rapat (OneSignal)',
      pTitle: 'Contoh: Undangan Rapat Pengurus',
      pMsg: 'Tulis info waktu & tempat rapat...'
    },
    pengumuman: {
      title: 'Kirim Notifikasi Pengumuman (OneSignal)',
      pTitle: 'Contoh: Pengumuman Penting Ranting',
      pMsg: 'Tulis isi pengumuman untuk seluruh anggota...'
    },
    rutinan: {
      title: 'Kirim Notifikasi Jadwal Rutinan (OneSignal)',
      pTitle: 'Contoh: Pengingat Rutinan Rijalul Ansor',
      pMsg: 'Tulis ajakan atau jadwal rutinan...'
    }
  }[mod];

  return `
    <div class="push-composer-card">
      <div class="push-composer-head">
        <div class="push-composer-icon"><i class="fa-solid fa-bell"></i></div>
        <div>
          <div class="data-title" style="margin-bottom:2px;">${cfg.title}</div>
          <div class="data-meta">Notifikasi dikirim ke semua anggota via <code>/api/send-notification</code>.</div>
        </div>
      </div>
      <form onsubmit="handlePushFormSubmit(event)">
        <div class="form-group"><label>Judul Notifikasi</label><input id="pushTitleInput" class="form-control" placeholder="${cfg.pTitle}" required></div>
        <div class="form-group"><label>Isi Pesan</label><textarea id="pushMsgInput" rows="3" class="form-control" placeholder="${cfg.pMsg}" required></textarea></div>
        <button class="btn-primary" type="submit"><i class="fa-solid fa-paper-plane"></i> Kirim Push Notification</button>
      </form>
    </div>`;
}

function renderHighlightCard(mod, list) {
  if (mod === 'keuangan') {
    const masuk = list.filter(x => x.Jenis === 'Pemasukan').reduce((a, b) => a + Number(b.Nominal || 0), 0);
    const keluar = list.filter(x => x.Jenis === 'Pengeluaran').reduce((a, b) => a + Number(b.Nominal || 0), 0);
    return `
      <div class="event-highlight">
        <div class="event-highlight-label"><i class="fa-solid fa-wallet"></i> Ringkasan Kas Ranting</div>
        <div class="event-highlight-title">${rp(masuk - keluar)}</div>
        <div class="event-highlight-meta">
          <span><i class="fa-solid fa-arrow-down"></i> Masuk: ${rp(masuk)}</span>
          <span><i class="fa-solid fa-arrow-up"></i> Keluar: ${rp(keluar)}</span>
        </div>
      </div>`;
  }

  if (mod === 'inventaris') {
    const baik = list.filter(x => x.Kondisi === 'Baik').length;
    return `
      <div class="event-highlight">
        <div class="event-highlight-label"><i class="fa-solid fa-boxes-stacked"></i> Rekap Inventaris</div>
        <div class="event-highlight-title">${list.length} Jenis Barang Terdata</div>
        <div class="event-highlight-meta">
          <span><i class="fa-solid fa-circle-check"></i> Kondisi Baik: ${baik}</span>
          <span><i class="fa-solid fa-wrench"></i> Perlu Perhatian: ${list.length - baik}</span>
        </div>
      </div>`;
  }

  if (mod === 'member') {
    return `
      <div class="event-highlight">
        <div class="event-highlight-label"><i class="fa-solid fa-users"></i> Keanggotaan Ranting</div>
        <div class="event-highlight-title">${list.length} Akun Member Aktif</div>
        <div class="event-highlight-meta">
          <span><i class="fa-solid fa-shield-halved"></i> GP Ansor Jatimakmur</span>
        </div>
      </div>`;
  }

  if (mod === 'surat_masuk' || mod === 'surat_keluar' || mod === 'surat_tugas') {
    const labelMap = { surat_masuk: 'Surat Masuk', surat_keluar: 'Surat Keluar', surat_tugas: 'Surat Tugas' };
    return `
      <div class="event-highlight">
        <div class="event-highlight-label"><i class="fa-solid fa-envelope-open-text"></i> Arsip ${labelMap[mod]}</div>
        <div class="event-highlight-title">${list.length} Dokumen Tersimpan</div>
        <div class="event-highlight-meta">
          <span><i class="fa-regular fa-clock"></i> Terbaru: ${list[0] ? escapeHtml(list[0].Tanggal) : '-'}</span>
        </div>
      </div>`;
  }

  if (!list.length) return '';
  const first = list[0];

  if (mod === 'pengumuman') {
    return `
      <div class="event-highlight">
        <div class="event-highlight-label"><i class="fa-solid fa-bullhorn"></i> Pengumuman Terbaru</div>
        <div class="event-highlight-title">${escapeHtml(first.Judul)}</div>
        <div class="event-highlight-meta">
          <span><i class="fa-regular fa-calendar"></i> ${escapeHtml(first.Tanggal)}</span>
          <span><i class="fa-solid fa-tag"></i> ${escapeHtml(first.Kategori || 'Umum')}</span>
        </div>
      </div>`;
  }

  const hariStr = first.Hari || getNamaHariIndonesia(first.Tanggal);
  return `
    <div class="event-highlight">
      <div class="event-highlight-label"><i class="fa-solid fa-star"></i> ${mod === 'rutinan' ? 'Rutinan Terdekat' : 'Agenda Rapat Terdekat'}</div>
      <div class="event-highlight-title">${escapeHtml(first.Judul)}</div>
      <div class="event-highlight-meta">
        <span><i class="fa-regular fa-calendar"></i> ${escapeHtml(hariStr)}, ${escapeHtml(first.Tanggal)}</span>
        <span><i class="fa-regular fa-clock"></i> ${escapeHtml(first.Waktu)}</span>
        <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(first.Tempat)}</span>
      </div>
    </div>`;
}

function renderActiveView() {
  if (activeModule === 'home') return;
  const q = document.getElementById('searchInput').value.toLowerCase();
  const box = document.getElementById('modContent');
  const isAdmin = currentUser && currentUser.role === 'admin';
  const delBtn = (mod, id) => isAdmin
    ? `<button class="btn-del" onclick="hapusItem('${mod}', '${escapeHtml(id)}')"><i class="fa-solid fa-trash"></i></button>`
    : '';

  if (activeModule === 'amaliyyah') {
    renderAmaliyyahView(box, q);
    return;
  }

  if (activeModule === 'pengaturan') {
    box.innerHTML = `
      <div class="data-card">
        <div class="data-title">Upload Logo Aplikasi (HP / Laptop)</div>
        <div class="size-guide-box">
          <b>Panduan Ukuran Logo Ideal:</b><br>
          • Rasio: <b>1:1 (Persegi)</b><br>
          • Contoh ukuran: <b>512 × 512 px</b> (minimal <b>180 × 180 px</b>)<br>
          • Format: PNG transparan atau JPG latar solid
        </div>
        <img src="${escapeHtml(db.logo)}" class="media-preview-logo" alt="Preview Logo">
        <input type="file" accept="image/*" class="form-control" onchange="prosesUploadLogo(event)">
      </div>
      <div class="data-card">
        <div class="data-title">Ganti Username & Password Admin</div>
        <form onsubmit="simpanKredensialAdmin(event)" style="margin-top:10px;">
          <div class="form-group"><label>Username Baru</label><input id="newAdminU" class="form-control" value="${escapeHtml(db.adminUser)}" required></div>
          <div class="form-group"><label>Password Baru</label><input id="newAdminP" type="password" class="form-control" placeholder="Masukkan password baru" required></div>
          <button class="btn-primary" type="submit">Simpan Perubahan</button>
        </form>
      </div>`;
    return;
  }

  const keyDb = activeModule === 'member' ? 'members' : activeModule;
  const list = (db[keyDb] || []).filter(item => JSON.stringify(item).toLowerCase().includes(q));

  const isNotifMod = ['rapat', 'pengumuman', 'rutinan'].includes(activeModule);
  const highlightHtml = renderHighlightCard(activeModule, list);
  const pushHeaderHtml = isNotifMod && isAdmin ? renderPushComposer(activeModule) : '';

  let pushHistoryHtml = '';
  if (isNotifMod && isAdmin && (db.notif_riwayat || []).length) {
    pushHistoryHtml = `
      <div class="section-tag"><i class="fa-solid fa-clock-rotate-left"></i> Riwayat Push Notification</div>
      ${db.notif_riwayat.map(n => `
        <div class="event-card">
          <div class="event-date-box">
            <span class="event-date-month">PUSH</span>
            <span class="event-date-day" style="font-size:1rem;"><i class="fa-solid fa-bell"></i></span>
          </div>
          <div class="event-body">
            <span class="badge ${n.Status === 'Terkirim' ? 'badge-in' : 'badge-out'}">${escapeHtml(n.Status)}</span>
            <div class="event-title">${escapeHtml(n.Judul)}</div>
            <div class="event-desc">${escapeHtml(n.Pesan)}</div>
            <div class="event-meta-row">
              <span class="event-meta-chip"><i class="fa-regular fa-clock"></i> ${escapeHtml(n.Waktu)}</span>
              <span class="event-meta-chip">${escapeHtml(n.Detail)}</span>
            </div>
          </div>
        </div>`).join('')}`;
  }

  if (!list.length) {
    box.innerHTML = highlightHtml + pushHeaderHtml + '<div class="data-card" style="text-align:center;color:var(--text-muted);">Belum ada data tersimpan.</div>' + pushHistoryHtml;
    return;
  }

  const cardsHtml = list.map(item => {
    if (activeModule === 'keuangan') {
      const dt = formatDateBox(item.Tanggal);
      const isIn = item.Jenis === 'Pemasukan';
      return `
      <div class="event-card">${delBtn('keuangan', item.ID)}
        <div class="event-date-box">
          <span class="event-date-month">${dt.mon}</span>
          <span class="event-date-day">${dt.day}</span>
        </div>
        <div class="event-body">
          <span class="badge ${isIn ? 'badge-in' : 'badge-out'}">${escapeHtml(item.Jenis)}</span>
          <div class="event-title">${rp(item.Nominal)}</div>
          <div class="event-desc">${escapeHtml(item.Keterangan)}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-regular fa-calendar"></i> ${escapeHtml(item.Tanggal)}</span>
          </div>
        </div>
      </div>`;
    }

    if (activeModule === 'rapat' || activeModule === 'rutinan') {
      const dt = formatDateBox(item.Tanggal);
      const hariStr = item.Hari || getNamaHariIndonesia(item.Tanggal);
      const btnLabel = activeModule === 'rutinan' ? 'Kirim Notif Rutinan Ini' : 'Kirim Notif Rapat Ini';
      return `
      <div class="event-card">${delBtn(activeModule, item.ID)}
        <div class="event-date-box">
          <span class="event-date-month">${dt.mon}</span>
          <span class="event-date-day">${dt.day}</span>
        </div>
        <div class="event-body">
          <span class="event-day-pill">${escapeHtml(hariStr)}, ${escapeHtml(item.Tanggal)}</span>
          <div class="event-title">${escapeHtml(item.Judul)}</div>
          ${item.Deskripsi ? `<div class="event-desc">${escapeHtml(item.Deskripsi)}</div>` : ''}
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-regular fa-clock"></i> ${escapeHtml(item.Waktu)}</span>
            <span class="event-meta-chip"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(item.Tempat)}</span>
          </div>
          ${isAdmin ? `<button type="button" class="btn-send-notif-card" onclick="kirimNotifAcara('${activeModule}', '${escapeHtml(item.ID)}')"><i class="fa-solid fa-bell"></i> ${btnLabel}</button>` : ''}
        </div>
      </div>`;
    }

    if (activeModule === 'pengumuman') {
      const dt = formatDateBox(item.Tanggal);
      const katClass = item.Kategori === 'Penting' ? 'badge-out' : 'badge-nu';
      return `
      <div class="event-card">${delBtn('pengumuman', item.ID)}
        <div class="event-date-box">
          <span class="event-date-month">${dt.mon}</span>
          <span class="event-date-day">${dt.day}</span>
        </div>
        <div class="event-body">
          <span class="badge ${katClass}">${escapeHtml(item.Kategori || 'Umum')}</span>
          <div class="event-title">${escapeHtml(item.Judul)}</div>
          <div class="event-desc">${escapeHtml(item.Isi)}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-regular fa-calendar"></i> ${escapeHtml(item.Tanggal)}</span>
          </div>
          ${isAdmin ? `<button type="button" class="btn-send-notif-card" onclick="kirimNotifAcara('pengumuman', '${escapeHtml(item.ID)}')"><i class="fa-solid fa-bell"></i> Kirim Notif Pengumuman Ini</button>` : ''}
        </div>
      </div>`;
    }

    if (activeModule === 'inventaris') {
      const condClass = item.Kondisi === 'Baik' ? 'badge-in' : item.Kondisi === 'Rusak Ringan' ? 'badge-warn' : 'badge-out';
      return `
      <div class="event-card">${delBtn('inventaris', item.ID)}
        <div class="event-date-box">
          <span class="event-date-month">ASET</span>
          <span class="event-date-day" style="font-size:1.1rem;"><i class="fa-solid fa-box"></i></span>
        </div>
        <div class="event-body">
          <span class="badge ${condClass}">${escapeHtml(item.Kondisi)}</span>
          <span class="badge badge-nu">${escapeHtml(item.Jumlah)}</span>
          <div class="event-title">${escapeHtml(item.Nama)}</div>
          ${item.Keterangan ? `<div class="event-desc">${escapeHtml(item.Keterangan)}</div>` : ''}
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(item.Lokasi)}</span>
          </div>
        </div>
      </div>`;
    }

    if (activeModule === 'member') {
      return `
      <div class="event-card">${delBtn('member', item.ID)}
        <div class="event-date-box">
          <span class="event-date-month">MBR</span>
          <span class="event-date-day" style="font-size:1.1rem;"><i class="fa-solid fa-user"></i></span>
        </div>
        <div class="event-body">
          <span class="badge badge-nu">@${escapeHtml(item.Username)}</span>
          <div class="event-title">${escapeHtml(item.Nama)}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-solid fa-key"></i> ${escapeHtml(item.Password)}</span>
          </div>
        </div>
      </div>`;
    }

    const dt = formatDateBox(item.Tanggal);
    return `
      <div class="event-card">${delBtn(activeModule, item.ID)}
        <div class="event-date-box">
          <span class="event-date-month">${dt.mon}</span>
          <span class="event-date-day">${dt.day}</span>
        </div>
        <div class="event-body">
          <span class="badge badge-nu">${escapeHtml(item.Nomor)}</span>
          <div class="event-title">${escapeHtml(item.Perihal || item.Tugas)}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-solid fa-user-tag"></i> ${escapeHtml(item.Pengirim || item.Tujuan || item.Petugas)}</span>
            <span class="event-meta-chip"><i class="fa-regular fa-calendar"></i> ${escapeHtml(item.Tanggal)}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  box.innerHTML = highlightHtml + pushHeaderHtml + cardsHtml + pushHistoryHtml;
}

function openFormModal() {
  const f = document.getElementById('dynamicForm');
  const m = activeModule;
  document.getElementById('modalTitle').innerText = 'Tambah ' + document.getElementById('modTitle').innerText;

  if (m === 'keuangan') f.innerHTML = `
    <div class="form-group"><label>Jenis</label><select id="f1" class="form-control"><option>Pemasukan</option><option>Pengeluaran</option></select></div>
    <div class="form-group"><label>Nominal (Rp)</label><input id="f2" type="number" class="form-control" required></div>
    <div class="form-group"><label>Keterangan</label><input id="f3" class="form-control" required></div>
    <div class="form-group"><label>Tanggal</label><input id="f4" type="date" class="form-control" required></div>
    <button class="btn-primary">Simpan Data</button>`;
  else if (m === 'rapat') f.innerHTML = `
    <div class="form-group"><label>Judul Rapat</label><input id="f1" class="form-control" required></div>
    <div class="form-group"><label>Tanggal (Hari Otomatis)</label><input id="f2" type="date" class="form-control" required></div>
    <div class="form-group"><label>Waktu</label><input id="f3" class="form-control" placeholder="19:30 WIB" required></div>
    <div class="form-group"><label>Tempat Rapat</label><input id="f4" class="form-control" required></div>
    <button class="btn-primary">Simpan Rapat</button>`;
  else if (m === 'pengumuman') f.innerHTML = `
    <div class="form-group"><label>Judul Pengumuman</label><input id="f1" class="form-control" placeholder="Contoh: Jadwal Kerja Bakti" required></div>
    <div class="form-group"><label>Kategori</label><select id="f2" class="form-control"><option>Penting</option><option>Umum</option></select></div>
    <div class="form-group"><label>Isi Pengumuman</label><textarea id="f3" rows="3" class="form-control" required></textarea></div>
    <div class="form-group"><label>Tanggal</label><input id="f4" type="date" class="form-control" required></div>
    <button class="btn-primary">Simpan Pengumuman</button>`;
  else if (m === 'rutinan') f.innerHTML = `
    <div class="form-group"><label>Judul Rutinan</label><input id="f1" class="form-control" required></div>
    <div class="form-group"><label>Deskripsi</label><textarea id="f2" class="form-control" required></textarea></div>
    <div class="form-group"><label>Tempat</label><input id="f3" class="form-control" required></div>
    <div class="form-group"><label>Tanggal</label><input id="f4" type="date" class="form-control" required></div>
    <div class="form-group"><label>Waktu</label><input id="f5" class="form-control" placeholder="20:00 WIB" required></div>
    <button class="btn-primary">Simpan Rutinan</button>`;
  else if (m === 'inventaris') f.innerHTML = `
    <div class="form-group"><label>Nama Barang</label><input id="f1" class="form-control" placeholder="Contoh: Tenda Posko" required></div>
    <div class="form-group"><label>Jumlah / Satuan</label><input id="f2" class="form-control" placeholder="Contoh: 2 Unit" required></div>
    <div class="form-group"><label>Kondisi</label><select id="f3" class="form-control"><option>Baik</option><option>Rusak Ringan</option><option>Rusak Berat</option></select></div>
    <div class="form-group"><label>Lokasi Penyimpanan</label><input id="f4" class="form-control" placeholder="Sekretariat Ranting" required></div>
    <div class="form-group"><label>Keterangan</label><input id="f5" class="form-control" placeholder="Opsional"></div>
    <button class="btn-primary">Simpan Inventaris</button>`;
  else if (m === 'member') f.innerHTML = `
    <div class="form-group"><label>Nama Member (Username & Pass Otomatis)</label><input id="f1" class="form-control" placeholder="Contoh: Slamet Riyadi" required></div>
    <button class="btn-primary">Buat Akun Member</button>`;
  else f.innerHTML = `
    <div class="form-group"><label>Nomor Surat</label><input id="f1" class="form-control" required></div>
    <div class="form-group"><label>${m === 'surat_tugas' ? 'Tugas' : 'Perihal'}</label><input id="f2" class="form-control" required></div>
    <div class="form-group"><label>${m === 'surat_masuk' ? 'Pengirim' : m === 'surat_keluar' ? 'Tujuan' : 'Nama Petugas'}</label><input id="f3" class="form-control" required></div>
    <div class="form-group"><label>Tanggal</label><input id="f4" type="date" class="form-control" required></div>
    <button class="btn-primary">Simpan Surat</button>`;

  document.getElementById('formModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('formModal').classList.add('hidden');
}

async function submitData(e) {
  e.preventDefault();
  if (isBusy) return;
  const m = activeModule;
  const v = i => document.getElementById('f' + i)?.value;

  let payload = {};
  if (m === 'keuangan') payload = { jenis: v(1), nominal: Number(v(2)), ket: v(3), tgl: v(4) };
  else if (m === 'rapat') payload = { judul: v(1), tgl: v(2), waktu: v(3), tempat: v(4) };
  else if (m === 'pengumuman') payload = { judul: v(1), kategori: v(2), isi: v(3), tgl: v(4) };
  else if (m === 'rutinan') payload = { judul: v(1), deskripsi: v(2), tempat: v(3), tgl: v(4), waktu: v(5) };
  else if (m === 'inventaris') payload = { nama: v(1), jumlah: v(2), kondisi: v(3), lokasi: v(4), ket: v(5) };
  else if (m === 'member') payload = { nama: String(v(1)).trim() };
  else if (m === 'surat_masuk') payload = { nomor: v(1), perihal: v(2), pengirim: v(3), tgl: v(4) };
  else if (m === 'surat_keluar') payload = { nomor: v(1), perihal: v(2), tujuan: v(3), tgl: v(4) };
  else if (m === 'surat_tugas') payload = { nomor: v(1), tugas: v(2), petugas: v(3), tgl: v(4) };

  showLoad(true, 'Menyimpan ke Spreadsheet...');
  try {
    const res = await callGasApi('addData', { modul: m, payload });
    if (res && res.success) {
      closeModal();
      await refreshData();
      alert(res.message || 'Data berhasil disimpan!');
    } else {
      showLoad(false);
      alert((res && res.message) || 'Gagal menyimpan data.');
    }
  } catch (err) {
    showLoad(false);
    alert('Gagal menyimpan data: ' + (err.message || err));
  }
}

function hapusItem(mod, id) {
  showConfirm('Yakin ingin menghapus data ini dari Spreadsheet?', async () => {
    if (isBusy) return;
    showLoad(true, 'Menghapus data...');
    try {
      const res = await callGasApi('deleteData', { modul: mod, id });
      if (res && res.success) {
        await refreshData();
        alert(res.message || 'Data berhasil dihapus.');
      } else {
        showLoad(false);
        alert((res && res.message) || 'Gagal menghapus data.');
      }
    } catch (err) {
      showLoad(false);
      alert('Gagal menghapus data: ' + (err.message || err));
    }
  });
}

function prosesUploadLogo(e) {
  const file = e.target.files[0];
  if (!file || isBusy) return;
  showLoad(true, 'Mengompres & mengunggah logo...');
  const reader = new FileReader();
  reader.onerror = () => {
    showLoad(false);
    alert('Gagal membaca file gambar.');
  };
  reader.onload = ev => {
    const img = new Image();
    img.onerror = () => {
      showLoad(false);
      alert('File yang dipilih bukan gambar yang valid.');
    };
    img.onload = async () => {
      const canvas = document.createElement('canvas');
      const max = 180;
      let w = img.width, h = img.height;
      if (w > h) { if (w > max) { h *= max / w; w = max; } }
      else { if (h > max) { w *= max / h; h = max; } }
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const base64Logo = canvas.toDataURL('image/jpeg', 0.8);

      try {
        const res = await callGasApi('updateLogo', { base64Logo });
        if (res && res.success) {
          await refreshData();
          alert(res.message || 'Logo berhasil diperbarui!');
        } else {
          showLoad(false);
          alert((res && res.message) || 'Gagal memperbarui logo.');
        }
      } catch (err) {
        showLoad(false);
        alert('Gagal mengunggah logo: ' + (err.message || err));
      }
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

async function simpanKredensialAdmin(e) {
  e.preventDefault();
  if (isBusy) return;
  const u = document.getElementById('newAdminU').value.trim();
  const p = document.getElementById('newAdminP').value.trim();

  showLoad(true, 'Menyimpan kredensial Admin...');
  try {
    const res = await callGasApi('updateAdminCreds', { newUser: u, newPass: p });
    showLoad(false);
    if (res && res.success) {
      db.adminUser = u;
      alert(res.message || 'Username & Password Admin berhasil diperbarui!');
    } else {
      alert((res && res.message) || 'Gagal memperbarui kredensial Admin.');
    }
  } catch (err) {
    showLoad(false);
    alert('Gagal memperbarui kredensial Admin: ' + (err.message || err));
  }
}
