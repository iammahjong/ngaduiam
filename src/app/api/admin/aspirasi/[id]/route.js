import { NextResponse } from "next/server";
import { aspirasiService } from "../../../../../services/aspirasiService";
import { auth } from "../../../../../auth";

export async function GET(req, { params }) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await params;
        const data = await aspirasiService.getById(id);
        if (!data) return NextResponse.json({ message: "Not Found" }, { status: 404 });
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ message: "Error" }, { status: 500 });
    }
}

export async function PUT(req, { params }) {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id } = await params;
        const body = await req.json(); // Isinya { status, feedback }
        const updated = await aspirasiService.updateAspirasi(id, body);
        return NextResponse.json(updated);
    } catch (error) {
        return NextResponse.json({ message: "Gagal update aspirasi" }, { status: 500 });
    }
}