/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "stoveandbarrel.com", pathname: "/cdn/shop/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/pages/about-us", destination: "/about", permanent: false },
      { source: "/pages/contact", destination: "/contact", permanent: false },
      { source: "/pages/reviews", destination: "/reviews", permanent: false },
      { source: "/pages/faqs", destination: "/faq", permanent: false },
      { source: "/pages/wholesale-application", destination: "/wholesale", permanent: false },
      { source: "/pages/beard-balm-coming-soon", destination: "/beard-balm", permanent: false },
      { source: "/collections", destination: "/shop", permanent: false },
      { source: "/collections/beard-oils", destination: "/shop/beard-oils", permanent: false },
      { source: "/collections/grooming-tools", destination: "/shop/grooming-tools", permanent: false },
      { source: "/collections/lifestyle", destination: "/shop/lifestyle", permanent: false },
      { source: "/collections/bundles", destination: "/shop/bundles", permanent: false },
      { source: "/blogs/journal", destination: "/journal", permanent: false },
    ];
  },
};

export default nextConfig;
