const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // 1. Seed Admin
    await prisma.admin.upsert({
        where: { username: 'admin' },
        update: {},
        create: {
            username: 'admin',
            password: hashedPassword,
        },
    });


    // 2. Seed Kategori
    const categories = [
        { ket_kategori: 'Kebersihan' },
        { ket_kategori: 'Fasilitas Kelas' },
        { ket_kategori: 'Kesehatan' },
    ];

    for (const cat of categories) {
        await prisma.kategori.create({
            data: cat,
        });
    }

    console.log('Seed data sukses');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });