import { NextResponse } from "next/server";
import { siswaService } from "../../../../../services/siswaService";
import { auth } from "../../../../../auth";

// 1. FUNGSI UPDATE (PUT)
export async function PUT(req, { params }) {
    const session = await auth();

    // Proteksi Admin
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { nis } = await params; // Ambil NIS dari URL yang di-await (Next.js 15)
        const body = await req.json(); // Ambil data baru dari frontend

        // Panggil service untuk update ke database
        // Kita parse nis ke Int karena di DB tipenya Int
        const updatedSiswa = await siswaService.updateSiswa(parseInt(nis), body);

        return NextResponse.json(updatedSiswa);
    } catch (error) {
        console.error("Update Error:", error);
        return NextResponse.json({ message: "Gagal update data siswa" }, { status: 500 });
    }
}

// 2. FUNGSI DELETE (DELETE)
export async function DELETE(req, { params }) {
    const session = await auth();

    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { nis } = await params; // Await params in Next.js 15
        await siswaService.deleteSiswa(parseInt(nis));

        return NextResponse.json({ message: "Siswa berhasil dihapus" });
    } catch (error) {
        console.error("Delete Error:", error);
        return NextResponse.json({ message: "Gagal menghapus siswa" }, { status: 500 });
    }
}