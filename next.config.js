/** @type {import('next').NextConfig} */
const webpack = require("webpack");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    // Ignore canvas module to prevent build errors with Konva
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };
    
    config.resolve.fallback = {
      ...config.resolve.fallback,
      canvas: false,
    };

    // Use IgnorePlugin to ignore canvas module
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /^canvas$/,
      })
    );

    // Externalize canvas for server-side builds
    if (isServer) {
      config.externals = [...(config.externals || []), "canvas"];
    }

    return config;
  },
};

module.exports = nextConfig;
