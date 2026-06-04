"use client";
import AdminLayout from "../../../app/layout/adminLayout";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

function StatusBadge({ status }) {
    const map = {
        Menunggu: "badge-menunggu",
        Proses: "badge-proses",
        Selesai: "badge-selesai",
        Ditolak: "badge-ditolak",
    };
    return <span className={map[status] || "badge-menunggu"}>{status || "Unknown"}</span>;
}

export default function HistoryPage() {
    const router = useRouter();
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchHistory = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ search, status });
            const res = await fetch(`/api/admin/aspirasi?${params.toString()}`);
            const result = await res.json();
            setData(Array.isArray(result) ? result : []);
        } catch (err) {
            console.error("Gagal load histori");
        } finally {
            setLoading(false);
        }
    }, [search, status]);

    useEffect(() => {
        const delay = setTimeout(() => fetchHistory(), 500);
        return () => clearTimeout(delay);
    }, [fetchHistory]);

    return (
        <AdminLayout>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

                {/* Header & Filter */}
                <div className="glass-card animate-fade-in-up" style={{ padding: "24px" }}>
                    <div style={{ marginBottom: "20px" }}>
                        <h1 style={{ fontSize: "22px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "4px" }}>
                            History Laporan
                        </h1>
                        <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                            Arsip semua laporan pengaduan yang pernah masuk.
                        </p>
                    </div>

                    <div style={{
                        display: "flex", flexWrap: "wrap", gap: "16px",
                        paddingTop: "20px", borderTop: "1px solid var(--border-subtle)"
                    }}>
                        <div style={{ flex: "2 1 200px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Cari
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Cari nama atau pengaduan..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div style={{ flex: "1 1 160px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Status
                            </label>
                            <select className="form-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="">Semua Status</option>
                                <option value="Menunggu">Menunggu</option>
                                <option value="Proses">Proses</option>
                                <option value="Selesai">Selesai</option>
                                <option value="Ditolak">Ditolak</option>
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
                                    <th>Nama Siswa</th>
                                    <th>Kategori</th>
                                    <th>Status</th>
                                    <th>Tanggal</th>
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
                                                Memuat histori...
                                            </span>
                                        </td>
                                    </tr>
                                ) : data.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ padding: "60px", textAlign: "center" }}>
                                            <div className="empty-state" style={{ border: "none", padding: "0" }}>
                                                <span style={{ fontSize: "36px", display: "block", marginBottom: "12px" }}>📜</span>
                                                <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>Tidak ada histori ditemukan.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : data.map((item) => (
                                    <tr key={item.id_aspirasi}
                                        onClick={() => router.push(`/admin/history/${item.id_aspirasi}`)}
                                        style={{
                                            borderBottom: "1px solid rgba(255,255,255,0.02)",
                                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                                            cursor: "pointer"
                                        }}
                                        className="table-row-hover">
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
                                                    {item.inputAspirasi?.siswa?.nama?.charAt(0) || "?"}
                                                </div>
                                                <span style={{ fontWeight: "700", color: "var(--text-primary)" }}>
                                                    {item.inputAspirasi?.siswa?.nama || "Tidak diketahui"}
                                                </span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="tag-kategori">{item.kategori?.ket_kategori || "—"}</span>
                                        </td>
                                        <td>
                                            <StatusBadge status={item.status} />
                                        </td>
                                        <td>
                                            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontFamily: "monospace" }}>
                                                {item.inputAspirasi?.created_at
                                                    ? new Date(item.inputAspirasi.created_at).toLocaleDateString("id-ID", {
                                                        day: "2-digit", month: "short", year: "numeric"
                                                    })
                                                    : "—"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </AdminLayout>
    );
}