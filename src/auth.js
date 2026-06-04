// src/auth.js
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import prisma from "./lib/prisma";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
    session: { strategy: "jwt" },
    pages: { signIn: "/login" },
    providers: [
        Credentials({
            async authorize(credentials) {
                const { identifier, password } = credentials;

                // 1. Cek apakah identifier itu NIS (angka) -> Cari di tabel Siswa
                if (!isNaN(identifier)) {
                    const siswa = await prisma.siswa.findFirst({
                        where: { 
                            nis: parseInt(identifier),
                            is_deleted: false // Blokir siswa yang sudah dihapus secara soft-delete
                        },
                    });

                    if (siswa && (await bcrypt.compare(password, siswa.password))) {
                        return {
                            id: siswa.nis.toString(),
                            name: siswa.nama,
                            role: "siswa"
                        };
                    }
                }

                // 2. Jika bukan angka atau tidak ketemu di Siswa, cari di tabel Admin
                const admin = await prisma.admin.findUnique({
                    where: { username: identifier },
                });

                if (admin && (await bcrypt.compare(password, admin.password))) {
                    return {
                        id: admin.id.toString(),
                        name: admin.username,
                        role: "admin"
                    };
                }

                // 3. Kalau semua gagal
                return null;
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            // Saat pertama kali login, objek 'user' dari database ada
            if (user) {
                // Pastikan field-nya sesuai dengan user object yang di-return dari authorize
                token.sub = user.id.toString();
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.sub; // Di sini NIS dipasang ke session
                session.user.role = token.role;
            }
            return session;
        }
    },
});