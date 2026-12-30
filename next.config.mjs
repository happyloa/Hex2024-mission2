/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    localPatterns: [{ pathname: "/image/**", search: "" }],
  },
};

export default nextConfig;
