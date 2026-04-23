/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'uitnwoquejxrfxlncggj.supabase.co',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
