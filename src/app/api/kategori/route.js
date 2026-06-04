import { NextResponse } from "next/server";
import { kategoriService } from "../../../services/kategoriService";

export async function GET() {
    try {
        const data = await kategoriService.getAll();
        return NextResponse.json(data);
    } catch (error) {
        console.error("GET_KATEGORI_ERR:", error);
        return NextResponse.json({ message: "Gagal ambil kategori" }, { status: 500 });
    }
}