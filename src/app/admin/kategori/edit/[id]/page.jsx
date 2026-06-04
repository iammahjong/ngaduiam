"use client";
import AdminLayout from "../../../../../app/layout/adminLayout";
import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditKategoriPage() {
    const params = useParams();
    const router = useRouter();
    const idParam = params?.id;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState({ ket_kategori: "" });

    const fetchDetailKategori = useCallback(async () => {
        if (!idParam) return;
        try {
            const res = await fetch("/api/kategori");
            const data = await res.json();
            const category = Array.isArray(data) ? data.find(c => c.id_kategori.toString() === idParam) : null;
            if (category) {
                setFormData({ ket_kategori: category.ket_kategori });
            } else {
                alert("Data kategori tidak ditemukan.");
                router.push("/admin/kategori");
            }
        } catch (err) {
            console.error("Gagal load detail kategori", err);
        } finally {
            setIsLoading(false);
        }
    }, [idParam, router]);

    useEffect(() => { fetchDetailKategori(); }, [fetchDetailKategori]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/admin/kategori/${idParam}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                alert("Kategori Berhasil Diupdate!");
                router.push("/admin/kategori");
            } else {
                alert("Gagal mengupdate kategori.");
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
                <div style={{ padding: "80px", textAlign: "center", color: "var(--text-muted)" }}>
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
            <div style={{ maxWidth: "520px" }}>
                <Link
                    href="/admin/kategori"
                    style={{
                        display: "inline-flex", alignItems: "center", gap: "6px",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "12px",
                        padding: "8px 14px",
                        fontSize: "12px", fontWeight: "700",
                        color: "var(--text-secondary)",
                        textDecoration: "none",
                        marginBottom: "24px",
                    }}
                >
                    ← Kembali ke Kategori
                </Link>

                <div className="glass-card animate-fade-in-up" style={{ overflow: "hidden" }}>
                    <div style={{
                        padding: "22px 28px",
                        borderBottom: "1px solid var(--border-subtle)",
                        background: "rgba(124,58,237,0.05)",
                    }}>
                        <h1 style={{ fontSize: "18px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                            ✏️ Edit Kategori
                        </h1>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                            ID Kategori: #{idParam}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
                        <div>
                            <label style={{
                                display: "block", fontSize: "10px", fontWeight: "800",
                                letterSpacing: "0.1em", textTransform: "uppercase",
                                color: "var(--text-muted)", marginBottom: "10px"
                            }}>
                                Nama Kategori
                            </label>
                            <input
                                required
                                type="text"
                                className="form-input"
                                value={formData.ket_kategori}
                                onChange={(e) => setFormData({ ...formData, ket_kategori: e.target.value })}
                            />
                        </div>

                        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                            <Link
                                href="/admin/kategori"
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
