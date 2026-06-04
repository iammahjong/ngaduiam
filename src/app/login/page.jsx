"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const result = await signIn("credentials", {
            identifier,
            password,
            redirect: false,
        });

        if (result?.error) {
            setError("Kredensial salah! Cek lagi NIS atau Username kamu.");
            setLoading(false);
        } else {
            const res = await fetch("/api/auth/session");
            const session = await res.json();

            if (session?.user?.role === "admin") {
                router.push("/admin/dashboard");
            } else {
                router.push("/siswa/aspirasi");
            }
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--bg-primary)",
            backgroundImage: `
                radial-gradient(ellipse 80% 60% at 10% -10%, rgba(124,58,237,0.2) 0%, transparent 60%),
                radial-gradient(ellipse 60% 50% at 90% 110%, rgba(6,182,212,0.15) 0%, transparent 60%)
            `,
            padding: "24px",
        }}>
            {/* Decorative Blobs */}
            <div style={{
                position: "fixed", top: "15%", left: "5%",
                width: "300px", height: "300px",
                background: "rgba(124,58,237,0.06)",
                borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none"
            }} />
            <div style={{
                position: "fixed", bottom: "10%", right: "5%",
                width: "250px", height: "250px",
                background: "rgba(6,182,212,0.06)",
                borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none"
            }} />

            <div className="animate-fade-in-up" style={{ width: "100%", maxWidth: "420px" }}>
                {/* Logo / Brand */}
                <div style={{ textAlign: "center", marginBottom: "40px" }}>
                    <div style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "64px", height: "64px",
                        borderRadius: "20px",
                        background: "linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.2))",
                        border: "1px solid rgba(124,58,237,0.4)",
                        marginBottom: "20px",
                        fontSize: "28px",
                        boxShadow: "0 8px 32px rgba(124,58,237,0.3)",
                    }}>
                        📢
                    </div>
                    <h1 style={{
                        fontSize: "28px", fontWeight: "800", color: "#f1f0ff",
                        letterSpacing: "-0.03em", marginBottom: "8px", lineHeight: 1.1
                    }}>
                        E-Aspirasi
                    </h1>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)", fontWeight: "500" }}>
                        Sistem Pengaduan Sarana Sekolah
                    </p>
                </div>

                {/* Card */}
                <div className="glass-card" style={{ padding: "36px" }}>
                    <h2 style={{
                        fontSize: "17px", fontWeight: "700", color: "var(--text-primary)",
                        marginBottom: "24px", letterSpacing: "-0.01em"
                    }}>
                        Masuk ke Akun
                    </h2>

                    {error && (
                        <div className="animate-fade-in-up" style={{
                            background: "rgba(244,63,94,0.1)",
                            border: "1px solid rgba(244,63,94,0.25)",
                            borderRadius: "12px",
                            padding: "12px 16px",
                            marginBottom: "20px",
                            color: "#fb7185",
                            fontSize: "13px",
                            fontWeight: "500",
                        }}>
                            ⚠️ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        <div>
                            <label style={{
                                display: "block", fontSize: "11px", fontWeight: "700",
                                color: "var(--text-muted)", marginBottom: "8px",
                                letterSpacing: "0.08em", textTransform: "uppercase"
                            }}>
                                NIS / Username
                            </label>
                            <input
                                id="login-identifier"
                                type="text"
                                required
                                className="form-input"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                placeholder="Masukkan NIS atau username..."
                            />
                        </div>

                        <div>
                            <label style={{
                                display: "block", fontSize: "11px", fontWeight: "700",
                                color: "var(--text-muted)", marginBottom: "8px",
                                letterSpacing: "0.08em", textTransform: "uppercase"
                            }}>
                                Password
                            </label>
                            <div style={{ position: "relative" }}>
                                <input
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="form-input"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Your Password"
                                    style={{ paddingRight: "48px" }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: "absolute", right: "14px", top: "50%",
                                        transform: "translateY(-50%)",
                                        background: "none", border: "none", cursor: "pointer",
                                        color: "var(--text-muted)", fontSize: "16px",
                                        padding: "4px",
                                    }}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? "🙈" : "👁️"}
                                </button>
                            </div>
                        </div>

                        <div style={{ marginTop: "8px" }}>
                            <button
                                id="login-submit"
                                type="submit"
                                disabled={loading}
                                className="btn-primary"
                                style={{ width: "100%", fontSize: "14px", padding: "14px" }}
                            >
                                {loading ? (
                                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                                        <span style={{
                                            width: "16px", height: "16px",
                                            border: "2px solid rgba(255,255,255,0.3)",
                                            borderTopColor: "white",
                                            borderRadius: "50%",
                                            display: "inline-block",
                                            animation: "spin 0.8s linear infinite"
                                        }} />
                                        Memproses...
                                    </span>
                                ) : "Masuk Sekarang →"}
                            </button>
                        </div>
                    </form>
                </div>

                <p style={{
                    textAlign: "center", fontSize: "11px",
                    color: "var(--text-muted)", marginTop: "24px"
                }}>
                    © 2025 E-Aspirasi · Sistem Pengaduan Sekolah
                </p>
            </div>

            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}