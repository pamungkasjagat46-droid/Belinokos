"use client";
import { useState } from "react";

export default function AppPage() {
  const [menu, setMenu] = useState("beli");

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "white", fontFamily: "sans-serif", padding: 20 }}>
      <h1 style={{ color: "#facc15" }}>BELINOKOS</h1>
      <p>Toko Nomor Online - Saldo Rp 0</p>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "20px 0" }}>
        <button onClick={() => setMenu("beli")} style={{ padding: "10px 16px", borderRadius: 10, background: menu === "beli" ? "#facc15" : "#1e293b", color: menu === "beli" ? "black" : "white", border: "none", cursor: "pointer" }}>Beli Nomor</button>
        <button onClick={() => setMenu("riwayat")} style={{ padding: "10px 16px", borderRadius: 10, background: menu === "riwayat" ? "#facc15" : "#1e293b", color: menu === "riwayat" ? "black" : "white", border: "none", cursor: "pointer" }}>Riwayat</button>
        <button onClick={() => setMenu("saldo")} style={{ padding: "10px 16px", borderRadius: 10, background: menu === "saldo" ? "#facc15" : "#1e293b", color: menu === "saldo" ? "black" : "white", border: "none", cursor: "pointer" }}>Isi Saldo</button>
        <button onClick={() => setMenu("bantuan")} style={{ padding: "10px 16px", borderRadius: 10, background: menu === "bantuan" ? "#facc15" : "#1e293b", color: menu === "bantuan" ? "black" : "white", border: "none", cursor: "pointer" }}>Bantuan</button>
      </div>

      {menu === "beli" && (
        <div style={{ display: "grid", gap: 10 }}>
          <div style={{ background: "#1e293b", padding: 16, borderRadius: 12 }}>Telegram - Rp 2.000</div>
          <div style={{ background: "#1e293b", padding: 16, borderRadius: 12 }}>WhatsApp - Rp 3.000</div>
          <div style={{ background: "#1e293b", padding: 16, borderRadius: 12 }}>Instagram - Rp 2.500</div>
          <div style={{ background: "#1e293b", padding: 16, borderRadius: 12 }}>TikTok - Rp 2.500</div>
        </div>
      )}
      {menu === "riwayat" && <p>Belum ada riwayat transaksi.</p>}
      {menu === "saldo" && <p>Isi Saldo via QRIS. Saldo otomatis masuk.</p>}
      {menu === "bantuan" && <p>Hubungi CS via WhatsApp / Telegram.</p>}
    </div>
  );
}
