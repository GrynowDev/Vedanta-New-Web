/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/villas",
        destination: "/luxury-villas-in-kufri",
        permanent: true,
      },
      {
        source: "/blogs/villa-stay-or-wellness-retreat-which-vedanta-package-actually-fits-your-kufri-tr",
        destination: "/blogs/villa-stay-or-wellness-retreat-which-vedanta-package-actually-fits-your-kufri-trip",
        permanent: true,
      },
      {
        source: "/blogs/villa-or-apartment-in-kufri-what-actually-works-for-a-three-generation-family-tr",
        destination: "/blogs/villa-or-apartment-in-kufri-what-actually-works-for-a-three-generation-family-trip",
        permanent: true,
      },
    ];
  },
};
