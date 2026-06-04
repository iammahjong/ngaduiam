"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function DetailAspirasi() {
    const { id } = useParams();
    const router = useRouter();
    const [item, setItem] = useState(null);
    const [status, setStatus] = useState("");
    const [feedback, setFeedback] = useState("");

    useEffect(() => {
        fetch(`/api/admin/aspirasi/${id}`).then(res => res.json()).then(data => {
            setItem(data);
            setStatus(data.status);
            setFeedback(data.feedback || "");
        });
    }, [id]);

    const handleUpdate = async () => {
        await fetch(`/api/admin/aspirasi/${id}`, {
            method: "PUT",
            body: JSON.stringify({ status, feedback }),
        });
        router.push("/admin/dashboard");
    };

    if (!item) return <p className="p-10 text-center">Loading...</p>;

    return (
        <div className="max-w-3xl mx-auto p-10">
            <div className="bg-white p-8 rounded-2xl shadow-lg border">
                <h2 className="text-xl font-bold mb-4">Detail Pengaduan #{id}</h2>
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div><p className="text-gray-500">Pelapor:</p><p className="font-bold">{item.inputAspirasi.siswa.nama}</p></div>
                    <div><p className="text-gray-500">Lokasi:</p><p className="font-bold">{item.inputAspirasi.lokasi}</p></div>
                    <div className="col-span-2"><p className="text-gray-500">Keterangan:</p><p>{item.inputAspirasi.ket}</p></div>
                </div>

                <hr className="my-6" />

                <div className="space-y-4">
                    <label className="block text-sm font-medium">Update Status</label>
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full p-3 border rounded-lg">
                        <option value="Menunggu">Menunggu</option>
                        <option value="Proses">Proses</option>
                        <option value="Selesai">Selesai</option>
                    </select>

                    <label className="block text-sm font-medium">Feedback Admin</label>
                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="w-full p-3 border rounded-lg h-32"
                        placeholder="Tulis balasan untuk siswa..."
                    />

                    <button onClick={handleUpdate} className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold">
                        Simpan Perubahan
                    </button>
                </div>
            </div>
        </div>
    );
}