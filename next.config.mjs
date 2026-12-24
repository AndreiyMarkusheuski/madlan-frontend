/** @type {import('next').NextConfig} */
const config = {
  output: 'standalone',
  allowedDevOrigins: ['127.0.0.1'],
  async rewrites() {
    return [{ source: '/api/:path*', destination: 'http://api:4000/api/:path*' }];
  },
};
export default config;
