/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Loaded with Node's require at runtime instead of being bundled.
    serverComponentsExternalPackages: ['@google/earthengine', 'google-auth-library'],
  },
  webpack: (config) => {
    // The COG decoders (@developmentseed/geotiff) use top-level await, which
    // every browser that runs WebGL2 supports.
    config.experiments = { ...config.experiments, topLevelAwait: true };
    config.output.environment = { ...config.output.environment, asyncFunction: true };
    return config;
  },
};

export default nextConfig;
