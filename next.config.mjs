/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve images as-is, never through Vercel's image optimiser: compress them before adding them.
    unoptimized: true,
    qualities: [75, 90],
  },
};

export default nextConfig;
