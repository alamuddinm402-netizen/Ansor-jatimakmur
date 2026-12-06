const DEMO_STORAGE_KEY = 'ansor_jatimakmur_demo_v5';
const APP_PUBLIC_URL = 'https://ansor-jatimakmur.vercel.app';

const DEFAULT_DEMO_DB = {
  logo: 'https://ui-avatars.com/api/?name=AN&background=006837&color=d4af37&bold=true&size=128',
  adminUser: 'admin',
  adminPass: 'admin123',
  members: [
    { ID: 'ID-1001', Timestamp: '2026-12-01 08:15:00', Nama: 'Slamet Riyadi', Username: 'slamet101', Password: 'member123', Wa: '6281234567890' },
    { ID: 'ID-1002', Timestamp: '2026-12-02 09:30:00', Nama: 'Ahmad Fauzi', Username: 'ahmad204', Password: 'member123', Wa: '6281398765432' },
    { ID: 'ID-1003', Timestamp: '2026-12-03 19:00:00', Nama: 'Muhammad Ridwan', Username: 'ridwan315', Password: 'member123', Wa: '6285711223344' }
  ],
  keuangan: [
    { ID: 'ID-2001', Timestamp: '2026-12-01 10:00:00', Jenis: 'Pemasukan', Nominal: '1500000', Keterangan: 'Infaq Rutinan Awal Bulan', Tanggal: '2026-12-01' },
    { ID: 'ID-2002', Timestamp: '2026-12-03 14:20:00', Jenis: 'Pengeluaran', Nominal: '350000', Keterangan: 'Konsumsi Rapat Pengurus Ranting', Tanggal: '2026-12-03' },
    { ID: 'ID-2003', Timestamp: '2026-12-05 20:45:00', Jenis: 'Pemasukan', Nominal: '750000', Keterangan: 'Donasi Kegiatan Bakti Sosial', Tanggal: '2026-12-05' }
  ],
  rapat: [
    { ID: 'ID-3001', Timestamp: '2026-12-02 09:00:00', Judul: 'Rapat Koordinasi Pengurus Harian', Tanggal: '2026-12-10', Hari: 'Kamis', Waktu: '19:30 WIB', Tempat: 'Aula Masjid Al-Ikhlas Jatimakmur' },
    { ID: 'ID-3002', Timestamp: '2026-12-04 11:00:00', Judul: 'Persiapan Harlah & Santunan Anak Yatim', Tanggal: '2026-12-14', Hari: 'Senin', Waktu: '20:00 WIB', Tempat: 'Sekretariat GP Ansor Jatimakmur' }
  ],
  pengumuman: [
    { ID: 'ID-8001', Timestamp: '2026-12-05 08:30:00', Judul: 'Pendataan Anggota Baru & Seragam Banser', Isi: 'Bagi seluruh anggota yang belum mengisi ukuran seragam PDH/PDL, harap segera menghubungi Sekretaris Ranting paling lambat 15 Desember 2026.', Tanggal: '2026-12-05', Kategori: 'Penting' },
    { ID: 'ID-8002', Timestamp: '2026-12-06 13:00:00', Judul: 'Himbauan Iuran Kas Bulanan Sahabat Ansor', Isi: 'Pembayaran infaq kas bulanan ranting dapat disetorkan langsung ke Bendahara atau saat kegiatan rutinan malam Jumat.', Tanggal: '2026-12-06', Kategori: 'Umum' }
  ],
  rutinan: [
    { ID: 'ID-4001', Timestamp: '2026-12-01 18:00:00', Judul: 'Majelis Dzikir & Sholawat Rijalul Ansor', Deskripsi: 'Pembacaan Ratibul Haddad, Maulid Simtudduror, dan kajian kitab kuning.', Tempat: 'Musholla Baiturrahman RW 05', Tanggal: '2026-12-11', Waktu: '20:00 WIB' },
    { ID: 'ID-4002', Timestamp: '2026-12-05 08:00:00', Judul: 'Kerja Bakti Lingkungan & Posko Banser', Deskripsi: 'Pembersihan saluran air dan pengecekan perlengkapan posko siaga.', Tempat: 'Posko Banser Jatimakmur', Tanggal: '2026-12-13', Waktu: '07:00 WIB' }
  ],
  inventaris: [
    { ID: 'ID-6001', Timestamp: '2026-12-01 09:00:00', Nama: 'Bendera GP Ansor & Banser', Jumlah: '6 Buah', Kondisi: 'Baik', Lokasi: 'Sekretariat Ranting', Keterangan: 'Lengkap dengan tiang & tali' },
    { ID: 'ID-6002', Timestamp: '2026-12-03 11:15:00', Nama: 'Sound System Portable Wireless', Jumlah: '1 Set', Kondisi: 'Baik', Lokasi: 'Gudang Posko RW 05', Keterangan: '2 Mic wireless + charger' },
    { ID: 'ID-6003', Timestamp: '2026-12-04 16:00:00', Nama: 'Handy Talky (HT) Banser', Jumlah: '4 Unit', Kondisi: 'Rusak Ringan', Lokasi: 'Posko Banser Jatimakmur', Keterangan: '1 unit perlu ganti baterai' }
  ],
  surat_masuk: [
    { ID: 'ID-5001', Timestamp: '2026-12-02 10:00:00', Nomor: '014/PAC-GP/XII/2026', Perihal: 'Undangan Konferensi Anak Cabang', Pengirim: 'PAC GP Ansor Pondok Gede', Tanggal: '2026-12-02' }
  ],
  surat_keluar: [
    { ID: 'ID-5002', Timestamp: '2026-12-04 15:10:00', Nomor: '008/PR-JM/XII/2026', Perihal: 'Permohonan Izin Tempat Rutinan', Tujuan: 'DKM Masjid Al-Ikhlas', Tanggal: '2026-12-04' }
  ],
  surat_tugas: [
    { ID: 'ID-5003', Timestamp: '2026-12-05 13:00:00', Nomor: '003/ST-BANSER/XII/2026', Tugas: 'Pengamanan Pengajian Akbar RW 05', Petugas: 'Sahabat Ridwan & 4 Anggota Banser', Tanggal: '2026-12-06' }
  ],
  notif_riwayat: []
};

