"use client";
import { useState, useEffect } from "react";
import AdminLayout from "../../../app/layout/adminLayout";

function StatusBadge({ status }) {
    const cls = status === "Selesai" ? "badge-selesai" : status === "Proses" ? "badge-proses" : status === "Ditolak" ? "badge-ditolak" : "badge-menunggu";
    return <span className={cls}>{status}</span>;
}

const daftarBulan = [
    { val: "01", name: "Januari" }, { val: "02", name: "Februari" },
    { val: "03", name: "Maret" }, { val: "04", name: "April" },
    { val: "05", name: "Mei" }, { val: "06", name: "Juni" },
    { val: "07", name: "Juli" }, { val: "08", name: "Agustus" },
    { val: "09", name: "September" }, { val: "10", name: "Oktober" },
    { val: "11", name: "November" }, { val: "12", name: "Desember" },
];

export default function LaporanAdminPage() {
    const [laporan, setLaporan] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const [filterStatus, setFilterStatus] = useState("");
    const [filterKategori, setFilterKategori] = useState("");
    const [searchSiswa, setSearchSiswa] = useState("");
    const [filterBulan, setFilterBulan] = useState("");
    const [filterTanggal, setFilterTanggal] = useState("");

    const [selectedLaporan, setSelectedLaporan] = useState(null);
    const [updateData, setUpdateData] = useState({ status: "", feedback: "" });

    const fetchData = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ status: filterStatus, category: filterKategori, search: searchSiswa, month: filterBulan, date: filterTanggal });
            const res = await fetch(`/api/admin/aspirasi?${params.toString()}`);
            const data = await res.json();
            setLaporan(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Gagal fetch laporan:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetch("/api/kategori").then(r => r.json()).then(d => setCategories(d));
    }, []);

    useEffect(() => {
        const t = setTimeout(fetchData, 500);
        return () => clearTimeout(t);
    }, [filterStatus, filterKategori, searchSiswa, filterBulan, filterTanggal]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/admin/aspirasi", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id_aspirasi: selectedLaporan.id_aspirasi, ...updateData }),
            });
            if (res.ok) {
                alert("Status laporan berhasil diperbarui!");
                setSelectedLaporan(null);
                fetchData();
            } else {
                alert("Gagal update laporan");
            }
        } catch (error) {
            console.error("Update error:", error);
        }
    };

    const resetFilter = () => {
        setFilterStatus(""); setFilterKategori(""); setSearchSiswa(""); setFilterBulan(""); setFilterTanggal("");
    };

    return (
        <AdminLayout>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

                {/* Page Header */}
                <div className="animate-fade-in-up">
                    <h1 style={{ fontSize: "22px", fontWeight: "800", color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "4px" }}>
                        Laporan Masuk
                    </h1>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                        Kelola dan tanggapi semua laporan pengaduan siswa.
                    </p>
                </div>

                {/* FILTER BAR */}
                <div className="filter-bar animate-fade-in-up-delay-1">
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-end", marginBottom: "16px" }}>
                        <div style={{ flex: "2 1 200px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Cari Siswa
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="NIS atau nama siswa..."
                                value={searchSiswa}
                                onChange={(e) => setSearchSiswa(e.target.value)}
                            />
                        </div>
                        <div style={{ flex: "1 1 150px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Status
                            </label>
                            <select className="form-input" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                                <option value="">Semua Status</option>
                                <option value="Menunggu">Menunggu</option>
                                <option value="Proses">Proses</option>
                                <option value="Selesai">Selesai</option>
                            </select>
                        </div>
                        <div style={{ flex: "1 1 150px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Kategori
                            </label>
                            <select className="form-input" value={filterKategori} onChange={(e) => setFilterKategori(e.target.value)}>
                                <option value="">Semua Kategori</option>
                                {categories.map(c => (
                                    <option key={c.id_kategori} value={c.id_kategori}>{c.ket_kategori}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div style={{
                        display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-end",
                        paddingTop: "16px", borderTop: "1px solid var(--border-subtle)"
                    }}>
                        <div style={{ flex: "1 1 140px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Bulan
                            </label>
                            <select className="form-input" value={filterBulan} onChange={(e) => { setFilterBulan(e.target.value); setFilterTanggal(""); }}>
                                <option value="">Pilih Bulan...</option>
                                {daftarBulan.map(b => <option key={b.val} value={b.val}>{b.name}</option>)}
                            </select>
                        </div>
                        <div style={{ flex: "1 1 140px" }}>
                            <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                Tanggal
                            </label>
                            <input
                                type="date"
                                className="form-input"
                                value={filterTanggal}
                                onChange={(e) => { setFilterTanggal(e.target.value); setFilterBulan(""); }}
                            />
                        </div>
                        <div style={{ display: "flex", gap: "10px" }}>
                            <button onClick={resetFilter} className="btn-danger">
                                Reset Filter
                            </button>
                            <button onClick={fetchData} className="btn-secondary" style={{ padding: "11px 14px" }}>
                                🔄
                            </button>
                        </div>
                    </div>
                </div>

                {/* TABLE */}
                <div className="glass-card animate-fade-in-up-delay-2" style={{ overflow: "hidden" }}>
                    <div style={{ overflowX: "auto" }}>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Siswa / Tanggal</th>
                                    <th>Laporan / Lokasi</th>
                                    <th>Kategori</th>
                                    <th>Status</th>
                                    <th style={{ textAlign: "center" }}>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
                                            <span style={{
                                                display: "inline-flex", alignItems: "center", gap: "10px"
                                            }}>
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
                                ) : laporan.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ padding: "48px", textAlign: "center", color: "var(--text-muted)", fontStyle: "italic" }}>
                                            Tidak ada data ditemukan.
                                        </td>
                                    </tr>
                                ) : laporan.map((item) => (
                                    <tr key={item.id_aspirasi}>
                                        <td>
                                            <p style={{ fontWeight: "700", color: "var(--text-primary)", marginBottom: "3px" }}>
                                                {item.inputAspirasi?.siswa?.nama || "User"}
                                            </p>
                                            <p style={{ fontSize: "10px", color: "var(--text-muted)", fontFamily: "monospace", marginBottom: "3px" }}>
                                                NIS: {item.inputAspirasi?.nis}
                                            </p>
                                            <p style={{ fontSize: "10px", color: "var(--text-muted)" }}>
                                                📅 {new Date(item.inputAspirasi?.created_at).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}
                                            </p>
                                        </td>
                                        <td>
                                            <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "6px", maxWidth: "200px" }}>
                                                {item.inputAspirasi?.ket}
                                            </p>
                                            <span style={{
                                                fontSize: "10px", fontWeight: "700", color: "#22d3ee",
                                                background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)",
                                                padding: "2px 10px", borderRadius: "99px"
                                            }}>
                                                📍 {item.inputAspirasi?.lokasi}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="tag-kategori">{item.kategori?.ket_kategori}</span>
                                        </td>
                                        <td>
                                            <StatusBadge status={item.status} />
                                        </td>
                                        <td style={{ textAlign: "center" }}>
                                            <button
                                                onClick={() => {
                                                    setSelectedLaporan(item);
                                                    setUpdateData({ status: item.status, feedback: item.feedback || "" });
                                                }}
                                                style={{
                                                    background: "rgba(124,58,237,0.12)",
                                                    border: "1px solid rgba(124,58,237,0.25)",
                                                    color: "#c4b5fd",
                                                    borderRadius: "10px",
                                                    padding: "7px 16px",
                                                    fontSize: "11px", fontWeight: "700",
                                                    cursor: "pointer",
                                                    transition: "all 0.2s",
                                                    fontFamily: "inherit",
                                                }}
                                                onMouseEnter={e => { e.currentTarget.style.background = "rgba(124,58,237,0.25)"; e.currentTarget.style.borderColor = "rgba(124,58,237,0.5)"; }}
                                                onMouseLeave={e => { e.currentTarget.style.background = "rgba(124,58,237,0.12)"; e.currentTarget.style.borderColor = "rgba(124,58,237,0.25)"; }}
                                            >
                                                Respon
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* MODAL */}
            {selectedLaporan && (
                <div className="modal-backdrop">
                    <div className="modal-box">
                        {/* Modal Header */}
                        <div style={{
                            padding: "20px 24px",
                            borderBottom: "1px solid var(--border-subtle)",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            background: "rgba(124,58,237,0.06)",
                        }}>
                            <div>
                                <h3 style={{ fontSize: "15px", fontWeight: "700", color: "var(--text-primary)" }}>
                                    Tanggapi Laporan #{selectedLaporan.id_aspirasi}
                                </h3>
                                <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "3px" }}>
                                    {selectedLaporan.inputAspirasi?.siswa?.nama}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedLaporan(null)}
                                style={{
                                    background: "rgba(255,255,255,0.06)", border: "1px solid var(--border-subtle)",
                                    borderRadius: "10px", width: "32px", height: "32px",
                                    cursor: "pointer", color: "var(--text-muted)", fontSize: "14px",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                }}
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleUpdate} style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
                            {/* Preview laporan */}
                            <div style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid var(--border-subtle)",
                                borderRadius: "14px",
                                padding: "16px",
                            }}>
                                <p style={{ fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                                    Isi Laporan
                                </p>
                                <p style={{ fontSize: "13px", color: "var(--text-secondary)", fontStyle: "italic", lineHeight: "1.6" }}>
                                    "{selectedLaporan.inputAspirasi?.ket}"
                                </p>
                            </div>

                            {/* Status Buttons */}
                            <div>
                                <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "12px" }}>
                                    Ubah Status
                                </label>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
                                    {["Menunggu", "Proses", "Selesai"].map((s) => (
                                        <button
                                            key={s}
                                            type="button"
                                            onClick={() => setUpdateData({ ...updateData, status: s })}
                                            style={{
                                                padding: "10px",
                                                borderRadius: "12px",
                                                fontSize: "12px", fontWeight: "700",
                                                cursor: "pointer",
                                                transition: "all 0.2s",
                                                border: updateData.status === s ? "1px solid rgba(124,58,237,0.5)" : "1px solid var(--border-subtle)",
                                                background: updateData.status === s
                                                    ? "linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.2))"
                                                    : "rgba(255,255,255,0.03)",
                                                color: updateData.status === s ? "#e9d5ff" : "var(--text-muted)",
                                                boxShadow: updateData.status === s ? "0 4px 16px rgba(124,58,237,0.25)" : "none",
                                                fontFamily: "inherit",
                                            }}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Feedback */}
                            <div>
                                <label style={{ display: "block", fontSize: "10px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "10px" }}>
                                    Feedback Admin
                                </label>
                                <textarea
                                    required
                                    className="form-input"
                                    rows={4}
                                    placeholder="Ketik balasan atau instruksi untuk siswa..."
                                    value={updateData.feedback}
                                    onChange={(e) => setUpdateData({ ...updateData, feedback: e.target.value })}
                                    style={{ resize: "none" }}
                                />
                            </div>

                            <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
                                <button type="button" onClick={() => setSelectedLaporan(null)} className="btn-secondary" style={{ flex: 1 }}>
                                    Batal
                                </button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                                    Simpan Respons
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </AdminLayout>
    );
}