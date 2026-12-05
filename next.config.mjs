/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,

  images: {
    // serve AVIF/WebP to browsers that support them (next/image)
    formats: ['image/avif', 'image/webp'],
  },

  // Old campaign short links: real HTTP redirects (crawlers and agents follow these;
  // the previous client-side router.replace pages served an empty spinner).
  async redirects() {
    return [
      { source: '/d1', destination: '/', permanent: true },
      { source: '/d2', destination: '/', permanent: true },
      { source: '/d3', destination: '/', permanent: true },
    ]
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        ],
      },
      {
        // static brand assets in /public: cache a day, refresh in the background
        source: '/:dir(icons|images)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        // agent files: let them be discovered and fetched from any origin
        source: '/:file(llms.txt|llms-full.txt)',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      },
    ]
  },
};

export default nextConfig;
