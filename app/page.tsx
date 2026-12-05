"use client"
import { useState, useEffect, useRef } from "react"

type Service = { id: string; name: string; code: string; price: number; stock: number; country: string }
type Order = { id: string; phone: string; service: string; otp: string | null; status: string; expiresAt: number }

const COUNTRIES = [
  { code: "ID", name: "Indonesia", flag: "🇮🇩" },
  { code: "US", name: "Amerika", flag: "🇺🇸" },
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "BR", name: "Brazil", flag: "🇧🇷" },
  { code: "PH", name: "Filipina", flag: "🇵🇭" },
]

const MOCK_SERVICES: Service[] = [
  { id: "wa-id", name: "WhatsApp", code: "wa", price: 3500, stock: 124, country: "ID" },
  { id: "tg-id", name: "Telegram", code: "tg", price: 2500, stock: 98, country: "ID" },
  { id: "go-id", name: "Google / Gmail", code: "go", price: 4500, stock: 76, country: "ID" },
  { id: "wa-us", name: "WhatsApp", code: "wa", price: 6000, stock: 54, country: "US" },
  { id: "tg-us", name: "Telegram", code: "tg", price: 4000, stock: 61, country: "US" },
  { id: "go-us", name: "Google / Gmail", code: "go", price: 7500, stock: 32, country: "US" },
]

