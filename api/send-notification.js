const ONESIGNAL_APP_ID = '70166a72-fc27-4a65-afb5-7acf34c1311e';
const DEFAULT_APP_URL = 'https://ansor-jatimakmur.vercel.app';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed. Gunakan POST.' });
  }

  const apiKey = process.env.ONESIGNAL_REST_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      success: false,
      message: 'Environment Variable ONESIGNAL_REST_API_KEY belum diatur di Vercel.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const title = String(body.title || 'Pengumuman ANSOR JATIMAKMUR').trim();
    const message = String(body.message || '').trim();
    const targetUrl = String(body.url || DEFAULT_APP_URL).trim() || DEFAULT_APP_URL;

    if (!message) {
      return res.status(400).json({ success: false, message: 'Isi pesan notifikasi tidak boleh kosong.' });
    }

    const payload = {
      app_id: ONESIGNAL_APP_ID,
      included_segments: ['Total Subscriptions'],
      headings: { en: title, id: title },
      contents: { en: message, id: message },
      url: targetUrl,
      web_url: targetUrl
    };

    const osRes = await fetch('https://api.onesignal.com/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Key ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    const osData = await osRes.json().catch(() => ({}));

    if (!osRes.ok || osData.errors) {
      const errMsg = Array.isArray(osData.errors)
        ? osData.errors.join(', ')
        : (osData.errors ? JSON.stringify(osData.errors) : `HTTP ${osRes.status}`);
      return res.status(osRes.status || 400).json({
        success: false,
        message: 'Gagal mengirim ke OneSignal: ' + errMsg,
        details: osData
      });
    }

    return res.status(200).json({
      success: true,
      id: osData.id || null,
      recipients: osData.recipients ?? null,
      message: 'Notifikasi push berhasil dikirim ke seluruh anggota!'
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server: ' + (err.message || 'Unknown error')
    });
  }
}
