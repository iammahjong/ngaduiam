"use client";
import AdminLayout from "../../../app/layout/adminLayout";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function KategoriPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchKategori = async () => {
        try {
            const res = await fetch("/api/kategori");
            const data = await res.json();
            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Gagal load kategori:", error);
            setCategories([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchKategori(); }, []);

    const handleDelete = async (id) => {
        if (!confirm("Hapus kategori ini? Laporan yang terkait mungkin akan terdampak.")) return;
        try {
            const res = await fetch(`/api/admin/kategori/${id}`, { method: "DELETE" });
            if (res.ok) fetchKategori();
        } catch (error) {
            alert("Gagal menghapus");
        }
    };

    const colors = [
        { bg: "rgba(124,58,237,0.12)", border: "rgba(124,58,237,0.25)", text: "#c4b5fd", dot: "#7c3aed" },
        { bg: "rgba(6,182,212,0.1)", border: "rgba(6,182,212,0.2)", text: "#22d3ee", dot: "#06b6d4" },
        { bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.2)", text: "#34d399", dot: "#10b981" },
        { bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.2)", text: "#fbbf24", dot: "#f59e0b" },
        { bg: "rgba(244,63,94,0.1)", border: "rgba(244,63,94,0.2)", text: "#fb7185", dot: "#f43f5e" },
    ];

    return (
        <AdminLayout>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

                {/* Header */}
                <div className="animate-fade-in-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
                    <div>
                        <h1 style={{ fontSize: "22px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "4px" }}>
                            Kategori Pengaduan
                        </h1>
                        <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                            Kelola jenis kategori yang tersedia untuk siswa.
                        </p>
                    </div>
                    <Link
                        href="/admin/kategori/tambah"
                        className="btn-primary"
                        style={{ textDecoration: "none", display: "inline-block" }}
                    >
                        + Kategori Baru
                    </Link>
                </div>

                {loading ? (
                    <div style={{ padding: "60px", textAlign: "center", color: "var(--text-muted)" }}>
                        <p style={{ fontSize: "13px" }}>Memuat kategori...</p>
                    </div>
                ) : categories.length === 0 ? (
                    <div className="empty-state">
                        <span style={{ fontSize: "40px", display: "block", marginBottom: "16px" }}>🏷️</span>
                        <p style={{ fontSize: "14px", color: "var(--text-muted)", fontWeight: "500" }}>
                            Belum ada kategori.
                        </p>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>
                            Tambahkan kategori pertama kamu.
                        </p>
                    </div>
                ) : (
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "16px"
                    }}>
                        {categories.map((item, idx) => {
                            const color = colors[idx % colors.length];
                            return (
                                <div
                                    key={item.id_kategori}
                                    className="glass-card animate-fade-in-up"
                                    style={{
                                        padding: "22px 24px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        gap: "16px",
                                        animationDelay: `${idx * 60}ms`,
                                    }}
                                >
                                    <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0, flex: 1 }}>
                                        <div style={{
                                            width: "42px", height: "42px",
                                            borderRadius: "13px",
                                            background: color.bg,
                                            border: `1px solid ${color.border}`,
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            flexShrink: 0,
                                        }}>
                                            <div style={{
                                                width: "10px", height: "10px",
                                                borderRadius: "50%",
                                                background: color.dot,
                                                boxShadow: `0 0 10px ${color.dot}88`,
                                            }} />
                                        </div>
                                        <div style={{ minWidth: 0 }}>
                                            <p style={{ fontSize: "10px", fontWeight: "800", letterSpacing: "0.08em", textTransform: "uppercase", color: color.text, marginBottom: "4px" }}>
                                                ID #{item.id_kategori}
                                            </p>
                                            <p style={{
                                                fontSize: "14px", fontWeight: "700", color: "var(--text-primary)",
                                                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
                                            }}>
                                                {item.ket_kategori}
                                            </p>
                                        </div>
                                    </div>

                                    <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                                        <Link
                                            href={`/admin/kategori/edit/${item.id_kategori}`}
                                            style={{
                                                width: "34px", height: "34px",
                                                borderRadius: "10px",
                                                background: "rgba(124,58,237,0.1)",
                                                border: "1px solid rgba(124,58,237,0.2)",
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                textDecoration: "none",
                                                fontSize: "14px",
                                                transition: "all 0.2s",
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.25)"}
                                            onMouseLeave={e => e.currentTarget.style.background = "rgba(124,58,237,0.1)"}
                                        >
                                            ✏️
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(item.id_kategori)}
                                            style={{
                                                width: "34px", height: "34px",
                                                borderRadius: "10px",
                                                background: "rgba(244,63,94,0.08)",
                                                border: "1px solid rgba(244,63,94,0.15)",
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                cursor: "pointer",
                                                fontSize: "14px",
                                                transition: "all 0.2s",
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.background = "rgba(244,63,94,0.2)"}
                                            onMouseLeave={e => e.currentTarget.style.background = "rgba(244,63,94,0.08)"}
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}