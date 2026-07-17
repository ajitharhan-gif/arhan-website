export default function handler(req, res) {
  const authCookie = req.cookies?.auth;
  
  if (authCookie === Buffer.from('authenticated').toString('base64')) {
    return res.status(200).json({ authenticated: true });
  } else {
    return res.status(401).json({ authenticated: false });
  }
}