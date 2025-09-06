// api/auth/telegram.js
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  try {
    const { initData } = req.body || {};
    if (!initData) return res.status(400).json({ error: 'no_initData' });

    const BOT_TOKEN = process.env.BOT_TOKEN;
    if (!BOT_TOKEN) return res.status(500).json({ error: 'missing_bot_token' });

    const secretKey = crypto.createHash('sha256').update(BOT_TOKEN).digest();

    const params = new URLSearchParams(initData);
    const hash = params.get('hash');
    params.delete('hash');

    const dataCheckString = [...params.entries()]
      .map(([k, v]) => `${k}=${v}`)
      .sort()
      .join('\n');

    const hmac = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');
    const valid = hmac === hash;

    if (!valid) return res.status(401).json({ error: 'bad_signature' });

    const userRaw = params.get('user');
    const user = userRaw ? JSON.parse(decodeURIComponent(userRaw)) : null;

    // TODO: здесь сделай upsert пользователя в своей БД (примерный объект ниже)
    const profile = {
      telegram_id: user?.id,
      username: user?.username || null,
      first_name: user?.first_name || null,
      last_name: user?.last_name || null,
      photo_url: user?.photo_url || null,
      auth_date: Number(params.get('auth_date')) || Date.now()
    };

    return res.status(200).json({ ok: true, profile });
  } catch (e) {
    console.error('auth error', e);
    return res.status(500).json({ error: 'server_error' });
  }
}
