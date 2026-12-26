/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every image is already a small WebP. Resizing on request only made the first visit slower.
  images: { unoptimized: true },
};

export default nextConfig;
