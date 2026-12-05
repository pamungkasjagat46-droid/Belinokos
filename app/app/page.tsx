"use client";
import { useState } from "react";

const SERVICES = [
  { name: "Telegram", price: 2500, stock: 125 },
  { name: "WhatsApp", price: 5000, stock: 89 },
  { name: "Instagram", price: 3500, stock: 64 },
  { name: "Facebook", price: 3000, stock: 42 },
  { name: "TikTok", price: 4000, stock: 71 },
  { name: "Gmail", price: 2000, stock: 200 },
];

export default function AppPage() {
  const [tab, setTab] = useState("beli");
  const [saldo] = useState(0);

  const menuBtn = (id: string, label: string) => (
    <button
      key={id}
      onClick={() => setTab(id)}
      style={{
        width: "100%", textAlign: "left", padding: "12px 14px",
        borderRadius: 10, border: "none", cursor: "pointer",
        background: tab === id ? "#f43f5e" : "#1e293b",
        color: "white", fontWeight: 600, marginBottom: 8,
      }}
    >
      {label} {tab === id ? "◀" : ""}
    </button>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "white", padding: 16, fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 500, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <b style={{ fontSize: 22 }}>BELINOKOS</b>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ background: "#1e293b", padding: "6px 12px", borderRadius: 20 }}>Rp {saldo}</span>
            <button onClick={() => setTab("beli")} style={{ background: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: 20, cursor: "pointer" }}>Keluar</button>
          </div>
        </div>

        <div style={{ background: "#1e293b", padding: 14, borderRadius: 14, marginBottom: 16 }}>
          <b>MENU</b>
          <div style={{ marginTop: 10 }}>
            {menuBtn("beli", "🛒 Beli Nomor")}
            {menuBtn("riwayat", "📜 Riwayat")}
            {menuBtn("saldo", "💰 Isi Saldo")}
            {menuBtn("bantuan", "❓ Bantuan")}
          </div>
        </div>

        {tab === "beli" && (
          <div>
            <h3>Beli Nomor</h3>
            {SERVICES.map((s) => (
              <div key={s.name} style={{ background: "#1e293b", padding: 14, borderRadius: 12, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div><b>{s.name}</b><div style={{ fontSize: 13, opacity: 0.7 }}>Stok: {s.stock} • Rp {s.price.toLocaleString("id-ID")}</div></div>
                <button onClick={() => alert(`Beli ${s.name} - Rp ${s.price}`)} style={{ background: "#22c55e", border: "none", color: "white", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontWeight: 700 }}>Beli</button>
              </div>
            ))}
          </div>
        )}

        {tab === "riwayat" && (
          <div style={{ background: "#1e293b", padding: 16, borderRadius: 12 }}>
            <h3>Riwayat Pesanan</h3>
            <p style={{ opacity: 0.7 }}>Belum ada pesanan. Beli nomor dulu yuk!</p>
            <button onClick={() => setTab("beli")} style={{ background: "#f43f5e", border: "none", color: "white", padding: "10px 16px", borderRadius: 8, cursor: "pointer" }}>Beli Nomor</button>
          </div>
        )}

        {tab === "saldo" && (
          <div style={{ background: "#1e293b", padding: 16, borderRadius: 12 }}>
            <h3>Isi Saldo</h3>
            <p>Saldo kamu: <b>Rp {saldo}</b></p>
            {[10000, 20000, 50000, 100000].map((n) => (
              <button key={n} onClick={() => alert(`Top up Rp ${n.toLocaleString("id-ID")}`)} style={{ width: "100%", padding: 12, marginBottom: 8, borderRadius: 8, border: "none", background: "#0ea5e9", color: "white", fontWeight: 700, cursor: "pointer" }}>Rp {n.toLocaleString("id-ID")}</button>
            ))}
          </div>
        )}

        {tab === "bantuan" && (
          <div style={{ background: "#1e293b", padding: 16, borderRadius: 12 }}>
            <h3>Cara Beli</h3>
            <p>1. Isi saldo dulu<br />2. Pilih layanan (Telegram / WA)<br />3. Klik Beli, nomor muncul<br />4. Masukkan kode OTP</p>
            <button onClick={() => setTab("beli")} style={{ background: "#22c55e", border: "none", color: "white", padding: "10px 16px", borderRadius: 8, cursor: "pointer" }}>Mulai Beli</button>
          </div>
        )}
      </div>
    </div>
  );
}
