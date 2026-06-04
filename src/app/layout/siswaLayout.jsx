"use client";
import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Buat Laporan", href: "/siswa/aspirasi", emoji: "📝" },
    { name: "Riwayat Saya", href: "/siswa/riwayat", emoji: "🕒" },
];

export default function SiswaLayout({ children }) {
    const { data: session } = useSession();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const initials = session?.user?.nama
        ? session.user.nama.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase()
        : "S";

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)" }}>
            {/* ===== MOBILE TOP BAR ===== */}
            <div style={{
                display: "none",
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 60,
                height: "60px",
                background: "rgba(13,11,30,0.95)",
                borderBottom: "1px solid var(--border-subtle)",
                backdropFilter: "blur(20px)",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 20px",
            }} className="mobile-topbar">
                <span style={{ fontWeight: "800", fontSize: "16px", color: "#f1f0ff" }}>E-Aspirasi</span>
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    style={{
                        background: "rgba(255,255,255,0.06)", border: "1px solid var(--border-subtle)",
                        borderRadius: "10px", padding: "8px 12px", cursor: "pointer",
                        color: "var(--text-secondary)", fontSize: "16px"
                    }}
                >
                    {isMobileMenuOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* ===== SIDEBAR ===== */}
            <aside className="sidebar" style={{
                width: "240px",
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                position: "sticky",
                top: 0,
                height: "100vh",
                overflow: "hidden",
            }}>
                {/* Brand */}
                <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid var(--border-subtle)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{
                            width: "38px", height: "38px", borderRadius: "12px",
                            background: "linear-gradient(135deg, rgba(124,58,237,0.5), rgba(6,182,212,0.3))",
                            border: "1px solid rgba(124,58,237,0.4)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "18px",
                            boxShadow: "0 4px 16px rgba(124,58,237,0.3)",
                        }}>
                            📢
                        </div>
                        <div>
                            <p style={{ fontSize: "15px", fontWeight: "800", color: "#f1f0ff", letterSpacing: "-0.02em", lineHeight: 1 }}>
                                E-Aspirasi
                            </p>
                            <p style={{ fontSize: "9px", fontWeight: "700", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "3px" }}>
                                Siswa Dashboard
                            </p>
                        </div>
                    </div>
                </div>

                {/* Profile Card */}
                <div style={{ padding: "16px 14px 8px" }}>
                    <div style={{
                        background: "rgba(124,58,237,0.08)",
                        border: "1px solid rgba(124,58,237,0.18)",
                        borderRadius: "16px",
                        padding: "14px 16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                    }}>
                        <div style={{
                            width: "38px", height: "38px",
                            borderRadius: "12px",
                            background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "14px", fontWeight: "800", color: "white",
                            flexShrink: 0,
                            boxShadow: "0 4px 12px rgba(124,58,237,0.4)",
                        }}>
                            {initials}
                        </div>
                        <div style={{ overflow: "hidden" }}>
                            <p style={{
                                fontSize: "13px", fontWeight: "700", color: "var(--text-primary)",
                                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
                            }}>
                                {session?.user?.nama || "Siswa"}
                            </p>
                            <p style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace", marginTop: "2px" }}>
                                NIS: {session?.user?.id || "—"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, padding: "8px 12px", overflowY: "auto" }}>
                    <p style={{
                        fontSize: "9px", fontWeight: "800", letterSpacing: "0.12em",
                        textTransform: "uppercase", color: "var(--text-muted)",
                        padding: "0 8px", marginBottom: "8px"
                    }}>
                        Menu
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`sidebar-link ${isActive ? "active" : ""}`}
                                >
                                    <span style={{ fontSize: "17px", minWidth: "22px", textAlign: "center" }}>
                                        {link.emoji}
                                    </span>
                                    <span style={{ fontSize: "13px" }}>{link.name}</span>
                                    {isActive && (
                                        <span style={{
                                            marginLeft: "auto",
                                            width: "6px", height: "6px",
                                            borderRadius: "50%",
                                            background: "var(--accent-teal)",
                                            boxShadow: "0 0 8px var(--glow-teal)",
                                        }} />
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </nav>

                {/* Logout */}
                <div style={{ padding: "12px", borderTop: "1px solid var(--border-subtle)" }}>
                    <button
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        style={{
                            width: "100%",
                            display: "flex", alignItems: "center", gap: "12px",
                            padding: "11px 16px",
                            borderRadius: "14px",
                            background: "rgba(244,63,94,0.07)",
                            border: "1px solid rgba(244,63,94,0.15)",
                            color: "#fb7185",
                            fontWeight: "600", fontSize: "13px",
                            cursor: "pointer",
                            transition: "all 0.2s",
                            fontFamily: "inherit",
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = "rgba(244,63,94,0.15)";
                            e.currentTarget.style.borderColor = "rgba(244,63,94,0.3)";
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = "rgba(244,63,94,0.07)";
                            e.currentTarget.style.borderColor = "rgba(244,63,94,0.15)";
                        }}
                    >
                        <span style={{ fontSize: "16px" }}>🚪</span>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    style={{
                        position: "fixed", inset: 0,
                        background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
                        zIndex: 30,
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* ===== MAIN CONTENT ===== */}
            <main style={{
                flex: 1,
                padding: "36px 32px",
                maxWidth: "900px",
                margin: "0 auto",
                width: "100%",
                overflowY: "auto",
                boxSizing: "border-box",
            }}>
                {children}
            </main>
        </div>
    );
}