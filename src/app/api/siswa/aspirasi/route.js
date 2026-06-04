import { NextResponse } from "next/server";
import { aspirasiService } from "../../../../services/aspirasiService";
import { auth } from "../../../../auth";
import prisma from "../../../../lib/prisma";

export async function POST(req) {
    const session = await auth();

    console.log("ID USER DARI SESSION:", session?.user?.id);
    // 1. Cek Auth & Role
    if (!session || session.user.role !== "siswa") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // 2. Verifikasi ulang apakah siswa masih aktif (antisipasi jika sudah di-soft-delete tapi session masih ada)
    const activeSiswa = await prisma.siswa.findFirst({
        where: { nis: parseInt(session.user.id), is_deleted: false }
    });

    if (!activeSiswa) {
        return NextResponse.json({ message: "Akun Anda telah dinonaktifkan atau dihapus." }, { status: 403 });
    }

    try {
        const body = await req.json();

        // 2. Pastikan data yang dikirim ke service adalah tipe yang benar (INT)
        const dataInput = {
            id_kategori: parseInt(body.id_kategori),
            lokasi: body.lokasi,
            ket: body.ket,
            nis: parseInt(session.user.id) // Paksa NIS jadi Integer sesuai Schema
        };

        // Validasi simpel biar gak error di Prisma
        if (isNaN(dataInput.id_kategori) || isNaN(dataInput.nis)) {
            return NextResponse.json({ message: "ID Kategori atau NIS harus angka" }, { status: 400 });
        }

        const result = await aspirasiService.createAspirasi(dataInput);
        return NextResponse.json(result, { status: 201 });

    } catch (error) {
        console.error("ERROR_POST_ASPIRASI:", error); // Biar lu bisa liat detail error di terminal
        return NextResponse.json({ message: "Gagal kirim aspirasi" }, { status: 500 });
    }
}

export async function GET() {
    const session = await auth();

    if (!session || session.user.role !== "siswa") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Verifikasi ulang apakah siswa masih aktif (antisipasi jika sudah di-soft-delete tapi session masih ada)
    const activeSiswa = await prisma.siswa.findFirst({
        where: { nis: parseInt(session.user.id), is_deleted: false }
    });

    if (!activeSiswa) {
        return NextResponse.json({ message: "Akun Anda telah dinonaktifkan atau dihapus." }, { status: 403 });
    }

    try {
        // Jangan lupa parseInt juga di sini buat query-nya
        const data = await aspirasiService.getHistoriByNis(parseInt(session.user.id));
        return NextResponse.json(data);
    } catch (error) {
        console.error("ERROR_GET_HISTORI:", error);
        return NextResponse.json({ message: "Gagal ambil histori" }, { status: 500 });
    }
}