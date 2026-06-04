"use client";
import AdminLayout from "../../../../../app/layout/adminLayout";
import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditSiswaPage() {
    const params = useParams();
    const router = useRouter();
    const nis = params?.nis;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState({ nis: "", nama: "", kelas: "", password: "" });

    const fetchDetailSiswa = useCallback(async () => {
        if (!nis) return;
        try {
            // Ambil semua siswa tanpa filter search, lalu cari berdasarkan NIS di client
            // (API search hanya mencari berdasarkan nama, bukan NIS)
            const res = await fetch("/api/admin/siswa");
            const data = await res.json();
            const student = Array.isArray(data) ? data.find(s => s.nis.toString() === nis) : null;
            if (student) {
                setFormData({ nis: student.nis.toString(), nama: student.nama, kelas: student.kelas, password: "" });
            } else {
                alert("Data siswa tidak ditemukan.");
                router.push("/admin/siswa");
            }
        } catch (err) {
            console.error("Gagal load detail siswa", err);
        } finally {
            setIsLoading(false);
        }
    }, [nis, router]);

    useEffect(() => { fetchDetailSiswa(); }, [fetchDetailSiswa]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/admin/siswa/${formData.nis}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                alert("Data Siswa Berhasil Diupdate!");
                router.push("/admin/siswa");
            } else {
                const errData = await res.json();
                alert(errData.message || "Gagal memproses data.");
            }
        } catch (error) {
            alert("Terjadi kesalahan koneksi.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <AdminLayout>
                <div style={{ padding: "80px", textAlign: "center" }}>
                    <div style={{
                        width: "20px", height: "20px",
                        border: "2px solid rgba(124,58,237,0.3)",
                        borderTopColor: "#7c3aed", borderRadius: "50%",
                        display: "inline-block",
                        animation: "spin 0.8s linear infinite"
                    }} />
                    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div style={{ maxWidth: "560px" }}>
                <Link
                    href="/admin/siswa"
                    style={{
                        display: "inline-flex", alignItems: "center", gap: "6px",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "12px", padding: "8px 14px",
                        fontSize: "12px", fontWeight: "700",
                        color: "var(--text-secondary)", textDecoration: "none",
                        marginBottom: "24px",
                    }}
                >
                    ← Kembali ke Data Siswa
                </Link>

                <div className="glass-card animate-fade-in-up" style={{ overflow: "hidden" }}>
                    <div style={{
                        padding: "22px 28px",
                        borderBottom: "1px solid var(--border-subtle)",
                        background: "rgba(124,58,237,0.05)",
                    }}>
                        <h1 style={{ fontSize: "18px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                            ✏️ Edit Data Siswa
                        </h1>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                            NIS: {formData.nis}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                        {/* NIS (disabled) */}
                        <div>
                            <label style={{
                                display: "block", fontSize: "10px", fontWeight: "800",
                                letterSpacing: "0.1em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px"
                            }}>
                                NIS (ID Sistem)
                            </label>
                            <input
                                disabled
                                type="number"
                                className="form-input"
                                value={formData.nis}
                                style={{ opacity: 0.4, cursor: "not-allowed" }}
                            />
                        </div>

                        {/* Nama */}
                        <div>
                            <label style={{
                                display: "block", fontSize: "10px", fontWeight: "800",
                                letterSpacing: "0.1em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px"
                            }}>
                                Nama Lengkap
                            </label>
                            <input
                                required
                                type="text"
                                className="form-input"
                                value={formData.nama}
                                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                            />
                        </div>

                        {/* Kelas */}
                        <div>
                            <label style={{
                                display: "block", fontSize: "10px", fontWeight: "800",
                                letterSpacing: "0.1em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px"
                            }}>
                                Kelas & Jurusan
                            </label>
                            <input
                                required
                                type="text"
                                className="form-input"
                                placeholder="Contoh: XII TKJ 1"
                                value={formData.kelas}
                                onChange={(e) => setFormData({ ...formData, kelas: e.target.value })}
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label style={{
                                display: "flex", alignItems: "center", gap: "8px",
                                fontSize: "10px", fontWeight: "800",
                                letterSpacing: "0.1em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px",
                            }}>
                                Password
                                <span style={{
                                    fontSize: "9px", fontWeight: "600",
                                    color: "#a78bfa", background: "rgba(124,58,237,0.1)",
                                    padding: "2px 8px", borderRadius: "99px",
                                    textTransform: "none", letterSpacing: "normal",
                                }}>
                                    Kosongkan jika tidak diubah
                                </span>
                            </label>
                            <input
                                type="password"
                                className="form-input"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="••••••••"
                            />
                        </div>

                        <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                            <Link
                                href="/admin/siswa"
                                className="btn-secondary"
                                style={{ flex: 1, textAlign: "center", textDecoration: "none", padding: "12px" }}
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-primary"
                                style={{ flex: 1 }}
                            >
                                {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
