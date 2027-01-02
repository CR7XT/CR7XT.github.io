import type { NextConfig } from 'next';

// GitHub Pages only serves files, so the whole site is exported as static HTML.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};
export default config;
