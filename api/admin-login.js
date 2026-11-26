export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { password } = req.body;

  // Password disimpan di Environment Variable Vercel (Terenkripsi di Server)
  const SECURE_PASSWORD = process.env.ADMIN_PASSWORD;

  if (password === SECURE_PASSWORD) {
    // Berikan respon sukses atau Token rahasia
    return res.status(200).json({ success: true, message: 'Akses diterima' });
  } else {
    return res.status(401).json({ success: false, message: 'Password salah' });
  }
}