function loadDemoStore() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  const fresh = JSON.parse(JSON.stringify(DEFAULT_DEMO_DB));
  saveDemoStore(fresh);
  return fresh;
}

function saveDemoStore(store) {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(store));
  } catch (_) {}
}

let demoStore = loadDemoStore();
let loginRole = 'admin';
let currentUser = null;
let activeModule = 'home';
let activeAmaliyyah = 'tahlil';
let arabFontSize = 22;
let confirmCallback = null;
let db = {};

const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

function toArabicNum(val) {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(val).replace(/[0-9]/g, d => digits[Number(d)]);
}

const showLoad = (show, txt = 'Memuat data...') => {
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

  try {
    const resp = await fetch('/api/send-notification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: cleanTitle,
        message: cleanMsg,
        url: APP_PUBLIC_URL
      })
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
    detail = 'API /api/send-notification hanya aktif saat dijalankan di Vercel atau vercel dev (' + (err.message || 'Network error') + ')';
  }

  demoStore.notif_riwayat = demoStore.notif_riwayat || [];
  demoStore.notif_riwayat.unshift({
    ID: 'NOTIF-' + Date.now(),
    Waktu: nowStr,
    Judul: cleanTitle,
    Pesan: cleanMsg,
    Status: status,
    Detail: detail
  });
  saveDemoStore(demoStore);

  refreshData();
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
  const isError = /salah|gagal|error|tidak ditemukan|tidak valid|kosong|belum/i.test(teks);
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

window.onload = () => {
  document.getElementById('loginLogo').src = demoStore.logo;
  document.getElementById('headerLogo').src = demoStore.logo;
  syncNotifBanner();
};

function fillDemo(role) {
  switchRole(role);
  if (role === 'admin') {
    document.getElementById('inUser').value = demoStore.adminUser;
    document.getElementById('inPass').value = demoStore.adminPass;
  } else {
    const firstMember = demoStore.members[0] || { Username: 'slamet101', Password: 'member123' };
    document.getElementById('inUser').value = firstMember.Username;
    document.getElementById('inPass').value = firstMember.Password;
  }
}

