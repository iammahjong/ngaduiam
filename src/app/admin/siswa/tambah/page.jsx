"use client";
import AdminLayout from "../../../../app/layout/adminLayout";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const fields = [
    { key: "nis", label: "NIS (ID Sistem)", type: "number", placeholder: "Masukkan NIS..." },
    { key: "nama", label: "Nama Lengkap", type: "text", placeholder: "Nama lengkap siswa..." },
    { key: "kelas", label: "Kelas & Jurusan", type: "text", placeholder: "Contoh: XII TKJ 1" },
    { key: "password", label: "Password", type: "password", placeholder: "Password siswa..." },
];

export default function TambahSiswaPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({ nis: "", nama: "", kelas: "", password: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/admin/siswa", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                alert("Siswa Berhasil Ditambah!");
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
                            👥 Tambah Siswa Baru
                        </h1>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                            Formulir pendaftaran data siswa ke sistem.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
                        {fields.map((field) => (
                            <div key={field.key}>
                                <label style={{
                                    display: "block", fontSize: "10px", fontWeight: "800",
                                    letterSpacing: "0.1em", textTransform: "uppercase",
                                    color: "var(--text-muted)", marginBottom: "10px"
                                }}>
                                    {field.label}
                                </label>
                                <input
                                    required
                                    type={field.type}
                                    className="form-input"
                                    placeholder={field.placeholder}
                                    value={formData[field.key]}
                                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                                />
                            </div>
                        ))}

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
                                {isSubmitting ? "Menyimpan..." : "Simpan Data"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
