import { NextResponse } from "next/server";
import { aspirasiService } from "../../../../../services/aspirasiService";
import { auth } from "../../../../../auth";
import prisma from "../../../../../lib/prisma";

export async function GET(req, { params }) {
    const session = await auth();

    if (!session || session.user.role !== "siswa") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Verifikasi apakah siswa masih aktif
    const activeSiswa = await prisma.siswa.findFirst({
        where: { nis: parseInt(session.user.id), is_deleted: false }
    });

    if (!activeSiswa) {
        return NextResponse.json({ message: "Akun Anda telah dinonaktifkan." }, { status: 403 });
    }

    try {
        const { id } = await params;
        const nis = session.user.id;
        
        const data = await aspirasiService.getAspirasiByIdAndNis(id, nis);

        if (!data) {
            return NextResponse.json({ message: "Data tidak ditemukan atau bukan milik Anda." }, { status: 404 });
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error("ERROR_GET_DETAIL_ASPIRASI:", error);
        return NextResponse.json({ message: "Gagal ambil detail aspirasi" }, { status: 500 });
    }
}
