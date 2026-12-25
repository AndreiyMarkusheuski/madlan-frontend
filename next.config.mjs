/** @type {import('next').NextConfig} */
const config = {
  output: 'standalone',

  allowedDevOrigins: ['127.0.0.1'],

  async rewrites() {
    return [
      {
        source: '/api/health',
        destination: 'http://api:4000/api/health',
      },
      {
        source: '/api/listings/results',
        destination: 'http://api:4000/api/listings/results',
      },
      {
        source: '/api/listings/recommendations',
        destination: 'http://api:4000/api/listings/recommendations',
      },
    ];
  },
};

export default config;