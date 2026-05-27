"use client";

// ─── Kontak ─── freshStrawberry 🍓

const WA = "https://wa.me/62819888840?text=Halo%20freshStrawberry!%20Saya%20mau%20tanya-tanya%20dulu...";
const WA_ORDER = "https://wa.me/62819888840?text=Halo%20freshStrawberry!%20Saya%20mau%20pesan!";

const faqs = [
  { q: "Area mana saja yang bisa dikirim?", a: "Saat ini kami melayani area Depok (Beji, Pancoran Mas, Cimanggis, Sawangan, Limo, Sukmajaya) dan sebagian Jakarta Selatan. Untuk area lain, silakan chat WhatsApp untuk konfirmasi." },
  { q: "Berapa minimal pemesanan strawberry?", a: "Minimal pemesanan Rp50.000 atau setara dengan 2 kotak strawberry Fresh. Untuk Premium, minimal 1 kotak." },
  { q: "Apakah ada biaya pengiriman?", a: "GRATIS ongkir untuk area Depok pada pembelian pertama! Selanjutnya dikenakan biaya tergantung jarak. Untuk area luar Depok, akan kami informasikan saat konfirmasi." },
  { q: "Bagaimana cara pembayaran?", a: "Transfer bank (BCA, Mandiri) atau QRIS. Pembayaran dilakukan setelah pesanan dikonfirmasi oleh tim kami." },
  { q: "Kapan waktu pengiriman?", a: "Pemesanan sebelum jam 09.00 pagi akan dikirim siang hari. Pemesanan setelah jam 09.00 akan dikirim besok pagi. Strawberry selalu dikirim fresh dalam cooler box." },
  { q: "Bisa pesan strawberry untuk acara / partai besar?", a: "Tentu! Kami melayani pesanan untuk acara, catering, cafe, dan dessert shop. Chat WhatsApp untuk harga khusus partai besar." },
];

export default function KontakPage() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-3">💬 Hubungi Kami</h1>
        <p className="text-stone-500 max-w-xl mx-auto">
          Pesan strawberry segar, tanya harga, atau sekadar ngobrol — kami di sini untukmu!
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-8 mb-16">
        {/* Contact Info */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border border-rose-200 rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-rose-700 mb-4">📞 Kontak Langsung</h2>
            <div className="space-y-4 text-sm">
              <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-rose-500 hover:text-rose-600">
                <span className="text-xl">💬</span>
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-stone-500">0819-8888-40</p>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <span className="text-xl">✉️</span>
                <div>
                  <p className="font-semibold text-stone-800">Email</p>
                  <p className="text-stone-500">hello@freshstrawberry.id</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">📍</span>
                <div>
                  <p className="font-semibold text-stone-800">Lokasi</p>
                  <p className="text-stone-500">Depok, Jawa Barat</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">🕐</span>
                <div>
                  <p className="font-semibold text-stone-800">Jam Operasional</p>
                  <p className="text-stone-500">Senin - Sabtu, 07.00 - 18.00</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <a
            href={WA_ORDER}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center p-5 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-2xl transition-colors shadow-sm"
          >
            💬 Pesan Sekarang via WhatsApp
          </a>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-3">
          <div className="bg-white border border-rose-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-bold text-rose-700 text-lg mb-4">✉️ Kirim Pesan</h2>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const data = new FormData(form);
                const name = data.get("name");
                const email = data.get("email");
                const message = data.get("message");
                const waMsg = `Halo%20freshStrawberry!%0ASaya%20${encodeURIComponent(String(name || ''))}%0AEmail:%20${encodeURIComponent(String(email || ''))}%0A%0A${encodeURIComponent(String(message || ''))}`;
                window.open(`https://wa.me/62819888840?text=${waMsg}`, "_blank");
              }}
            >
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Nama</label>
                <input name="name" required className="w-full px-4 py-2.5 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400" placeholder="Nama kamu..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
                <input name="email" type="email" required className="w-full px-4 py-2.5 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400" placeholder="email@kamu.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Pesan</label>
                <textarea name="message" required rows={4} className="w-full px-4 py-2.5 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none" placeholder="Ada yang bisa kami bantu?" />
              </div>
              <button type="submit" className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-xl transition-colors">
                Kirim via WhatsApp 💬
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <h2 className="text-2xl font-bold text-stone-900 text-center mb-8">❓ Pertanyaan Umum</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq) => (
          <details key={faq.q} className="bg-white border border-rose-200 rounded-2xl group shadow-sm">
            <summary className="px-6 py-4 font-medium text-rose-700 cursor-pointer list-none flex items-center justify-between group-open:border-b group-open:border-rose-100">
              <span>{faq.q}</span>
              <span className="text-rose-400 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="px-6 py-4 text-sm text-stone-600 leading-relaxed">
              {faq.a}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
