"use client";
import AdminLayout from "../../../../app/layout/adminLayout";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function TambahKategoriPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [newKategori, setNewKategori] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/admin/kategori", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ket_kategori: newKategori }),
            });
            if (res.ok) {
                alert("Kategori Berhasil Ditambahkan!");
                router.push("/admin/kategori");
            } else {
                alert("Gagal menambah kategori.");
            }
        } catch (error) {
            alert("Terjadi kesalahan koneksi.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AdminLayout>
            <div style={{ maxWidth: "520px" }}>
                {/* Back */}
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
                        display: "inline-flex",
                    }}
                >
                    ← Kembali ke Kategori
                </Link>

                <div className="glass-card animate-fade-in-up" style={{ overflow: "hidden" }}>
                    {/* Header */}
                    <div style={{
                        padding: "22px 28px",
                        borderBottom: "1px solid var(--border-subtle)",
                        background: "rgba(124,58,237,0.05)",
                    }}>
                        <h1 style={{ fontSize: "18px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                            🏷️ Tambah Kategori Baru
                        </h1>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                            Isi nama kategori yang ingin ditambahkan.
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
                                autoFocus
                                required
                                type="text"
                                className="form-input"
                                placeholder="Contoh: Sarana Prasarana, Kebersihan..."
                                value={newKategori}
                                onChange={(e) => setNewKategori(e.target.value)}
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
                                {isSubmitting ? "Menyimpan..." : "Simpan Kategori"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
