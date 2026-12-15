# Cara deploy BIO-GALON ke Vercel (dengan asisten AI)

Isi folder ini:
- `index.html`: aplikasi BIO-GALON.
- `api/tanya.js`: server kecil untuk asisten AI. API key disimpan di Vercel, tidak terlihat di browser.
- `package.json`: daftar library (Anthropic SDK).

## Langkah
1. Buat API key di https://console.anthropic.com (menu API Keys). Isi saldo kecil dulu, dan atur batas pemakaian bulanan (Limits) agar biaya terkendali.
2. Unggah folder ini ke GitHub (repo baru), lalu di https://vercel.com pilih **Add New > Project** dan impor repo tersebut. Framework: **Other**. Tidak perlu build command.
3. Sebelum Deploy, buka **Environment Variables** dan tambahkan:
   - Name: `ANTHROPIC_API_KEY`
   - Value: API key dari langkah 1
4. Klik **Deploy**. Setelah selesai, buka `https://<nama-proyek>.vercel.app/#masalah`. Label di kartu asisten harus berubah menjadi **AI server**.
5. Buat ulang QR dari link Vercel dan ganti QR di Lampiran 1.

## Catatan
- Kalau API key belum diisi atau habis, aplikasi otomatis memakai panduan offline (7 kasus).
- Model: `claude-opus-5-5` dengan effort `low`. Untuk menghemat biaya, model bisa diganti ke `claude-haiku-5-5` di `api/tanya.js`.
- Jangan menaruh API key di `index.html` atau mengunggahnya ke GitHub.
