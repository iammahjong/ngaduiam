import prisma from "../lib/prisma";
import bcrypt from "bcryptjs";

export const siswaService = {
    async getAllSiswa(filters = {}) {
        const { search, kelas } = filters;

        return await prisma.siswa.findMany({
            // Di dalam siswaService.getAllSiswa
            where: {
                AND: [
                    { is_deleted: false },
                    search ? { nama: { contains: search } } : {},
                    // Ganti contains jadi equals supaya kalau pilih XI, XII gak ikut muncul
                    kelas ? { kelas: { startsWith: kelas } } : {},
                ]
            },
            select: {
                nis: true,
                nama: true,
                kelas: true
                // Password sengaja nggak di-select biar aman
            },
            orderBy: { nama: 'asc' }
        });
    },

    async createSiswa(data) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        return await prisma.siswa.create({
            data: {
                nis: parseInt(data.nis),
                nama: data.nama,
                kelas: data.kelas,
                password: hashedPassword
            }
        });
    },

    async getByNis(nis) {
        return await prisma.siswa.findUnique({
            where: { nis: parseInt(nis) }
        });
    },
    async deleteSiswa(nis) {
        return await prisma.siswa.update({
            where: {
                nis: parseInt(nis), // Pastikan di-parse ke Int kalau di DB itu Int
            },
            data: {
                is_deleted: true
            }
        });
    },
    async updateSiswa(nis, data) {
        const updateData = {
            nama: data.nama,
            kelas: data.kelas,
        };

        // Update password cuma kalau diisi di form
        if (data.password && data.password !== "") {
            updateData.password = await bcrypt.hash(data.password, 10);
        }

        return await prisma.siswa.update({
            where: { nis: nis },
            data: updateData,
        });
    },
};