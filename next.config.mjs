/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/focus/:path*',
        destination: 'http://therelationshipslab.com/api/:path*',
      },
    ];
  },
};

export default nextConfig;

