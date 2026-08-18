/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produces a minimal, self-contained .next/standalone folder (server.js +
  // only the node_modules files actually needed) for easy deployment without
  // shipping the whole repo. See deploy/README.md for what else needs to be
  // copied alongside it (this app also reads/writes plain JSON files on disk
  // for its content store and contact-form enquiries, which output tracing
  // can't see since those paths are computed at runtime, not statically).
  output: "standalone",
};

export default nextConfig;
