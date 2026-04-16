import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  // Trace workspace packages from monorepo root so they're included in the
  // standalone bundle (needed for @autonocx/shared-types, @autonocx/ui, etc.)
  outputFileTracingRoot: path.join(__dirname, "../../"),
};

export default nextConfig;
