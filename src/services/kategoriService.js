import prisma from "../lib/prisma";

export const kategoriService = {
    async getAll() {
        return await prisma.kategori.findMany({
            where: { is_deleted: false },
            orderBy: { ket_kategori: 'asc' }
        });
    },

    async getById(id) {
        return await prisma.kategori.findUnique({
            where: { id_kategori: parseInt(id) }
        });
    },

    // Tambahin fungsi ini biar Admin bisa input kategori baru
    async create(keterangan) {
        return await prisma.kategori.create({
            data: {
                ket_kategori: keterangan
            }
        });
    },

    // (Opsional) Fungsi hapus kategori
    async delete(id) {
        return await prisma.kategori.update({
            where: { id_kategori: parseInt(id) },
            data: { is_deleted: true }
        });
    },

    async update(id, keterangan) {
        return await prisma.kategori.update({
            where: { id_kategori: parseInt(id) },
            data: {
                ket_kategori: keterangan
            }
        });
    }
};
