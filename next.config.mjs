/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [new URL('http://127.0.0.1:8000/images/**')],
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
