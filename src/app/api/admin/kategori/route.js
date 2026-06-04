import { NextResponse } from "next/server";
import { kategoriService } from "../../../../services/kategoriService";
import { auth } from "../../../../auth";

export async function POST(req) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { ket_kategori } = await req.json();
        const data = await kategoriService.create(ket_kategori);
        return NextResponse.json(data, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Gagal buat kategori" }, { status: 500 });
    }
}