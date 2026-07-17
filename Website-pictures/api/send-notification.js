// api/send-notification.js
const webpush = require('web-push');

// Configure VAPID using the keys you saved in Vercel
webpush.setVapidDetails(
  'mailto:ajith.arhan@gmail.com', 
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { subscription, title, body: messageBody, url } = body;

    if (!subscription || !title || !messageBody) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const payload = JSON.stringify({
      title,
      body: messageBody,
      icon: '/icon-512.png',
      badge: '/icon-512.png',
      url: url || '/'
    });

    await webpush.sendNotification(subscription, payload);
    return res.status(200).json({ success: true, message: 'Notification sent!' });
  } catch (error) {
    console.error('Push error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};