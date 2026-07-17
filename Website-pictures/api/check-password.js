export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password } = req.body;
  const CORRECT_PASSWORD = "homepage";

  if (password === CORRECT_PASSWORD) {
    const token = Buffer.from('authenticated').toString('base64');
    res.setHeader('Set-Cookie', `auth=${token}; Path=/; HttpOnly`);
    return res.status(200).json({ success: true });
  } else {
    return res.status(401).json({ success: false });
  }
}