function switchRole(r) {
  loginRole = r;
  document.getElementById('tabAdmin').classList.toggle('active', r === 'admin');
  document.getElementById('tabMember').classList.toggle('active', r === 'member');
  document.getElementById('lblUser').innerText = r === 'admin' ? 'Username Admin' : 'Username Member';
}

function handleLogin(e) {
  e.preventDefault();
  const u = document.getElementById('inUser').value.trim();
  const p = document.getElementById('inPass').value.trim();
  showLoad(true, 'Memverifikasi akun...');

  setTimeout(() => {
    if (loginRole === 'admin') {
      if (u === demoStore.adminUser && p === demoStore.adminPass) {
        currentUser = { name: 'Administrator', role: 'admin', username: demoStore.adminUser };
        refreshData(true);
        return;
      }
      showLoad(false);
      alert('Username atau Password Admin salah!');
      return;
    }

    const found = demoStore.members.find(m => m.Username === u && m.Password === p);
    if (found) {
      currentUser = { name: found.Nama, role: 'member', username: found.Username };
      refreshData(true);
    } else {
      showLoad(false);
      alert('Username atau Password Member tidak ditemukan!');
    }
  }, 220);
}

function refreshData(firstEnter = false) {
  showLoad(true, 'Memuat data...');
  setTimeout(() => {
    db = {
      logo: demoStore.logo,
      adminUser: currentUser.role === 'admin' ? demoStore.adminUser : '',
      members: currentUser.role === 'admin' ? [...demoStore.members] : [],
      keuangan: [...demoStore.keuangan],
      rapat: [...demoStore.rapat],
      pengumuman: [...(demoStore.pengumuman || [])],
      rutinan: [...demoStore.rutinan],
      inventaris: [...(demoStore.inventaris || [])],
      surat_masuk: [...demoStore.surat_masuk],
      surat_keluar: [...demoStore.surat_keluar],
      surat_tugas: [...demoStore.surat_tugas],
      notif_riwayat: currentUser.role === 'admin' ? [...(demoStore.notif_riwayat || [])] : []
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
  }, 180);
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
  document.getElementById('viewHome').classList.remove('hidden');
  document.getElementById('viewModule').classList.add('hidden');
  updateBottomNav('home');
  updateSaldo();
  syncNotifBanner();
}

function openModule(mod) {
  activeModule = mod;
  document.getElementById('viewHome').classList.add('hidden');
  document.getElementById('viewModule').classList.remove('hidden');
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
          <span><i class="fa-regular fa-clock"></i> Terbaru: ${list[0] ? list[0].Tanggal : '-'}</span>
        </div>
      </div>`;
  }

  if (!list.length) return '';
  const first = list[0];

  if (mod === 'pengumuman') {
    return `
      <div class="event-highlight">
        <div class="event-highlight-label"><i class="fa-solid fa-bullhorn"></i> Pengumuman Terbaru</div>
        <div class="event-highlight-title">${first.Judul}</div>
        <div class="event-highlight-meta">
          <span><i class="fa-regular fa-calendar"></i> ${first.Tanggal}</span>
          <span><i class="fa-solid fa-tag"></i> ${first.Kategori || 'Umum'}</span>
        </div>
      </div>`;
  }

  const hariStr = first.Hari || getNamaHariIndonesia(first.Tanggal);
  return `
    <div class="event-highlight">
      <div class="event-highlight-label"><i class="fa-solid fa-star"></i> ${mod === 'rutinan' ? 'Rutinan Terdekat' : 'Agenda Rapat Terdekat'}</div>
      <div class="event-highlight-title">${first.Judul}</div>
      <div class="event-highlight-meta">
        <span><i class="fa-regular fa-calendar"></i> ${hariStr}, ${first.Tanggal}</span>
        <span><i class="fa-regular fa-clock"></i> ${first.Waktu}</span>
        <span><i class="fa-solid fa-location-dot"></i> ${first.Tempat}</span>
      </div>
    </div>`;
}

function renderActiveView() {
  if (activeModule === 'home') return;
  const q = document.getElementById('searchInput').value.toLowerCase();
  const box = document.getElementById('modContent');
  const isAdmin = currentUser.role === 'admin';
  const delBtn = (mod, id) => isAdmin
    ? `<button class="btn-del" onclick="hapusItem('${mod}', '${id}')"><i class="fa-solid fa-trash"></i></button>`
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
        <img src="${db.logo}" class="media-preview-logo" alt="Preview Logo">
        <input type="file" accept="image/*" class="form-control" onchange="prosesUploadLogo(event)">
      </div>
      <div class="data-card">
        <div class="data-title">Ganti Username & Password Admin</div>
        <form onsubmit="simpanKredensialAdmin(event)" style="margin-top:10px;">
          <div class="form-group"><label>Username Baru</label><input id="newAdminU" class="form-control" value="${db.adminUser}" required></div>
          <div class="form-group"><label>Password Baru</label><input id="newAdminP" type="password" class="form-control" placeholder="Masukkan password baru" required></div>
          <button class="btn-primary" type="submit">Simpan Perubahan</button>
        </form>
      </div>
      <div class="data-card">
        <div class="data-title">Reset Data Demo</div>
        <p class="data-meta" style="margin-bottom:10px;">Kembalikan semua data dummy ke kondisi awal.</p>
        <button class="btn-primary" type="button" onclick="resetDemoData()" style="background:#dc2626;">Reset Data Dummy</button>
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
            <span class="badge ${n.Status === 'Terkirim' ? 'badge-in' : 'badge-out'}">${n.Status}</span>
            <div class="event-title">${n.Judul}</div>
            <div class="event-desc">${n.Pesan}</div>
            <div class="event-meta-row">
              <span class="event-meta-chip"><i class="fa-regular fa-clock"></i> ${n.Waktu}</span>
              <span class="event-meta-chip">${n.Detail}</span>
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
          <span class="badge ${isIn ? 'badge-in' : 'badge-out'}">${item.Jenis}</span>
          <div class="event-title">${rp(item.Nominal)}</div>
          <div class="event-desc">${item.Keterangan}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-regular fa-calendar"></i> ${item.Tanggal}</span>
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
          <span class="event-day-pill">${hariStr}, ${item.Tanggal}</span>
          <div class="event-title">${item.Judul}</div>
          ${item.Deskripsi ? `<div class="event-desc">${item.Deskripsi}</div>` : ''}
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-regular fa-clock"></i> ${item.Waktu}</span>
            <span class="event-meta-chip"><i class="fa-solid fa-location-dot"></i> ${item.Tempat}</span>
          </div>
          ${isAdmin ? `<button type="button" class="btn-send-notif-card" onclick="kirimNotifAcara('${activeModule}', '${item.ID}')"><i class="fa-solid fa-bell"></i> ${btnLabel}</button>` : ''}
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
          <span class="badge ${katClass}">${item.Kategori || 'Umum'}</span>
          <div class="event-title">${item.Judul}</div>
          <div class="event-desc">${item.Isi}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-regular fa-calendar"></i> ${item.Tanggal}</span>
          </div>
          ${isAdmin ? `<button type="button" class="btn-send-notif-card" onclick="kirimNotifAcara('pengumuman', '${item.ID}')"><i class="fa-solid fa-bell"></i> Kirim Notif Pengumuman Ini</button>` : ''}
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
          <span class="badge ${condClass}">${item.Kondisi}</span>
          <span class="badge badge-nu">${item.Jumlah}</span>
          <div class="event-title">${item.Nama}</div>
          ${item.Keterangan ? `<div class="event-desc">${item.Keterangan}</div>` : ''}
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-solid fa-location-dot"></i> ${item.Lokasi}</span>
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
          <span class="badge badge-nu">@${item.Username}</span>
          <div class="event-title">${item.Nama}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-solid fa-key"></i> ${item.Password}</span>
            <span class="event-meta-chip"><i class="fa-solid fa-phone"></i> ${item.Wa || '-'}</span>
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
          <span class="badge badge-nu">${item.Nomor}</span>
          <div class="event-title">${item.Perihal || item.Tugas}</div>
          <div class="event-meta-row">
            <span class="event-meta-chip"><i class="fa-solid fa-user-tag"></i> ${item.Pengirim || item.Tujuan || item.Petugas}</span>
            <span class="event-meta-chip"><i class="fa-regular fa-calendar"></i> ${item.Tanggal}</span>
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
    <div class="form-group"><label>No. WhatsApp (Opsional)</label><input id="f2" class="form-control" placeholder="6281234567890"></div>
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

function submitData(e) {
  e.preventDefault();
  const m = activeModule;
  const v = i => document.getElementById('f' + i)?.value;
  const id = 'ID-' + Date.now();
  const ts = new Date().toISOString().slice(0, 19).replace('T', ' ');

  let newItem = null;
  if (m === 'keuangan') newItem = { ID: id, Timestamp: ts, Jenis: v(1), Nominal: String(Number(v(2))), Keterangan: v(3), Tanggal: v(4) };
  else if (m === 'rapat') newItem = { ID: id, Timestamp: ts, Judul: v(1), Tanggal: v(2), Hari: getNamaHariIndonesia(v(2)), Waktu: v(3), Tempat: v(4) };
  else if (m === 'pengumuman') newItem = { ID: id, Timestamp: ts, Judul: v(1), Kategori: v(2), Isi: v(3), Tanggal: v(4) };
  else if (m === 'rutinan') newItem = { ID: id, Timestamp: ts, Judul: v(1), Deskripsi: v(2), Tempat: v(3), Tanggal: v(4), Waktu: v(5) };
  else if (m === 'inventaris') newItem = { ID: id, Timestamp: ts, Nama: v(1), Jumlah: v(2), Kondisi: v(3), Lokasi: v(4), Keterangan: v(5) };
  else if (m === 'member') {
    const namaBersih = String(v(1)).trim();
    const kataPertama = namaBersih.toLowerCase().split(' ')[0].replace(/[^a-z0-9]/g, '') || 'user';
    const usernameAuto = kataPertama + Math.floor(100 + Math.random() * 900);
    newItem = { ID: id, Timestamp: ts, Nama: namaBersih, Username: usernameAuto, Password: 'member123', Wa: String(v(2) || '').trim() };
  }
  else if (m === 'surat_masuk') newItem = { ID: id, Timestamp: ts, Nomor: v(1), Perihal: v(2), Pengirim: v(3), Tanggal: v(4) };
  else if (m === 'surat_keluar') newItem = { ID: id, Timestamp: ts, Nomor: v(1), Perihal: v(2), Tujuan: v(3), Tanggal: v(4) };
  else if (m === 'surat_tugas') newItem = { ID: id, Timestamp: ts, Nomor: v(1), Tugas: v(2), Petugas: v(3), Tanggal: v(4) };

  const keyDb = m === 'member' ? 'members' : m;
  demoStore[keyDb] = demoStore[keyDb] || [];
  demoStore[keyDb].unshift(newItem);
  saveDemoStore(demoStore);

  closeModal();
  refreshData();
  alert('Data berhasil disimpan!');
}

function hapusItem(mod, id) {
  showConfirm('Yakin ingin menghapus data ini?', () => {
    const keyDb = mod === 'member' ? 'members' : mod;
    demoStore[keyDb] = (demoStore[keyDb] || []).filter(item => item.ID !== id);
    saveDemoStore(demoStore);
    refreshData();
    alert('Data berhasil dihapus.');
  });
}

function prosesUploadLogo(e) {
  const file = e.target.files[0];
  if (!file) return;
  showLoad(true, 'Mengompres & memperbarui logo...');
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const max = 180;
      let w = img.width, h = img.height;
      if (w > h) { if (w > max) { h *= max / w; w = max; } }
      else { if (h > max) { w *= max / h; h = max; } }
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      demoStore.logo = canvas.toDataURL('image/jpeg', 0.8);
      saveDemoStore(demoStore);
      refreshData();
      alert('Logo berhasil diperbarui!');
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function simpanKredensialAdmin(e) {
  e.preventDefault();
  const u = document.getElementById('newAdminU').value.trim();
  const p = document.getElementById('newAdminP').value.trim();
  demoStore.adminUser = u;
  demoStore.adminPass = p;
  saveDemoStore(demoStore);
  db.adminUser = u;
  alert('Username & Password Admin berhasil diperbarui!');
}

function resetDemoData() {
  showConfirm('Kembalikan seluruh data dummy ke kondisi awal?', () => {
    demoStore = JSON.parse(JSON.stringify(DEFAULT_DEMO_DB));
    saveDemoStore(demoStore);
    refreshData();
    alert('Data demo berhasil direset!');
  });
}
