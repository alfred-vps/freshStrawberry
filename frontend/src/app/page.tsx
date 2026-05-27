"use client";

// ─── Halaman Utama (Beranda) — freshStrawberry 🍓 ───

const products = [
  {
    emoji: "🍓",
    name: "Strawberry Fresh",
    desc: "Manis, juicy, grade-A. Langsung dipanen dari kebun Depok. Cocok untuk cemilan atau jus segar.",
    price: "Rp35.000/kg",
    badge: "Terlaris",
  },
  {
    emoji: "🍓",
    name: "Strawberry Premium",
    desc: "Ukuran besar, merah merata, sempurna untuk kue, dessert, dan hiasan hidangan spesial.",
    price: "Rp50.000/kg",
    badge: "Premium",
  },
  {
    emoji: "🌱",
    name: "Strawberry Organik",
    desc: "Ditanam tanpa pestisida kimia. Rasa alami lebih manis, lebih sehat untuk keluarga.",
    price: "Rp45.000/kg",
    badge: "Organik",
  },
  {
    emoji: "🫙",
    name: "Selai Strawberry",
    desc: "Homemade, tanpa pengawet. Stroberi asli, cocok untuk olesan roti atau topping dessert.",
    price: "Rp30.000/toples",
    badge: "Homemade",
  },
];

const benefits = [
  { icon: "🌿", title: "Tanpa Kimia", desc: "Stroberi segar alami, langsung dari petani tanpa bahan kimia berbahaya" },
  { icon: "🚚", title: "Antar 24 Jam", desc: "Dipetik hari ini, diantar ke rumahmu besok — jaminan kesegaran" },
  { icon: "💚", title: "Kualitas Terjaga", desc: "Dipilih tangan dengan teliti, hanya stroberi terbaik yang sampai ke kamu" },
  { icon: "🏠", title: "Lokal Depok", desc: "Dukung petani stroberi lokal Depok, kurangi jejak karbon" },
];

const testimonials = [
  { text: "Stroberinya manis banget, besar-besar pulak. Anak-anak langsung suka. Sekarang langganan tiap minggu!", name: "Sari W., Beji" },
  { text: "Buat stock cafe, kualitasnya konsisten. Pengiriman selalu tepat waktu, recommended banget buat pebisnis dessert.", name: "Ahmad R., Pancoran Mas" },
  { text: "Selai stroberinya enak, bukan perasa buatan. Cocok buat roti bakar pagi hari. Udah repeat order 3 kali!", name: "Dina P., Cimanggis" },
];

const blogPosts = [
  { emoji: "🍓", title: "7 Manfaat Stroberi untuk Kesehatan", desc: "Dari vitamin C tinggi hingga antioksidan — ini dia alasan kenapa stroberi wajib ada di menu harianmu." },
  { emoji: "🍓", title: "Cara Memilih Stroberi yang Matang Sempurna", desc: "Tips praktis memilih stroberi merah segar, manis, dan tidak busuk di pasar atau langsung dari petani." },
  { emoji: "🫙", title: "Resep Selai Stroberi Homemade Tanpa Pengawet", desc: "Bikin selai stroberi sendiri di rumah — mudah, sehat, dan lebih enak dari kemasan pabrik." },
];

const WA = "https://wa.me/62819888840?text=Halo%20freshStrawberry!%20Saya%20mau%20pesan...";
const WA_ORDER = "https://wa.me/62819888840?text=Halo%20freshStrawberry!%20Saya%20mau%20pesan%20stroberi%20segar.%20Bisa%20bantu%3F";

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="bg-gradient-to-b from-rose-50 via-rose-50/50 to-white">
        <div className="max-w-6xl mx-auto px-5 pt-20 pb-16 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-rose-600 bg-rose-100 rounded-full mb-6">
            📍 Langsung dari Depok
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight mb-4">
            Strawberry Segar,<br />
            <span className="text-rose-500">Langsung dari Depok</span>
          </h1>
          <p className="max-w-2xl mx-auto text-stone-600 text-lg mb-8">
            Stroberi segar, premium, dan organik — langsung dari kebun petani Depok.
            Manis alami, tanpa bahan kimia. Dipetik hari ini, diantar besok pagi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={WA_ORDER}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-colors"
            >
              💬 Pesan Sekarang via WhatsApp
            </a>
            <a
              href="/produk/"
              className="px-6 py-3 border-2 border-rose-300 text-rose-600 hover:bg-rose-50 font-semibold rounded-full transition-colors"
            >
              🍓 Lihat Produk →
            </a>
          </div>
          <p className="text-sm text-stone-400 mt-4">✨ Gratis ongkir area Depok untuk pembelian pertama</p>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider">Produk Unggulan</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Pilih Stroberi Favoritmu 🍓</h2>
            <p className="text-stone-500 mt-2">Semua produk segar, langsung dari petani Depok.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div key={p.name} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <span className="text-4xl block mb-3">{p.emoji}</span>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-stone-900">{p.name}</h3>
                  <span className="text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">{p.badge}</span>
                </div>
                <p className="text-sm text-stone-500 mb-3">{p.desc}</p>
                <p className="text-sm font-semibold text-stone-700">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section className="py-16 bg-rose-50/50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider">Kenapa freshStrawberry?</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Segar, Sehat, Terpercaya 🍓</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="text-center p-6">
                <span className="text-3xl block mb-3">{b.icon}</span>
                <h3 className="font-semibold text-stone-800 mb-1">{b.title}</h3>
                <p className="text-sm text-stone-500">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider">Kata Mereka</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Apa Kata Pelanggan?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-rose-50/50 border border-rose-100 rounded-2xl p-6">
                <p className="text-stone-600 text-sm mb-4 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <p className="text-sm font-semibold text-stone-800">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BLOG PREVIEW ─── */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider">Blog</span>
            <h2 className="text-3xl font-bold text-stone-900 mt-2">Tips & Cerita Stroberi 🍓</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <a key={post.title} href="/blog/" className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <span className="text-2xl block mb-3">{post.emoji}</span>
                <h3 className="font-semibold text-stone-800 mb-2">{post.title}</h3>
                <p className="text-sm text-stone-500">{post.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER CTA ─── */}
      <section className="py-16 bg-gradient-to-br from-rose-500 to-rose-600 text-white">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-bold mb-3">Dapatkan Stroberi Segar Setiap Minggu 🍓</h2>
          <p className="text-rose-100 mb-6">Langganan newsletter dan dapatkan diskon <strong>STRAWBERRY10</strong> untuk pesanan pertamamu!</p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => { e.preventDefault(); alert("Terima kasih! Kami akan mengirimkan info stroberi segar ke emailmu. 🍓"); }}
          >
            <input
              type="email"
              placeholder="Masukkan email kamu..."
              required
              className="flex-1 px-4 py-3 rounded-full text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-rose-600 font-semibold rounded-full hover:bg-rose-50 transition-colors"
            >
              🍓 Dapatkan STRAWBERRY10
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
