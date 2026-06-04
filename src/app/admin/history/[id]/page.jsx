"use client";
import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import AdminLayout from "../../../../app/layout/adminLayout";

export default function DetailHistoryAdmin() {
    const params = useParams();
    const router = useRouter();
    const idParam = params?.id;

    const [aspirasi, setAspirasi] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDetail = useCallback(async () => {
        if (!idParam) return;
        try {
            const res = await fetch(`/api/admin/aspirasi/${idParam}`);
            if (res.ok) {
                setAspirasi(await res.json());
            } else {
                alert("Archive record not found.");
                router.push("/admin/history");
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
            <AdminLayout>
                <div className="max-w-3xl space-y-6">
                    <div className="h-10 w-32 bg-slate-200 animate-pulse rounded-xl" />
                    <div className="h-40 w-full bg-slate-100 animate-pulse rounded-3xl" />
                    <div className="grid grid-cols-2 gap-6">
                        <div className="h-24 bg-slate-100 animate-pulse rounded-2xl" />
                        <div className="h-24 bg-slate-100 animate-pulse rounded-2xl" />
                    </div>
                </div>
            </AdminLayout>
        );
    }

    if (!aspirasi) return null;

    const steps = ["Menunggu", "Proses", "Selesai", "Ditolak"];
    const statusIdx = steps.indexOf(aspirasi.status);
    const currentStepIndex = statusIdx === -1 ? 0 : (statusIdx === 3 ? 2 : statusIdx);

    const formatDate = (dateString) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleDateString("id-ID", {
            day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
        });
    };

    return (
        <AdminLayout>
            <div className="max-w-4xl pb-10">
                {/* Header Section */}
                <div className="flex items-center gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Link href="/admin/history" className="group flex items-center justify-center w-12 h-12 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 transition-all">
                        <span className="text-slate-600 group-hover:-translate-x-1 transition-transform">←</span>
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-black text-white tracking-tight">Detail Arsip</h1>
                            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg border border-blue-100">#{aspirasi.id_aspirasi}</span>
                        </div>
                        <p className="text-sm text-slate-500 font-medium">Peninjauan menyeluruh laporan yang telah masuk.</p>
                    </div>
                </div>

                {/* Progress Stepper - Match with Admin Palette */}
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 mb-8 relative overflow-hidden">
                    <div className="relative flex justify-between items-center z-10">
                        {/* Background Line */}
                        <div className="absolute height-[2px] h-0.5 left-[10%] right-[10%] bg-slate-100 z-0" />

                        {/* Progress Line */}
                        <div
                            className={`absolute h-0.5 left-[10%] transition-all duration-1000 ease-in-out z-0 ${aspirasi.status === "Ditolak" ? "bg-red-500" : "bg-purple-900"}`}
                            style={{ width: `${(currentStepIndex / 2) * 80}%` }}
                        />

                        {["Menunggu", "Proses", "Selesai"].map((step, idx) => {
                            const isCompleted = idx < currentStepIndex;
                            const isCurrent = idx === currentStepIndex;
                            const isDitolak = aspirasi.status === "Ditolak" && isCurrent;

                            return (
                                <div key={idx} className="relative z-10 flex flex-col items-center w-24">
                                    <div className={`
                                        w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold transition-all duration-500
                                        ${isDitolak ? "bg-red-500 text-white shadow-lg shadow-red-200" :
                                            isCurrent ? "bg-blue-600 text-white shadow-lg shadow-blue-200" :
                                                isCompleted ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-400 border border-slate-100"}
                                    `}>
                                        {isDitolak ? "✕" : (isCompleted ? "✓" : idx + 1)}
                                    </div>
                                    <p className={`mt-3 text-[10px] font-black uppercase tracking-widest ${isCurrent || isCompleted ? "text-slate-800" : "text-slate-400"}`}>
                                        {isDitolak ? "Ditolak" : step}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Nama Pelapor</label>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-600 border">
                                {aspirasi.inputAspirasi?.siswa?.nama?.charAt(0) || "U"}
                            </div>
                            <div>
                                <p className="text-slate-800 font-bold">{aspirasi.inputAspirasi?.siswa?.nama || "Unknown"}</p>
                                <p className="text-[11px] text-slate-400 font-medium">NIS: {aspirasi.inputAspirasi?.nis || "-"}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Waktu Pengiriman</label>
                        <p className="text-slate-800 font-bold">{formatDate(aspirasi.inputAspirasi?.created_at)}</p>
                        <p className="text-[11px] text-slate-500 font-medium mt-1">Dikirim via Sistem Web Aspirasi</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Lokasi Kejadian</label>
                        <p className="text-slate-800 font-bold flex items-center gap-2">
                            <span className="text-blue-500 text-lg">📍</span> {aspirasi.inputAspirasi?.lokasi}
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Kategori Laporan</label>
                        <span className="inline-block px-3 py-1 bg-slate-900 text-white text-[11px] font-bold rounded-lg shadow-sm">
                            {aspirasi.kategori?.ket_kategori || "—"}
                        </span>
                    </div>
                </div>

                {/* Content Section */}
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm mb-6">
                    <label className="text-[10px] text-black font-bold text-slate-400 uppercase tracking-wider block mb-4">Isi Laporan / Keluhan</label>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <p className="text-slate-700  leading-relaxed font-medium italic text-sm">
                            "{aspirasi.inputAspirasi?.ket}"
                        </p>
                    </div>
                </div>

                {/* Feedback Section */}
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                    <label className="text-[10px] font-bold text-black text-slate-400 uppercase tracking-wider block mb-4">Tanggapan Administrator</label>
                    {aspirasi.feedback && aspirasi.feedback !== "-" ? (
                        <div className={`
                            p-6 rounded-2xl border-l-4 shadow-sm
                            ${aspirasi.status === "Ditolak" ? "bg-red-50 border-red-500" : "bg-blue-50 border-purple-900"}
                        `}>
                            <p className={`text-sm leading-relaxed font-bold ${aspirasi.status === "Ditolak" ? "text-red-800" : "text-blue-900"}`}>
                                {aspirasi.feedback}
                            </p>
                        </div>
                    ) : (
                        <div className="py-10 text-center border-2 border-dashed border-slate-100 rounded-3xl">
                            <p className="text-sm text-slate-400 font-medium italic">Belum ada tanggapan yang diberikan untuk laporan ini.</p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}