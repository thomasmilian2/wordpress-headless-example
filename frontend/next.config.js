/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8080',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'wordpress',
        pathname: '/wp-content/uploads/**',
      },
      // Aggiungi qui il dominio di produzione
      // {
      //   protocol: 'https',
      //   hostname: 'tuodominio.com',
      //   pathname: '/wp-content/uploads/**',
      // },
    ],
  },
};

module.exports = nextConfig;
