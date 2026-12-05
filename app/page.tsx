export default function Home() {
  return (
    <main className="min-h-screen p-6 max-w-5xl mx-auto">
      <div className="bg-orange-600 text-white rounded-2xl p-8 text-center">
        <h1 className="text-4xl font-bold">Belinokos</h1>
        <p className="mt-2 text-orange-100">Kost nyaman di Tamansari, Banyuwangi</p>
        <a href="https://wa.me/6281234567890" className="inline-block mt-6 bg-white text-orange-700 font-bold px-6 py-3 rounded-full">
          Booking via WhatsApp
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white p-5 rounded-xl shadow">Kamar Bersih<br/><span className="text-sm text-gray-500">AC, WiFi, Kamar Mandi Dalam</span></div>
        <div className="bg-white p-5 rounded-xl shadow">Harga Transparan<br/><span className="text-sm text-gray-500">Mulai Rp 500rb / bulan</span></div>
        <div className="bg-white p-5 rounded-xl shadow">Lokasi Strategis<br/><span className="text-sm text-gray-500">Dekat Kampus & Kota</span></div>
      </div>
    </main>
  );
}
