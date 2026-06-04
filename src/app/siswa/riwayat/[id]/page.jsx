"use client";
import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import SiswaLayout from "../../../../app/layout/siswaLayout";

export default function DetailRiwayatSiswa() {
    const params = useParams();
    const router = useRouter();
    const idParam = params?.id;

    const [aspirasi, setAspirasi] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDetail = useCallback(async () => {
        if (!idParam) return;
        try {
            const res = await fetch(`/api/siswa/aspirasi/${idParam}`);
            if (res.ok) {
                setAspirasi(await res.json());
            } else {
                alert("Data tidak ditemukan atau bukan milik Anda.");
                router.push("/siswa/riwayat");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [idParam, router]);

    useEffect(() => { fetchDetail(); }, [fetchDetail]);

    if (loading) {
        return (
            <SiswaLayout>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "620px" }}>
                    {[1, 2, 3].map(i => (
                        <div key={i} className="skeleton" style={{ height: "100px", borderRadius: "20px" }} />
                    ))}
                </div>
            </SiswaLayout>
        );
    }

    if (!aspirasi) return null;

    const steps = ["Menunggu", "Proses", "Selesai"];
    const currentStepIndex = steps.indexOf(aspirasi.status);

    const getStepStatus = (index) => {
        if (index < currentStepIndex) return "completed";
        if (index === currentStepIndex) return "current";
        return "upcoming";
    };

    const formatDate = (dateString) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleDateString("id-ID", {
            day: "numeric", month: "short", year: "numeric",
            hour: "2-digit", minute: "2-digit"
        });
    };

    return (
        <SiswaLayout>
            <div style={{ maxWidth: "620px", display: "flex", flexDirection: "column", gap: "20px" }}>

                {/* Back + Title */}
                <div className="animate-fade-in-up" style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "4px" }}>
                    <Link
                        href="/siswa/riwayat"
                        style={{
                            display: "inline-flex", alignItems: "center", gap: "6px",
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "12px",
                            padding: "8px 14px",
                            fontSize: "12px", fontWeight: "700",
                            color: "var(--text-secondary)",
                            textDecoration: "none",
                            transition: "all 0.2s",
                            flexShrink: 0,
                        }}
                    >
                        ← Kembali
                    </Link>
                    <div>
                        <h1 style={{ fontSize: "20px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                            Detail Laporan{" "}
                            <span className="gradient-text">#{aspirasi.id_aspirasi}</span>
                        </h1>
                    </div>
                </div>

                {/* STATUS STEPPER */}
                <div className="glass-card animate-fade-in-up-delay-1" style={{ padding: "28px 24px" }}>
                    <p style={{
                        fontSize: "10px", fontWeight: "800", letterSpacing: "0.12em",
                        textTransform: "uppercase", color: "var(--text-muted)",
                        textAlign: "center", marginBottom: "28px"
                    }}>
                        Status Penanganan
                    </p>

                    <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        {/* Base line */}
                        <div style={{
                            position: "absolute", top: "20px",
                            left: "40px", right: "40px",
                            height: "2px",
                            background: "rgba(255,255,255,0.06)",
                            borderRadius: "99px",
                            zIndex: 0,
                        }} />
                        {/* Active line */}
                        <div style={{
                            position: "absolute", top: "20px",
                            left: "40px",
                            height: "2px",
                            background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
                            borderRadius: "99px",
                            zIndex: 0,
                            width: currentStepIndex === 0 ? "0%" : currentStepIndex === 1 ? "50%" : "calc(100% - 80px)",
                            transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                            boxShadow: "0 0 12px rgba(124,58,237,0.5)",
                        }} />

                        {steps.map((stepLabel, idx) => {
                            const stepStatus = getStepStatus(idx);
                            const isCompleted = stepStatus === "completed";
                            const isCurrent = stepStatus === "current";
                            const isSelesai = stepLabel === "Selesai" && isCurrent;

                            let bg, border, color, glow;
                            if (isCompleted) {
                                bg = "linear-gradient(135deg, #7c3aed, #06b6d4)"; border = "transparent";
                                color = "white"; glow = "0 4px 20px rgba(124,58,237,0.5)";
                            } else if (isSelesai) {
                                bg = "linear-gradient(135deg, #10b981, #06b6d4)"; border = "transparent";
                                color = "white"; glow = "0 4px 20px rgba(16,185,129,0.5)";
                            } else if (isCurrent) {
                                bg = "rgba(13,11,30,1)"; border = "#7c3aed";
                                color = "#a78bfa"; glow = "0 4px 20px rgba(124,58,237,0.3), 0 0 0 4px rgba(124,58,237,0.15)";
                            } else {
                                bg = "rgba(255,255,255,0.04)"; border = "rgba(255,255,255,0.1)";
                                color = "var(--text-muted)"; glow = "none";
                            }

                            let dateDisplay = null;
                            if (isCompleted || isCurrent) {
                                dateDisplay = idx === 0
                                    ? formatDate(aspirasi.inputAspirasi?.created_at)
                                    : idx <= currentStepIndex ? formatDate(aspirasi.updated_at) : null;
                            }

                            return (
                                <div key={stepLabel} style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 1, width: "80px" }}>
                                    <div style={{
                                        width: "42px", height: "42px",
                                        borderRadius: "50%",
                                        background: bg,
                                        border: `2px solid ${border}`,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: "14px", fontWeight: "800", color,
                                        boxShadow: glow,
                                        transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                                    }}>
                                        {isCompleted || isSelesai ? "✓" : idx + 1}
                                    </div>
                                    <p style={{
                                        fontSize: "10px", fontWeight: "800",
                                        textTransform: "uppercase", letterSpacing: "0.06em",
                                        marginTop: "10px", textAlign: "center",
                                        color: (isCompleted || isCurrent) ? "var(--text-primary)" : "var(--text-muted)",
                                    }}>
                                        {stepLabel}
                                    </p>
                                    {dateDisplay && (
                                        <p style={{ fontSize: "9px", color: "var(--text-muted)", marginTop: "4px", textAlign: "center", lineHeight: "1.4" }}>
                                            {dateDisplay}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* DETAIL CARD */}
                <div className="glass-card animate-fade-in-up-delay-2" style={{ padding: "28px 24px" }}>
                    {/* Kategori */}
                    <div style={{ marginBottom: "22px" }}>
                        <span className="tag-kategori">{aspirasi.kategori?.ket_kategori}</span>
                    </div>

                    {/* Grid Info */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
                        <div style={{
                            padding: "16px",
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "14px",
                        }}>
                            <p style={{ fontSize: "9px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                📍 Lokasi
                            </p>
                            <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-primary)" }}>
                                {aspirasi.inputAspirasi?.lokasi}
                            </p>
                        </div>
                        <div style={{
                            padding: "16px",
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "14px",
                        }}>
                            <p style={{ fontSize: "9px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                📅 Tanggal Lapor
                            </p>
                            <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-primary)" }}>
                                {formatDate(aspirasi.inputAspirasi?.created_at)}
                            </p>
                        </div>
                    </div>

                    {/* Detail */}
                    <div style={{ marginBottom: "24px" }}>
                        <p style={{ fontSize: "9px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "12px" }}>
                            Detail Keterangan
                        </p>
                        <div style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "14px",
                            padding: "18px",
                        }}>
                            <p style={{ fontSize: "13px", color: "var(--text-secondary)", fontStyle: "italic", lineHeight: "1.7" }}>
                                "{aspirasi.inputAspirasi?.ket}"
                            </p>
                        </div>
                    </div>

                    {/* Feedback */}
                    <div style={{ paddingTop: "20px", borderTop: "1px solid var(--border-subtle)" }}>
                        <p style={{ fontSize: "9px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "12px" }}>
                            💬 Respon Admin
                        </p>
                        {aspirasi.feedback && aspirasi.feedback !== "-" ? (
                            <div style={{
                                padding: "18px",
                                background: "rgba(124,58,237,0.08)",
                                borderLeft: "4px solid #7c3aed",
                                borderRadius: "0 14px 14px 0",
                            }}>
                                <p style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: "500", lineHeight: "1.7" }}>
                                    {aspirasi.feedback}
                                </p>
                            </div>
                        ) : (
                            <div style={{
                                padding: "20px",
                                border: "2px dashed rgba(255,255,255,0.07)",
                                borderRadius: "14px",
                                textAlign: "center",
                            }}>
                                <p style={{ fontSize: "13px", color: "var(--text-muted)", fontStyle: "italic" }}>
                                    Belum ada respon dari admin.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </SiswaLayout>
    );
}
