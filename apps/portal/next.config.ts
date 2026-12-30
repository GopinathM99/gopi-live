import type { NextConfig } from "next";

// Date of this build (each deploy), shown as "Last updated" in the footer.
const lastUpdated = new Date().toLocaleDateString("en-US", {
  timeZone: "America/Los_Angeles",
  month: "short",
  day: "numeric",
  year: "numeric",
});

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_LAST_UPDATED: lastUpdated },
  async headers() {
    return [
      {
        // Game bundles get cross-origin isolation so Wasm threads and
        // SharedArrayBuffer work later. Scoped to /games/* so the portal
        // itself can keep embedding third-party content freely.
        source: "/games/:path*",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
          // Games run in a sandboxed iframe with an opaque origin, so their
          // own files count as cross-origin and need an explicit CORP.
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
