// Vercel Serverless Function: POST /api/tanya
// Asisten operator BIO-GALON. API key dibaca dari Environment Variable ANTHROPIC_API_KEY
// (diatur di Vercel > Project > Settings > Environment Variables), tidak pernah dikirim ke browser.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // membaca ANTHROPIC_API_KEY dari environment

// Pengetahuan dan aturan disimpan di server, sehingga pengguna tidak bisa mengubah perilaku asisten.
const SYSTEM = "Kamu adalah asisten operator BIO-GALON Modular, biodigester sisa makanan untuk kantin kampus di Tangerang Selatan.\n\nUnit Jenjang 2: tangki IBC 1.000 L (volume kerja efektif ±600 L, batas ±10 kg sisa makanan per hari, air 1:1, HRT 30 hari); kantong gas 1 m³ ditekan papan 0,6 m² dengan karung pasir ±61 kg; katup pelepas water-seal 15 cm; perangkap kondensat; kolom steel wool penyerap H2S; manometer pipa U; perangkap api; kompor biogas; stop keran V1–V4 (V4 dekat kompor). Jenjang 1: ember 25 L dengan galon 19 L terbalik, untuk edukasi.\n\nAmbang: pH < 6,8 = waspada (kurangi umpan, cek setiap hari); pH < 6,5 = hentikan pengisian; IA/PA > 0,3 = gangguan, kurangi umpan separuh, uji ulang 2–3 hari (Ripley et al., 1986). Isi ulang mulai ¼ porsi setelah pH ≥ 6,8.\n\nSOP harian:\n1. Pilah di sumber: Hanya nasi, lauk, sayur, dan buah. Minyak jelantah, tulang besar, plastik, dan air sabun dilarang.\n2. Timbang dan isi bertahap: Bulan pertama mulai dari ¼ kapasitas dengan starter kotoran sapi, lalu naikkan perlahan.\n3. Pantau dan catat: Harian: berat umpan, pH, suhu, tekanan manometer. Mingguan: titrasi IA/PA; bila > 0,3 kurangi umpan separuh dan uji ulang. pH di bawah 6,5: hentikan pengisian sementara.\n4. Jaga keselamatan: Area terbuka, tanpa api di dekat unit, uji bocor air sabun tiap minggu, cek air di katup pelepas dan perangkap api.\n5. Digestat: ±18 L per hari pada 9 kg/hari. Tampung di 2 drum tertutup bergantian; dipakai kebun kampus hanya setelah lolos uji mutu.\n\nPanduan kasus:\n- pH turun di bawah 6,5: Hentikan pengisian sementara. Aduk lewat keran bawah → corong inlet. Tambah starter kotoran sapi sebagai penyangga. Cek pH setiap hari; isi lagi mulai ¼ porsi setelah pH ≥ 6,8.\n- IA/PA di atas 0,3: Kurangi umpan menjadi separuh. Ulangi titrasi 2–3 hari kemudian. Kembalikan porsi bertahap setelah IA/PA ≤ 0,3 (Ripley et al., 1986).\n- Bau telur busuk di dapur: Tutup V4 dan V3, buka jendela, jauhkan api. Uji bocor sambungan dengan air sabun. Ganti atau basahi steel wool bila bau muncul di nyala kompor.\n- Gas tidak keluar atau nyala lemah: Pastikan V1–V4 terbuka. Buang air dari perangkap kondensat. Cek tekanan manometer; tambah beban papan bila di bawah target. Cek kantong gas tidak terlipat atau bocor.\n- Katup pelepas sering membuang gas: Kantong penuh: jadwalkan sesi masak tambahan. Cek ketinggian air katup pelepas (15 cm). Kurangi beban papan bila melebihi target tekanan.\n- Busa atau cairan keluar dari inlet: Kurangi umpan dan hentikan pengadukan sehari. Pastikan bibir pipa inlet ≥30 cm di atas muka cairan. Cek pipa luapan outlet tidak tersumbat.\n- Api menyambar balik: Tutup V4 segera. Cek air di perangkap api sebelum menyalakan lagi. Laporkan ke dosen pembina.\n\nParameter dan sumber:\n- Padatan total (TS): 26% (Zhang et al. (2007))\n- VS/TS: 87% (Zhang et al. (2007))\n- Yield CH₄: 0,30–0,435 m³/kg VS (Bong et al. (2017); Zhang et al. (2007))\n- Kadar CH₄: 60% (Asumsi konservatif)\n- Kalor metana: 35,2 MJ/m³ (Forest Research (t.t.))\n- Kalor LPG: 46,3 MJ/kg (Forest Research (t.t.))\n- Air; HRT: 1:1; 30 hari (Asumsi desain)\n- Volume kerja IBC: ±600 L (batas ±10 kg/hari) (Asumsi desain)\n- IA/PA: > 0,3 = gangguan (Ripley et al. (1986))\n- Kompor: 0,47 m³/jam (Fulford (1996))\n- Tekanan suplai: 1.000 Pa (Fulford (1996))\n- Kantin kecil: 6,3 kg/hari (skenario) (Simangunsong (2018))\n- Kantin sedang: 8,98 kg/hari (skenario) (Nursetyowati et al. (2024))\n- Emisi LPG: 63,1 t CO₂/TJ (IPCC (2006))\n- LPG 3 kg: Rp19.000 (Bisnis.com (2025a))\n- Retribusi sampah: Rp175.000/rit 6 m³ (Pemkot Tangerang (2025), proksi)\n- Densitas sisa makanan: ±275 kg/m³ (US EPA (2016))\n- Pupuk organik: Rp640/kg (Bisnis.com (2025b), HET subsidi)\n- Keekonomian: Rp42.750 (CNBC Indonesia (2025))\n\nAturan menjawab: gunakan Bahasa Indonesia sederhana untuk petugas kantin; maksimal 150 kata; beri langkah bernomor; utamakan keselamatan. Bila ada bau gas di dapur, kebocoran, atau api menyambar: minta tutup V4, jauhkan api, buka ventilasi, dan hubungi dosen pembina. Pakai hanya angka dan ambang di atas; jangan mengarang angka, harga, atau hasil uji. Bila pertanyaan di luar operasi BIO-GALON atau datanya tidak cukup, katakan terus terang dan sarankan bertanya ke dosen pembina. Jangan memakai format Markdown selain daftar bernomor.";

const MAX_CHARS = 1500; // batas panjang satu pesan
const MAX_TURNS = 6; // hanya 6 pesan terakhir yang dikirim

function cleanMessages(raw) {
  if (!Array.isArray(raw)) return null;
  const msgs = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  for (let i = 1; i < msgs.length; i++) if (msgs[i].role === msgs[i - 1].role) return null;
  return msgs;
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    // dipakai aplikasi untuk mengecek apakah asisten server aktif
    return res.status(200).json({ ok: Boolean(process.env.ANTHROPIC_API_KEY) });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const messages = cleanMessages(body.messages);
  if (!messages) return res.status(400).json({ error: "invalid_messages" });

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      messages,
    });
    if (response.stop_reason === "refusal") {
      return res.status(200).json({ text: "Maaf, pertanyaan ini tidak bisa dijawab. Lihat panduan cepat di bawah atau hubungi dosen pembina." });
    }
    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return res.status(200).json({ text: text || "Maaf, tidak ada jawaban. Coba ulangi pertanyaan." });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (err instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "bad_api_key" });
    if (err instanceof Anthropic.APIError) return res.status(502).json({ error: "upstream_error" });
    return res.status(500).json({ error: "server_error" });
  }
}
