/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects() {
        return [
            {
                source: '/',
                destination: '/login',
                permanent: true, // Biar SEO dan browser tau ini pindah permanen
            },
        ]
    },
};

export default nextConfig;
