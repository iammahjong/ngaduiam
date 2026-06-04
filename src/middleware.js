import { auth } from "./auth";
export default auth((req) => {
    const { nextUrl } = req;
    const isLoggedIn = !!req.auth;
    const role = req.auth?.user?.role;

    // Proteksi halaman Admin
    if (nextUrl.pathname.startsWith("/admin") && role !== "admin") {
        return Response.redirect(new URL("/login", nextUrl));
    }

    // Proteksi halaman Siswa
    if (nextUrl.pathname.startsWith("/siswa") && role !== "siswa") {
        return Response.redirect(new URL("/login", nextUrl));
    }
});

export const config = {
    matcher: ["/admin/:path*", "/siswa/:path*"],
};