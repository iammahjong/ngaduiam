import { NextResponse } from "next/server";
import { aspirasiService } from "../../../../services/aspirasiService";
import { auth } from "../../../../auth";

export async function GET(req) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { searchParams } = new URL(req.url);
        const filters = {
            status: searchParams.get("status"),
            category: searchParams.get("category"),
            search: searchParams.get("search"),
            month: searchParams.get("month"), // Ambil param bulan
            date: searchParams.get("date"),   // Ambil param tanggal
        };

        const data = await aspirasiService.getAllAspirasi(filters);
        return NextResponse.json(data);
    } catch (error) {
        console.error("ADMIN_GET_ERROR:", error);
        return NextResponse.json({ message: "Gagal memuat data" }, { status: 500 });
    }
}

export async function PUT(req) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        // Ambil ID dari body atau URL. Di sini kita asumsikan ID ada di body.
        const { id_aspirasi, status, feedback } = body;

        const result = await aspirasiService.updateAspirasi(id_aspirasi, { status, feedback });
        return NextResponse.json(result);
    } catch (error) {
        console.error("ADMIN_UPDATE_ERROR:", error);
        return NextResponse.json({ message: "Gagal update data" }, { status: 500 });
    }
}