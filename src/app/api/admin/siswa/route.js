import { NextResponse } from "next/server";
import { siswaService } from "../../../../services/siswaService";
import { auth } from "../../../../auth";

export async function GET(req) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { searchParams } = new URL(req.url);
        const filters = {
            search: searchParams.get("search") || "",
            kelas: searchParams.get("kelas") || ""
        };

        const data = await siswaService.getAllSiswa(filters);
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ message: "Gagal ambil data siswa" }, { status: 500 });
    }
}

export async function POST(req) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json(); // { nis, nama, kelas, password }
        const newSiswa = await siswaService.createSiswa(body);
        return NextResponse.json(newSiswa, { status: 201 });
    } catch (error) {
        console.error("Error creating siswa:", error);
        return NextResponse.json({ message: "Gagal tambah siswa" }, { status: 500 });
    }
}