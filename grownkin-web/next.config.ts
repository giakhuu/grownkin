import type { NextConfig } from 'next';

const config: NextConfig = {
  headers() {
    return [
      { source: '/pets/:path*', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] },
      { source: '/_next/static/media/:path*', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] },
    ];
  },
};

export default config;
