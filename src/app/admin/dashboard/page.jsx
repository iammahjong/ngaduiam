"use client";
import { useEffect, useState } from "react";
import AdminLayout from "../../../app/layout/adminLayout";
import Link from "next/link";

function StatCard({ title, value, emoji, colorClass, delay }) {
    return (
        <div
            className={`stat-card`}
            style={{ animationDelay: delay }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
                <div className={`icon-circle ${colorClass}`} style={{ fontSize: "22px" }}>
                    {emoji}
                </div>
                <p style={{
                    fontSize: "11px", fontWeight: "700", letterSpacing: "0.08em",
                    textTransform: "uppercase", color: "var(--text-muted)"
                }}>
                    {title}
                </p>
            </div>
            <p style={{
                fontSize: "40px", fontWeight: "800", color: "var(--text-primary)",
                letterSpacing: "-0.03em", lineHeight: 1
            }}>
                {value}
            </p>
        </div>
    );
}

function StatusBadge({ status }) {
    const cls = status === "Selesai" ? "badge-selesai" : status === "Proses" ? "badge-proses" : "badge-menunggu";
    return <span className={cls}>{status}</span>;
}

export default function DashboardAdmin() {
    const [stats, setStats] = useState({ total: 0, pending: 0, process: 0, done: 0 });
    const [recent, setRecent] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch("/api/admin/aspirasi");
                const data = await res.json();
                setStats({
                    total: data.length,
                    pending: data.filter(i => i.status === "Menunggu").length,
                    process: data.filter(i => i.status === "Proses").length,
                    done: data.filter(i => i.status === "Selesai").length,
                });
                setRecent(data.slice(0, 5));
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    const cards = [
        { title: "Total Laporan", value: stats.total, emoji: "📋", colorClass: "purple", delay: "0ms" },
        { title: "Menunggu", value: stats.pending, emoji: "⏳", colorClass: "amber", delay: "80ms" },
        { title: "Diproses", value: stats.process, emoji: "⚙️", colorClass: "teal", delay: "160ms" },
        { title: "Selesai", value: stats.done, emoji: "✅", colorClass: "emerald", delay: "240ms" },
    ];

    return (
        <AdminLayout>
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>

                {/* Welcome */}
                <div className="animate-fade-in-up">
                    <h1 style={{
                        fontSize: "24px", fontWeight: "800", color: "var(--text-primary)",
                        letterSpacing: "-0.03em", marginBottom: "6px"
                    }}>
                        Selamat datang 👋
                    </h1>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                        Pantau semua laporan masuk siswa dari sini.
                    </p>
                </div>

                {/* STAT CARDS */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "16px"
                }}>
                    {cards.map(card => (
                        <StatCard key={card.title} {...card} />
                    ))}
                </div>

                {/* RECENT TABLE */}
                <div className="glass-card animate-fade-in-up-delay-2" style={{ overflow: "hidden" }}>
                    <div style={{
                        padding: "20px 24px",
                        borderBottom: "1px solid var(--border-subtle)",
                        display: "flex", justifyContent: "space-between", alignItems: "center"
                    }}>
                        <div>
                            <h3 style={{ fontSize: "15px", fontWeight: "700", color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
                                Laporan Terbaru
                            </h3>
                            <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "3px" }}>
                                5 laporan terkini yang masuk
                            </p>
                        </div>
                        <Link
                            href="/admin/laporan"
                            style={{
                                fontSize: "12px", fontWeight: "700",
                                color: "#a78bfa",
                                textDecoration: "none",
                                padding: "7px 14px",
                                borderRadius: "10px",
                                background: "rgba(124,58,237,0.1)",
                                border: "1px solid rgba(124,58,237,0.2)",
                                transition: "all 0.2s",
                            }}
                        >
                            Lihat Semua →
                        </Link>
                    </div>

                    <div style={{ overflowX: "auto" }}>
                        {loading ? (
                            <div style={{ padding: "48px 24px", textAlign: "center" }}>
                                <div style={{
                                    fontSize: "13px", color: "var(--text-muted)",
                                    display: "flex", alignItems: "center", justifyContent: "center", gap: "10px"
                                }}>
                                    <span style={{
                                        width: "16px", height: "16px",
                                        border: "2px solid rgba(124,58,237,0.3)",
                                        borderTopColor: "#7c3aed",
                                        borderRadius: "50%",
                                        display: "inline-block",
                                        animation: "spin 0.8s linear infinite"
                                    }} />
                                    Memuat data...
                                </div>
                            </div>
                        ) : (
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Pelapor</th>
                                        <th>Kategori</th>
                                        <th>Status</th>
                                        <th>Tanggal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recent.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)", fontStyle: "italic" }}>
                                                Belum ada laporan masuk.
                                            </td>
                                        </tr>
                                    ) : recent.map((item) => (
                                        <tr key={item.id_aspirasi}>
                                            <td>
                                                <p style={{ fontWeight: "700", color: "var(--text-primary)", marginBottom: "2px" }}>
                                                    {item.inputAspirasi?.siswa?.nama || "—"}
                                                </p>
                                                <p style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace" }}>
                                                    NIS: {item.inputAspirasi?.nis}
                                                </p>
                                            </td>
                                            <td>
                                                <span className="tag-kategori">{item.kategori?.ket_kategori}</span>
                                            </td>
                                            <td>
                                                <StatusBadge status={item.status} />
                                            </td>
                                            <td style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                                                {new Date(item.updated_at).toLocaleDateString("id-ID", {
                                                    day: "2-digit", month: "short", year: "numeric"
                                                })}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </AdminLayout>
    );
}