"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useState } from "react";

const menu = [
    { name: "Dashboard", href: "/admin/dashboard", icon: "⬡", emoji: "📊" },
    { name: "Laporan Masuk", href: "/admin/laporan", icon: "⬡", emoji: "📩" },
    { name: "Data Kategori", href: "/admin/kategori", icon: "⬡", emoji: "🏷️" },
    { name: "Data Siswa", href: "/admin/siswa", icon: "⬡", emoji: "👥" },
    { name: "History", href: "/admin/history", icon: "⬡", emoji: "📜" },
];

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    const currentPage = menu.find(m => m.href === pathname);

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)" }}>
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
                <div style={{
                    padding: "28px 24px 20px",
                    borderBottom: "1px solid var(--border-subtle)",
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{
                            width: "38px", height: "38px",
                            borderRadius: "12px",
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
                                Admin Panel
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
                    <p style={{
                        fontSize: "9px", fontWeight: "800", letterSpacing: "0.12em",
                        textTransform: "uppercase", color: "var(--text-muted)",
                        padding: "0 8px", marginBottom: "8px"
                    }}>
                        Menu
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        {menu.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`sidebar-link ${isActive ? "active" : ""}`}
                                >
                                    <span style={{ fontSize: "17px", minWidth: "22px", textAlign: "center" }}>
                                        {item.emoji}
                                    </span>
                                    <span style={{ fontSize: "13px" }}>{item.name}</span>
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
                <div style={{
                    padding: "12px",
                    borderTop: "1px solid var(--border-subtle)",
                }}>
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

            {/* ===== MAIN AREA ===== */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
                {/* Top Header */}
                <header className="top-header">
                    <div>
                        <h2 style={{
                            fontSize: "15px", fontWeight: "700", color: "var(--text-primary)",
                            letterSpacing: "-0.01em", lineHeight: 1,
                        }}>
                            {currentPage?.name || "Admin Panel"}
                        </h2>
                        <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "3px" }}>
                            Kelola sistem E-Aspirasi
                        </p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <div style={{ textAlign: "right" }}>
                            <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-primary)" }}>Administrator</p>
                            <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>Main Office</p>
                        </div>
                        <div style={{
                            width: "38px", height: "38px",
                            borderRadius: "12px",
                            background: "linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.2))",
                            border: "1px solid rgba(124,58,237,0.35)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "14px", fontWeight: "800", color: "#c4b5fd",
                        }}>
                            AD
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main style={{
                    flex: 1,
                    padding: "32px",
                    overflowY: "auto",
                }}>
                    {children}
                </main>
            </div>
        </div>
    );
}