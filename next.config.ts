// next.config.ts
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // Next/Image + static export
  trailingSlash: true,           // nicer S3/CF default object behavior
};
export default config;
