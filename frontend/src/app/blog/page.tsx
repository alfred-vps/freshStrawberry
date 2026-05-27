"use client";

// ─── Blog ─── freshStrawberry 🍓

const posts = [
  {
    emoji: "🍓",
    title: "5 Manfaat Strawberry untuk Kesehatan",
    excerpt: "Dari vitamin C hingga antioksidan — ini dia 5 manfaat strawberry yang mungkin belum kamu tahu.",
    content: [
      "Strawberry bukan cuma enak dan segar. Buah merah kecil ini punya segudang manfaat kesehatan yang sayang dilewatkan.",
      "1. **Meningkatkan Imunitas dengan Vitamin C** — Strawberry kaya akan vitamin C, bahkan lebih tinggi dari jeruk! Konsumsi rutin membantu memperkuat sistem kekebalan tubuh dan melawan infeksi.",
      "2. **Kaya Antioksidan untuk Melawan Radikal Bebas** — Kandungan antosianin dan asam ellagic dalam strawberry membantu melindungi sel tubuh dari kerusakan akibat radikal bebas.",
      "3. **Mencerahkan dan Menyehatkan Kulit** — Vitamin C dan antioksidan dalam strawberry membantu produksi kolagen, mencerahkan kulit, dan mengurangi tanda penuaan dini.",
      "4. **Menjaga Kesehatan Jantung** — Serat, kalium, dan antioksidan dalam strawberry membantu menurunkan tekanan darah dan kolesterol jahat (LDL).",
      "5. **Melancarkan Pencernaan** — Kandungan serat alami strawberry membantu melancarkan sistem pencernaan dan mencegah sembelit.",
      "Yuk, konsumsi strawberry segar setiap hari! Pesan sekarang dari freshStrawberry 🍓",
    ],
    date: "20 Mei 2026",
  },
  {
    emoji: "🍓",
    title: "Cara Memilih Strawberry Segar yang Matang",
    excerpt: "Tidak semua strawberry merah itu manis. Simak tips memilih strawberry segar yang matang sempurna.",
    content: [
      "Pernah beli strawberry yang kelihatan cantik tapi rasanya asam? Ini dia tips memilih strawberry segar yang matang sempurna:",
      "1. **Warna Merah Merata** — Pilih strawberry dengan warna merah cerah yang merata. Hindari yang masih ada bagian putih atau hijau — pertanda belum matang.",
      "2. **Daun Hijau Segar** — Lihat daun di bagian atas. Daun yang masih hijau segar dan tidak layu menandakan strawberry baru dipetik.",
      "3. **Tekstur Kenyal** — Pencet perlahan. Strawberry yang baik terasa kenyal, tidak terlalu keras (mentah) atau terlalu lembek (busuk).",
      "4. **Aroma Manis Khas** — Strawberry matang mengeluarkan aroma manis yang khas. Cium baunya — kalau wangi, pasti enak!",
      "5. **Ukuran Ideal** — Tidak harus besar. Strawberry ukuran sedang biasanya lebih manis daripada yang jumbo. Yang penting bentuknya utuh dan tidak cacat.",
      "Dapatkan strawberry segar pilihan langsung dari freshStrawberry! 🍓",
    ],
    date: "15 Mei 2026",
  },
  {
    emoji: "🥤",
    title: "Resep Strawberry Smoothie Segar Ala freshStrawberry",
    excerpt: "Minuman segar yang cocok untuk cuaca panas Depok. Hanya 4 bahan, siap dalam 5 menit!",
    content: [
      "Cuaca Depok lagi panas-panasnya? Cobain resep Strawberry Smoothie segar ini — simple, sehat, dan bikin melek!",
      "**Bahan-bahan (1 porsi):**",
      "- 10 buah strawberry segar freshStrawberry, cuci bersih",
      "- 1 buah pisang beku (potong-potong, bekukan semalaman)",
      "- 200 ml susu cair (bisa susu almond atau oat milk)",
      "- 1 sdm madu (opsional, kalau suka lebih manis)",
      "**Cara membuat:**",
      "1. Masukkan semua bahan ke dalam blender",
      "2. Blender hingga halus dan creamy (sekitar 30-60 detik)",
      "3. Tuang ke gelas saji",
      "4. Hias dengan potongan strawberry segar di atasnya",
      "Selesai! Smoothie siap dinikmati. Pesan strawberry segar freshStrawberry sekarang untuk stok smoothie setiap hari! 🍓",
    ],
    date: "10 Mei 2026",
  },
  {
    emoji: "🏆",
    title: "Apa Bedanya Strawberry Fresh dan Premium?",
    excerpt: "Kami punya dua varian strawberry. Apa sih bedanya? Simak perbandingan lengkapnya.",
    content: [
      "Di freshStrawberry, kami menyediakan dua varian strawberry: Fresh dan Premium. Apa bedanya?",
      "**Strawberry Fresh 🍓**",
      "- Grade A standar, ukuran sedang (rata-rata 15-20 gram/buah)",
      "- Rasa manis asam seimbang — cocok untuk konsumsi harian",
      "- Harga lebih terjangkau — pas untuk smoothie, topping, atau camilan",
      "",
      "**Strawberry Premium 👑**",
      "- Grade super, ukuran besar (rata-rata 25-35 gram/buah)",
      "- Rasa lebih manis, daging buah lebih tebal dan juicy",
      "- Harga lebih tinggi — cocok untuk dessert restoran, gift box, atau acara spesial",
      "",
      "**Kesimpulan:** Kalau untuk konsumsi harian atau diolah, pilih Fresh. Kalau untuk hadiah, acara spesial, atau plating dessert — pilih Premium. Dua-duanya segar dan berkualitas! 😉",
    ],
    date: "5 Mei 2026",
  },
];

const WA = "https://wa.me/62819888840?text=Halo%20freshStrawberry!%20Saya%20baca%20blog%20dan%20tertarik%20pesan!";

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-3">📝 Blog Strawberry</h1>
        <p className="text-stone-500 max-w-xl mx-auto">
          Tips kesehatan, cara memilih strawberry, resep segar, dan cerita dari Depok.
        </p>
      </div>

      {/* Posts */}
      <div className="space-y-10">
        {posts.map((post) => (
          <article key={post.title} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="text-3xl shrink-0">{post.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-lg md:text-xl font-bold text-stone-900">{post.title}</h2>
                    <span className="text-xs text-stone-400 shrink-0">{post.date}</span>
                  </div>
                  <p className="text-sm text-stone-500 italic mb-4">{post.excerpt}</p>
                  <div className="text-sm text-stone-600 space-y-2 leading-relaxed">
                    {post.content.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter */}
      <div className="text-center mt-12 p-8 bg-gradient-to-br from-rose-50 to-rose-100/50 rounded-2xl border border-rose-200">
        <h3 className="font-bold text-rose-800 text-lg mb-2">🍓 Dapatkan tips strawberry mingguan!</h3>
        <p className="text-stone-500 text-sm mb-4">Resep, manfaat kesehatan, dan promo khusus — langsung ke emailmu.</p>
        <form
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => { e.preventDefault(); alert("Terima kasih sudah berlangganan! 🍓"); }}
        >
          <input
            type="email"
            placeholder="Masukkan email..."
            required
            className="flex-1 px-4 py-2.5 rounded-full border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm rounded-full transition-colors"
          >
            🍓 Langganan
          </button>
        </form>
      </div>
    </div>
  );
}
