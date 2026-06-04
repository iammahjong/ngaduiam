"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import SiswaLayout from "../../../app/layout/siswaLayout";

function StatusBadge({ status }) {
    const cls = status === "Selesai" ? "badge-selesai" : status === "Proses" ? "badge-proses" : "badge-menunggu";
    return <span className={cls}>{status}</span>;
}

export default function RiwayatSiswa() {
    const [riwayat, setRiwayat] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/siswa/aspirasi")
            .then(res => res.json())
            .then(data => { setRiwayat(Array.isArray(data) ? data : []); setLoading(false); });
    }, []);

    return (
        <SiswaLayout>
            {/* Header */}
            <div className="animate-fade-in-up" style={{ marginBottom: "32px" }}>
                <h1 style={{ fontSize: "26px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.03em", marginBottom: "8px" }}>
                    Riwayat Laporan 🕒
                </h1>
                <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    Pantau status dan respon admin untuk setiap laporanmu.
                </p>
            </div>

            {loading ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {[1, 2, 3].map(i => (
                        <div key={i} className="skeleton" style={{ height: "120px", borderRadius: "20px" }} />
                    ))}
                </div>
            ) : riwayat.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {riwayat.map((item, idx) => (
                        <Link
                            href={`/siswa/riwayat/${item.id_aspirasi}`}
                            key={item.id_aspirasi}
                            className="animate-fade-in-up"
                            style={{ textDecoration: "none", animationDelay: `${idx * 60}ms` }}
                        >
                            <div
                                className="glass-card"
                                style={{
                                    padding: "22px 24px",
                                    cursor: "pointer",
                                    display: "block",
                                }}
                            >
                                {/* Top row */}
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                        <span className="tag-kategori">
                                            {item.inputAspirasi?.kategori?.ket_kategori}
                                        </span>
                                        <span style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace" }}>
                                            ID #{item.id_aspirasi}
                                        </span>
                                    </div>
                                    <StatusBadge status={item.status} />
                                </div>

                                {/* Location */}
                                <div style={{ marginBottom: "10px" }}>
                                    <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "5px" }}>
                                        📍 {item.inputAspirasi?.lokasi}
                                    </p>
                                    <p style={{
                                        fontSize: "12px", color: "var(--text-muted)",
                                        fontStyle: "italic", lineHeight: "1.5",
                                        overflow: "hidden",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                    }}>
                                        "{item.inputAspirasi?.ket}"
                                    </p>
                                </div>

                                {/* Admin feedback preview */}
                                {item.feedback && item.feedback !== "-" && (
                                    <div style={{
                                        marginTop: "14px",
                                        padding: "12px 16px",
                                        background: "rgba(124,58,237,0.08)",
                                        borderLeft: "3px solid #7c3aed",
                                        borderRadius: "0 12px 12px 0",
                                    }}>
                                        <p style={{ fontSize: "9px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "#a78bfa", marginBottom: "5px" }}>
                                            Respon Admin
                                        </p>
                                        <p style={{
                                            fontSize: "12px", color: "var(--text-secondary)",
                                            overflow: "hidden",
                                            display: "-webkit-box",
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: "vertical",
                                        }}>
                                            {item.feedback}
                                        </p>
                                    </div>
                                )}

                                {/* Footer */}
                                <div style={{
                                    marginTop: "16px",
                                    paddingTop: "14px",
                                    borderTop: "1px solid var(--border-subtle)",
                                    display: "flex", justifyContent: "flex-end", alignItems: "center"
                                }}>
                                    <span style={{
                                        fontSize: "11px", fontWeight: "700",
                                        color: "#a78bfa", letterSpacing: "0.03em",
                                    }}>
                                        Lihat Detail →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="empty-state animate-fade-in-up">
                    <span style={{ fontSize: "48px", display: "block", marginBottom: "20px" }}>📭</span>
                    <p style={{ fontSize: "16px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "8px" }}>
                        Belum ada laporan
                    </p>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "24px", lineHeight: "1.6" }}>
                        Kamu belum pernah mengirim aspirasi apapun. Yuk, mulai sampaikan aspirasimu!
                    </p>
                    <Link
                        href="/siswa/aspirasi"
                        className="btn-primary"
                        style={{ textDecoration: "none", display: "inline-block" }}
                    >
                        Buat Laporan
                    </Link>
                </div>
            )}
        </SiswaLayout>
    );
}