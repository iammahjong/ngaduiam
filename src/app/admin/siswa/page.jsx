"use client";
import AdminLayout from "../../../app/layout/adminLayout";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

export default function DataSiswaPage() {
    const [siswa, setSiswa] = useState([]);
    const [search, setSearch] = useState("");
    const [kelas, setKelas] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchSiswa = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ search, kelas });
            const res = await fetch(`/api/admin/siswa?${params.toString()}`);
            const data = await res.json();
            setSiswa(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [search, kelas]);

    useEffect(() => {
        const delay = setTimeout(() => fetchSiswa(), 500);
        return () => clearTimeout(delay);
    }, [fetchSiswa]);

    const handleDelete = async (nis) => {
        if (!confirm("Hapus siswa ini?")) return;
        try {
            const res = await fetch(`/api/admin/siswa/${nis}`, { method: "DELETE" });
            if (res.ok) fetchSiswa();
        } catch (error) {
            alert("Gagal hapus");
        }
    };

    const getKelasColor = (kelas) => {
        if (kelas?.startsWith("X ") && !kelas?.startsWith("XI") && !kelas?.startsWith("XII"))
            return { bg: "rgba(124,58,237,0.12)", color: "#c4b5fd", border: "rgba(124,58,237,0.25)" };
        if (kelas?.startsWith("XI "))
            return { bg: "rgba(6,182,212,0.1)", color: "#22d3ee", border: "rgba(6,182,212,0.2)" };
        return { bg: "rgba(16,185,129,0.1)", color: "#34d399", border: "rgba(16,185,129,0.2)" };
    };

    return (
        <AdminLayout>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

                {/* Header & Filter */}
                <div className="glass-card animate-fade-in-up" style={{ padding: "24px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-end", justifyContent: "space-between" }}>
                        <div>
                            <h1 style={{ fontSize: "22px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "4px" }}>
                                Data Siswa
                            </h1>
                            <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>Kelola akun siswa yang terdaftar.</p>
                        </div>
                        <Link href="/admin/siswa/tambah" className="btn-primary" style={{ textDecoration: "none" }}>
                            + Tambah Siswa
                        </Link>
                    </div>

                    <div style={{
                        display: "flex", flexWrap: "wrap", gap: "16px",
                        marginTop: "20px", paddingTop: "20px",
                        borderTop: "1px solid var(--border-subtle)"
                    }}>
                        <div style={{ flex: "2 1 200px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Cari Nama
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Cari nama siswa..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div style={{ flex: "1 1 160px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Tingkatan Kelas
                            </label>
                            <select className="form-input" value={kelas} onChange={(e) => setKelas(e.target.value)}>
                                <option value="">Semua Kelas</option>
                                <option value="X ">Kelas X</option>
                                <option value="XI ">Kelas XI</option>
                                <option value="XII ">Kelas XII</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="glass-card animate-fade-in-up-delay-1" style={{ overflow: "hidden" }}>
                    <div style={{ overflowX: "auto" }}>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>NIS</th>
                                    <th>Nama</th>
                                    <th>Kelas</th>
                                    <th style={{ textAlign: "center" }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
                                            <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                                                <span style={{
                                                    width: "16px", height: "16px",
                                                    border: "2px solid rgba(124,58,237,0.3)",
                                                    borderTopColor: "#7c3aed", borderRadius: "50%",
                                                    display: "inline-block",
                                                    animation: "spin 0.8s linear infinite"
                                                }} />
                                                Memuat data...
                                            </span>
                                        </td>
                                    </tr>
                                ) : siswa.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ padding: "48px", textAlign: "center" }}>
                                            <div className="empty-state" style={{ margin: "0", border: "none", padding: "20px" }}>
                                                <span style={{ fontSize: "32px", display: "block", marginBottom: "12px" }}>👥</span>
                                                <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>Tidak ada data siswa ditemukan.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : siswa.map((item) => {
                                    const kelasStyle = getKelasColor(item.kelas);
                                    return (
                                        <tr key={item.nis}>
                                            <td>
                                                <span style={{
                                                    fontFamily: "monospace", fontSize: "12px",
                                                    color: "var(--text-muted)",
                                                    background: "rgba(255,255,255,0.04)",
                                                    border: "1px solid var(--border-subtle)",
                                                    padding: "3px 8px", borderRadius: "8px",
                                                }}>
                                                    {item.nis}
                                                </span>
                                            </td>
                                            <td>
                                                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                                    <div style={{
                                                        width: "32px", height: "32px", borderRadius: "10px",
                                                        background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))",
                                                        border: "1px solid rgba(124,58,237,0.2)",
                                                        display: "flex", alignItems: "center", justifyContent: "center",
                                                        fontSize: "12px", fontWeight: "800", color: "#c4b5fd",
                                                        flexShrink: 0,
                                                    }}>
                                                        {item.nama?.charAt(0)?.toUpperCase()}
                                                    </div>
                                                    <span style={{ fontWeight: "700", color: "var(--text-primary)" }}>
                                                        {item.nama}
                                                    </span>
                                                </div>
                                            </td>
                                            <td>
                                                <span style={{
                                                    background: kelasStyle.bg,
                                                    color: kelasStyle.color,
                                                    border: `1px solid ${kelasStyle.border}`,
                                                    padding: "3px 12px", borderRadius: "99px",
                                                    fontSize: "11px", fontWeight: "700"
                                                }}>
                                                    {item.kelas}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: "center" }}>
                                                <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                                                    <Link
                                                        href={`/admin/siswa/edit/${item.nis}`}
                                                        style={{
                                                            width: "34px", height: "34px",
                                                            borderRadius: "10px",
                                                            background: "rgba(124,58,237,0.1)",
                                                            border: "1px solid rgba(124,58,237,0.2)",
                                                            display: "flex", alignItems: "center", justifyContent: "center",
                                                            textDecoration: "none", fontSize: "14px",
                                                            transition: "all 0.2s",
                                                        }}
                                                        onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.25)"}
                                                        onMouseLeave={e => e.currentTarget.style.background = "rgba(124,58,237,0.1)"}
                                                    >
                                                        ✏️
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(item.nis)}
                                                        style={{
                                                            width: "34px", height: "34px",
                                                            borderRadius: "10px",
                                                            background: "rgba(244,63,94,0.08)",
                                                            border: "1px solid rgba(244,63,94,0.15)",
                                                            display: "flex", alignItems: "center", justifyContent: "center",
                                                            cursor: "pointer", fontSize: "14px",
                                                            transition: "all 0.2s",
                                                        }}
                                                        onMouseEnter={e => e.currentTarget.style.background = "rgba(244,63,94,0.2)"}
                                                        onMouseLeave={e => e.currentTarget.style.background = "rgba(244,63,94,0.08)"}
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </AdminLayout>
    );
}