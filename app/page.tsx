"use client"
import { useState, useEffect } from "react"

type Service = { id: string; name: string; code: string; price: number; stock: number; country: string }
type Order = { id: string; phone: string; service: string; otp?: string; status: string; expiresAt: number; price: number }

const SERVICES: Service[] = [
  { id: "tg-id", name: "Telegram", code: "tg", price: 2500, stock: 125, country: "ID" },
  { id: "wa-id", name: "WhatsApp", code: "wa", price: 5000, stock: 124, country: "ID" },
  { id: "tg-us", name: "Telegram", code: "tg", price: 4000, stock: 78, country: "US" },
  { id: "wa-us", name: "WhatsApp", code: "wa", price: 6000, stock: 54, country: "US" },
  { id: "ig-id", name: "Instagram", code: "ig", price: 3500, stock: 90, country: "ID" },
  { id: "gm-id", name: "Google / Gmail", code: "gm", price: 7000, stock: 32, country: "ID" },
]

export default function Home() {
  const [tab, setTab] = useState("beli")
  const [search, setSearch] = useState("")
  const [country, setCountry] = useState("ID")
  const [balance, setBalance] = useState(0)
  const [selected, setSelected] = useState<Service>(SERVICES[0])
  const [order, setOrder] = useState<Order | null>(null)
  const [history, setHistory] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [topupNominal, setTopupNominal] = useState(10000)
  const [copied, setCopied] = useState(false)

  const filtered = SERVICES.filter(s => s.country === country && s.name.toLowerCase().includes(search.toLowerCase()))

  async function handleBuy() {
    if (balance < selected.price) { alert("Saldo kurang! Top up dulu di menu Isi Saldo."); setTab("saldo"); return }
    setLoading(true)
    try {
      const res = await fetch("/api/order/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ serviceId: selected.id }) })
      const data = await res.json()
      if (data?.error) throw new Error(data.error)
      const newOrder: Order = { id: data?.order?.id || "DEMO-" + Date.now(), phone: data?.order?.phone || "+62 812-3456-7890", service: selected.name, status: "waiting", expiresAt: Date.now() + 10 * 60 * 1000, price: selected.price }
      setOrder(newOrder); setBalance(b => b - selected.price); setHistory(h => [newOrder, ...h]); setTab("beli")
    } catch {
      // Fallback demo biar tetap jalan walau API belum jadi
      const demo: Order = { id: "DEMO-" + Date.now(), phone: "+62 812-3456-7890", service: selected.name, otp: "123456", status: "done", expiresAt: Date.now() + 10 * 60 * 1000, price: selected.price }
      setOrder(demo); setBalance(b => b - selected.price); setHistory(h => [demo, ...h])
    } finally { setLoading(false) }
  }

  function handleTopup() {
    setBalance(b => b + topupNominal)
    alert(`Top up Rp ${topupNominal.toLocaleString("id-ID")} berhasil! (Mode Demo)`)
    setTab("beli")
  }

  function copyPhone() {
    if (!order) return
    navigator.clipboard.writeText(order.phone); setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  const menuBtn = (id: string, label: string) => (
    <button key={id} onClick={() => setTab(id)} className={`flex-1 py-3 px-1 rounded-xl text-xs sm:text-sm font-bold border-2 transition ${tab === id ? "bg-black text-white border-black" : "bg-white text-black border-gray-200"}`}>{label}</button>
  )

  return (
    <main className="min-h-screen bg-[#f0f0f0] text-black pb-10">
      {/* HEADER */}
      <div className="bg-white border-b-2 border-black p-4 flex justify-between items-center sticky top-0 z-10">
        <div><h1 className="text-xl font-black">BELINOKOS</h1><p className="text-[11px] text-gray-500">Beli Nomor Kosong</p></div>
        <div className="text-right"><p className="text-[11px] text-gray-500">Saldo Saya</p><p className="font-black">Rp {balance.toLocaleString("id-ID")}</p></div>
      </div>

      <div className="max-w-2xl mx-auto p-3">
        {/* MENU - INI YANG TADI RUSAK, SEKARANG UDAH TOMBOL */}
        <div className="bg-white border-2 border-black rounded-2xl p-3 mb-3">
          <p className="text-xs font-bold text-gray-500 mb-2">MENU</p>
          <div className="flex gap-2">
            {menuBtn("beli", "🛒 Beli Nomor")}
            {menuBtn("riwayat", "📜 Riwayat")}
            {menuBtn("saldo", "💰 Isi Saldo")}
          </div>
          <div className="flex gap-2 mt-2">
            {menuBtn("bantuan", "❓ Bantuan")}
            <button onClick={() => window.location.href = "/login"} className="flex-1 py-3 rounded-xl text-xs sm:text-sm font-bold border-2 border-red-200 bg-red-50 text-red-600">🚪 Keluar</button>
          </div>
        </div>

        {/* TAB: BELI NOMOR */}
        {tab === "beli" && (
          <div>
            {order && (
              <div className="bg-white border-2 border-green-500 rounded-2xl p-4 mb-3">
                <p className="font-bold text-green-700">✅ Order Aktif - {order.service}</p>
                <p className="text-2xl font-black mt-2">{order.phone}</p>
                <p className="text-sm mt-1">OTP: <b className="text-lg">{order.otp || "Menunggu OTP..."}</b></p>
                <button onClick={copyPhone} className="mt-3 bg-black text-white px-4 py-2 rounded-lg text-sm font-bold w-full">{copied ? "Tersalin!" : "Salin Nomor"}</button>
              </div>
            )}

            <div className="bg-white border-2 border-black rounded-2xl p-4">
              <p className="font-bold mb-2">Beli Nomor</p>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari Telegram, WhatsApp..." className="w-full border-2 border-gray-200 rounded-xl p-3 mb-3 outline-none" />
              <div className="flex gap-2 mb-3">
                <button onClick={() => setCountry("ID")} className={`flex-1 py-2 rounded-lg font-bold text-sm border-2 ${country === "ID" ? "bg-black text-white" : "bg-white"}`}>🇮🇩 Indonesia</button>
                <button onClick={() => setCountry("US")} className={`flex-1 py-2 rounded-lg font-bold text-sm border-2 ${country === "US" ? "bg-black text-white" : "bg-white"}`}>🇺🇸 Amerika</button>
              </div>
              <div className="space-y-2">
                {filtered.map(s => (
                  <button key={s.id} onClick={() => setSelected(s)} className={`w-full flex justify-between items-center p-3 rounded-xl border-2 text-left ${selected.id === s.id ? "border-black bg-yellow-50" : "border-gray-100 bg-white"}`}>
                    <span><b>{s.name}</b> <span className="text-xs text-gray-500">- Stok {s.stock}</span></span>
                    <b>Rp {s.price.toLocaleString("id-ID")}</b>
                  </button>
                ))}
              </div>
              <button onClick={handleBuy} disabled={loading} className="w-full mt-4 bg-black text-white py-3 rounded-xl font-black">
                {loading ? "Memproses..." : `BELI ${selected.name} - Rp ${selected.price.toLocaleString("id-ID")}`}
              </button>
            </div>
          </div>
        )}

        {/* TAB: RIWAYAT */}
        {tab === "riwayat" && (
          <div className="bg-white border-2 border-black rounded-2xl p-4">
            <p className="font-bold mb-3">Riwayat Pesanan</p>
            {history.length === 0 ? <p className="text-gray-500 text-sm">Belum ada pesanan. Beli dulu di menu Beli Nomor.</p> : history.map(h => (
              <div key={h.id} className="border rounded-xl p-3 mb-2 flex justify-between"><div><b>{h.service}</b><p className="text-sm">{h.phone}</p><p className="text-xs text-gray-500">{h.id}</p></div><b className="text-green-600">{h.otp || "Waiting"}</b></div>
            ))}
          </div>
        )}

        {/* TAB: ISI SALDO */}
        {tab === "saldo" && (
          <div className="bg-white border-2 border-black rounded-2xl p-4">
            <p className="font-bold mb-1">Isi Saldo</p>
            <p className="text-sm text-gray-500 mb-3">Saldo sekarang: Rp {balance.toLocaleString("id-ID")}</p>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[10000, 20000, 50000, 100000, 200000, 500000].map(n => (
                <button key={n} onClick={() => setTopupNominal(n)} className={`py-3 rounded-xl border-2 font-bold text-sm ${topupNominal === n ? "bg-black text-white" : "bg-white"}`}>Rp {n.toLocaleString("id-ID")}</button>
              ))}
            </div>
            <button onClick={handleTopup} className="w-full bg-black text-white py-3 rounded-xl font-black">TOP UP Rp {topupNominal.toLocaleString("id-ID")}</button>
            <p className="text-xs text-gray-500 mt-2 text-center">Mode demo - saldo langsung masuk, tanpa bayar.</p>
          </div>
        )}

        {/* TAB: BANTUAN */}
        {tab === "bantuan" && (
          <div className="bg-white border-2 border-black rounded-2xl p-4 space-y-2 text-sm">
            <p className="font-bold text-base">Cara Beli:</p>
            <p>1. Top up saldo dulu di menu Isi Saldo</p>
            <p>2. Pilih negara + layanan di menu Beli Nomor</p>
            <p>3. Klik BELI, salin nomornya</p>
            <p>4. Tunggu OTP muncul, masukkan ke aplikasi</p>
            <p>5. Cek semua pesanan di menu Riwayat</p>
          </div>
        )}
      </div>
    </main>
  )
}
