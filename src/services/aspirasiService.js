import prisma from "../lib/prisma";

export const aspirasiService = {
    // SISWA: Kirim Laporan Baru
    async createAspirasi(data) {
        return await prisma.$transaction(async (tx) => {
            // 1. Simpan ke InputAspirasi
            const input = await tx.inputAspirasi.create({
                data: {
                    nis: parseInt(data.nis),
                    id_kategori: parseInt(data.id_kategori),
                    lokasi: data.lokasi,
                    ket: data.ket,
                },
            });

            // 2. Buat status awal di tabel Aspirasi
            // PENTING: Harus masukin id_pelaporan DAN id_kategori sesuai skema lu
            const statusAwal = await tx.aspirasi.create({
                data: {
                    id_pelaporan: input.id_pelaporan, // Sesuai relasi @unique di skema
                    id_kategori: parseInt(data.id_kategori), // Wajib ada karena di skema gak optional
                    status: "Menunggu",
                    feedback: "-",
                },
            });

            return { input, statusAwal };
        });
    },

    // SISWA: Ambil Riwayat
    async getHistoriByNis(nis) {
        return await prisma.aspirasi.findMany({
            where: {
                inputAspirasi: { nis: parseInt(nis) }
            },
            include: {
                inputAspirasi: {
                    include: {
                        kategori: true
                    }
                },
                // Karena di skema lu Aspirasi juga punya relasi kategori langsung:
                kategori: true
            },
            orderBy: { updated_at: 'desc' }
        });
    },

    // SISWA: Ambil Riwayat Tunggal Berdasarkan ID dan Terproteksi Kepemilikan (NIS)
    async getAspirasiByIdAndNis(id, nis) {
        return await prisma.aspirasi.findFirst({
            where: {
                id_aspirasi: parseInt(id),
                inputAspirasi: { nis: parseInt(nis) }
            },
            include: {
                kategori: true,
                inputAspirasi: {
                    include: {
                        siswa: { select: { nama: true, kelas: true, nis: true } }
                    }
                }
            }
        });
    },

    // ADMIN: Update Status
    async updateAspirasi(id, { status, feedback }) {
        return await prisma.aspirasi.update({
            where: { id_aspirasi: parseInt(id) },
            data: {
                status: status, // Pastikan isinya Menunggu/Proses/Selesai
                feedback: feedback,
                updated_at: new Date()
            }
        });
    },
    // Tambahkan/Update fungsi ini di aspirasiService.js
    // src/services/aspirasiService.js

    async getAllAspirasi(filters = {}) {
        const { status, category, search, month, date } = filters;
        let whereClause = {};

        // Filter Status & Kategori
        if (status) whereClause.status = status;
        if (category) whereClause.id_kategori = parseInt(category);

        // Filter Search Siswa (Nama/NIS)
        if (search) {
            whereClause.inputAspirasi = {
                siswa: {
                    OR: [
                        { nama: { contains: search } },
                        { nis: isNaN(parseInt(search)) ? undefined : parseInt(search) }
                    ]
                }
            };
        }

        // --- LOGIKA FILTER TANGGAL & BULAN ---
        if (date) {
            // Filter Tanggal Spesifik (Mulai dari jam 00:00 sampai 23:59)
            const targetDate = new Date(date);
            const nextDay = new Date(date);
            nextDay.setDate(targetDate.getDate() + 1);

            whereClause.inputAspirasi = {
                ...whereClause.inputAspirasi,
                created_at: {
                    gte: targetDate,
                    lt: nextDay
                }
            };
        } else if (month) {
            // Filter Berdasarkan Bulan (Tahun berjalan)
            const currentYear = new Date().getFullYear();
            const startDate = new Date(`${currentYear}-${month}-01`);
            const endDate = new Date(currentYear, parseInt(month), 1); // Awal bulan berikutnya

            whereClause.inputAspirasi = {
                ...whereClause.inputAspirasi,
                created_at: {
                    gte: startDate,
                    lt: endDate
                }
            };
        }

        return await prisma.aspirasi.findMany({
            where: whereClause,
            include: {
                kategori: true,
                inputAspirasi: {
                    include: {
                        siswa: { select: { nama: true, kelas: true } }
                    }
                }
            },
            orderBy: { id_aspirasi: 'desc' }
        });
    },
    // ADMIN: Ambil Detail Berdasarkan ID
    async getById(id) {
        return await prisma.aspirasi.findUnique({
            where: { id_aspirasi: parseInt(id) },
            include: {
                kategori: true,
                inputAspirasi: {
                    include: {
                        siswa: { select: { nama: true, kelas: true, nis: true } }
                    }
                }
            }
        });
    },
};