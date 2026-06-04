"use client";
import { useState, useEffect } from "react";
import SiswaLayout from "../../../app/layout/siswaLayout";
import { useRouter } from "next/navigation";

export default function FormAspirasi() {
    const router = useRouter();
    const [categories, setCategories] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({ id_kategori: "", lokasi: "", ket: "" });

    useEffect(() => {
        fetch("/api/kategori")
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.error("Gagal load kategori"));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/siswa/aspirasi", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, id_kategori: parseInt(formData.id_kategori) }),
            });
            const result = await res.json();
            if (res.ok) {
                alert("Laporan berhasil dikirim!");
                router.push("/siswa/riwayat");
            } else {
                alert(`Gagal: ${result.message || "Terjadi kesalahan"}`);
            }
        } catch (error) {
            alert("Kesalahan koneksi ke server.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SiswaLayout>
            <div style={{ maxWidth: "620px" }}>
                {/* Header */}
                <div className="animate-fade-in-up" style={{ marginBottom: "32px" }}>
                    <h1 style={{
                        fontSize: "26px", fontWeight: "800", color: "var(--text-primary)",
                        letterSpacing: "-0.03em", marginBottom: "8px"
                    }}>
                        Sampaikan Aspirasi ✍️
                    </h1>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.6" }}>
                        Laporanmu membantu kami memperbaiki fasilitas sekolah dengan lebih cepat.
                    </p>
                </div>

                {/* Form Card */}
                <div className="glass-card animate-fade-in-up-delay-1" style={{ padding: "32px" }}>
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>

                        {/* Kategori */}
                        <div>
                            <label style={{
                                display: "block", fontSize: "11px", fontWeight: "800",
                                letterSpacing: "0.08em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px"
                            }}>
                                Kategori Masalah
                            </label>
                            <select
                                required
                                className="form-input"
                                value={formData.id_kategori}
                                onChange={(e) => setFormData({ ...formData, id_kategori: e.target.value })}
                            >
                                <option value="">Pilih Kategori...</option>
                                {categories.map(c => (
                                    <option key={c.id_kategori} value={c.id_kategori}>{c.ket_kategori}</option>
                                ))}
                            </select>
                        </div>

                        {/* Lokasi */}
                        <div>
                            <label style={{
                                display: "block", fontSize: "11px", fontWeight: "800",
                                letterSpacing: "0.08em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px"
                            }}>
                                Lokasi Kejadian
                            </label>
                            <input
                                required
                                type="text"
                                className="form-input"
                                placeholder="Contoh: Lab Komputer, Kantin, Kelas XI..."
                                value={formData.lokasi}
                                onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                            />
                        </div>

                        {/* Detail */}
                        <div>
                            <label style={{
                                display: "block", fontSize: "11px", fontWeight: "800",
                                letterSpacing: "0.08em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px"
                            }}>
                                Detail Laporan
                            </label>
                            <textarea
                                required
                                rows={5}
                                className="form-input"
                                placeholder="Jelaskan secara singkat dan jelas kondisi yang kamu temukan..."
                                value={formData.ket}
                                onChange={(e) => setFormData({ ...formData, ket: e.target.value })}
                                style={{ resize: "vertical" }}
                            />
                        </div>

                        {/* Info Box */}
                        <div style={{
                            background: "rgba(124,58,237,0.08)",
                            border: "1px solid rgba(124,58,237,0.2)",
                            borderRadius: "14px",
                            padding: "14px 18px",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "12px",
                        }}>
                            <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "1px" }}>💡</span>
                            <p style={{ fontSize: "12px", color: "#c4b5fd", lineHeight: "1.6" }}>
                                Semakin detail laporan kamu, semakin mudah admin menindaklanjuti. Kamu bisa cek status di menu <strong>Riwayat Saya</strong>.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-primary"
                            style={{ width: "100%", fontSize: "14px", padding: "15px" }}
                        >
                            {isSubmitting ? (
                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                                    <span style={{
                                        width: "16px", height: "16px",
                                        border: "2px solid rgba(255,255,255,0.3)",
                                        borderTopColor: "white", borderRadius: "50%",
                                        display: "inline-block",
                                        animation: "spin 0.8s linear infinite"
                                    }} />
                                    Mengirim Laporan...
                                </span>
                            ) : "Kirim Laporan 🚀"}
                        </button>
                    </form>
                </div>
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </SiswaLayout>
    );
}