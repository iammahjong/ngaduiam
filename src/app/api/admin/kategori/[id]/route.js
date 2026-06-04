import { NextResponse } from "next/server";
import { kategoriService } from "../../../../../services/kategoriService";
import { auth } from "../../../../../auth";

export async function DELETE(req, { params }) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await params;
        await kategoriService.delete(id);
        return NextResponse.json({ message: "Kategori dihapus" });
    } catch (error) {
        return NextResponse.json({ message: "Gagal hapus" }, { status: 500 });
    }
}

export async function PUT(req, { params }) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await params;
        const { ket_kategori } = await req.json();
        const data = await kategoriService.update(id, ket_kategori);
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ message: "Gagal update" }, { status: 500 });
    }
}