export default function Home() {
  const [country, setCountry] = useState("ID")
  const [search, setSearch] = useState("")
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES)
  const [selected, setSelected] = useState<Service | null>(MOCK_SERVICES[0])
  const [balance, setBalance] = useState(0)
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [msg, setMsg] = useState("")
  const timerRef = useRef<any>(null)

  // Countdown
  useEffect(() => {
    if (!order) return
    const tick = () => {
      const left = Math.max(0, Math.floor((order.expiresAt - Date.now()) / 1000))
      setTimeLeft(left)
      if (left <= 0) clearInterval(timerRef.current)
    }
    tick()
    timerRef.current = setInterval(tick, 1000)
    return () => clearInterval(timerRef.current)
  }, [order])

  // Polling OTP tiap 4 detik
  useEffect(() => {
    if (!order || order.status !== "waiting") return
    const poll = setInterval(async () => {
      try {
        const res = await fetch(`/api/order/check-otp/${order.id}`)
        const data = await res.json()
        if (data?.otp) {
          setOrder((p) => p ? { ...p, otp: data.otp, status: "done" } : p)
          setMsg("OTP DITERIMA! ✅")
          if (typeof Audio !== "undefined") {
            try { new Audio("/notif.mp3").play().catch(() => {}) } catch {}
          }
          clearInterval(poll)
        }
      } catch {}
    }, 4000)
    return () => clearInterval(poll)
  }, [order?.id, order?.status])

  const filtered = services.filter(s => s.country === country && s.name.toLowerCase().includes(search.toLowerCase()))

  async function handleBuy() {
    if (!selected) return
    if (balance < selected.price) { setMsg("Saldo kurang. Top Up dulu di menu History."); return }
    setLoading(true); setMsg("")
    try {
      const res = await fetch("/api/order/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId: selected.id }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "Gagal order")
      // Jika API belum jadi, pakai data dummy biar tampilan tetap jalan
      const newOrder: Order = {
        id: data?.order?.id || "ORD-" + Date.now(),
        phone: data?.order?.phone || "+62 812-XXXX-XXXX",
        service: selected.name,
        otp: null,
        status: "waiting",
        expiresAt: Date.now() + 10 * 60 * 1000,
      }
      setOrder(newOrder)
      setBalance((b) => b - selected.price)
      setMsg("Order berhasil! Menunggu OTP...")
    } catch (e: any) {
      // Fallback demo biar lu bisa liat tampilannya walau API belum jadi
      const demo: Order = {
        id: "DEMO-" + Date.now(),
        phone: "+62 812-3456-7890",
        service: selected.name,
        otp: null,
        status: "waiting",
        expiresAt: Date.now() + 10 * 60 * 1000,
      }
      setOrder(demo)
      setMsg("Mode Demo: API belum jadi, ini tampilan order-nya. Lanjut ke Step API ya.")
    } finally { setLoading(false) }
  }

  async function handleCancel() {
    if (!order) return
    try { await fetch(`/api/order/cancel/${order.id}`, { method: "POST" }) } catch {}
    setOrder(null); setMsg("Order dibatalkan, saldo akan di-refund.")
  }

  const copy = (t: string) => { navigator.clipboard.writeText(t); setMsg("Disalin!") }

  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl md:text-3xl font-black">NOKOS<span className="text-green-400">.ID</span></h1><p className="text-sm text-slate-400">Nomor OTP Murah • WhatsApp • Telegram • Google</p></div>
          <div className="bg-white/10 rounded-full px-4 py-2 text-sm font-bold">Saldo: Rp {balance.toLocaleString("id-ID")} <a href="/history" className="ml-2 bg-green-500 text-black px-3 py-1 rounded-full text-xs">Top Up</a></div>
        </header>

        {msg && <div className="mb-4 bg-yellow-400/10 border border-yellow-400/30 text-yellow-200 px-4 py-3 rounded-xl text-sm">{msg}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          {/* KIRI - BELI */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h2 className="font-bold mb-3">1. Pilih Negara</h2>
            <div className="flex gap-2 flex-wrap mb-4">
              {COUNTRIES.map(c => (
                <button key={c.code} onClick={() => setCountry(c.code)} className={`px-3 py-2 rounded-full text-sm border ${country === c.code ? "bg-green-500 text-black border-green-500 font-bold" : "bg-white/5 border-white/10"}`}>{c.flag} {c.name}</button>
              ))}
            </div>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari aplikasi: WhatsApp, Telegram..." className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 mb-3 outline-none" />
            <div className="grid grid-cols-2 gap-2 mb-4">
              {filtered.map(s => (
                <button key={s.id} onClick={() => setSelected(s)} className={`text-left p-3 rounded-xl border ${selected?.id === s.id ? "border-green-500 bg-green-500/10" : "border-white/10 bg-black/20"}`}>
                  <div className="font-bold text-sm">{s.name}</div>
                  <div className="text-green-400 font-black">Rp {s.price.toLocaleString("id-ID")}</div>
                  <div className="text-xs text-slate-400">Stok: {s.stock}</div>
                </button>
              ))}
              {filtered.length === 0 && <p className="text-slate-400 text-sm col-span-2">Tidak ada layanan.</p>}
            </div>
            <button onClick={handleBuy} disabled={loading || !selected} className="w-full bg-green-500 text-black font-black py-3 rounded-xl disabled:opacity-50">
              {loading ? "Memproses..." : selected ? `BELI ${selected.name} - Rp ${selected.price.toLocaleString("id-ID")}` : "Pilih Layanan"}
            </button>
            <p className="text-xs text-slate-500 mt-2 text-center">Auto-Refund jika OTP tidak masuk dalam 10 menit.</p>
          </section>

          {/* KANAN - LIVE OTP */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h2 className="font-bold mb-3">2. Live OTP Inbox</h2>
            {!order ? (
              <div className="h-64 flex flex-col items-center justify-center text-slate-500 text-center">
                <div className="text-5xl mb-3">📩</div>
                <p>Belum ada order aktif.</p><p className="text-sm">Beli dulu di kiri.</p>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center bg-black/30 rounded-xl p-3 mb-3">
                  <div><div className="text-xs text-slate-400">{order.service} • {order.id}</div><div className="font-mono font-bold text-lg">{order.phone}</div></div>
                  <button onClick={() => copy(order.phone)} className="bg-white/10 px-3 py-1.5 rounded-lg text-sm">Salin Nomor</button>
                </div>
                <div className="flex justify-between text-sm mb-2"><span>Status: <b className={order.status === "done" ? "text-green-400" : "text-yellow-300"}>{order.status === "done" ? "OTP Masuk" : "Menunggu OTP..."}</b></span><span>Sisa: <b>{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}</b></span></div>
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center mb-3">
                  {order.otp ? <><div className="text-4xl font-black tracking-[0.3em]">{order.otp}</div><button onClick={() => copy(order.otp!)} className="mt-2 bg-green-500 text-black px-4 py-1.5 rounded-full text-sm font-bold">Salin OTP</button></> : <p className="animate-pulse">Menunggu OTP... polling tiap 4 detik</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={handleCancel} className="flex-1 bg-red-500/20 border border-red-500/30 text-red-300 py-2.5 rounded-xl font-bold text-sm">Batal & Refund</button>
                  <a href="/history" className="flex-1 text-center bg-white/10 py-2.5 rounded-xl font-bold text-sm">Riwayat</a>
                </div>
              </div>
            )}
          </section>
        </div>
        <p className="text-center text-slate-500 text-xs mt-6">NOKOS.ID • <a href="/admin" className="underline">Admin</a> • <a href="/history" className="underline">History</a></p>
      </div>
    </main>
  )
}
