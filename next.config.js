/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  experimental:
    process.platform === "win32"
      ? {
          cpus: 1,
          workerThreads: false,
        }
      : undefined,
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "flagcdn.com" }]
  },
  outputFileTracingIncludes: {
    "/*": ["./data/archive/**/*"]
  }
};

module.exports = nextConfig;
