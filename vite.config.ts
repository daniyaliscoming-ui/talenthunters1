// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
//
// Production Readiness Sprint (build fix): this project deploys to Vercel, but the
// wrapper's Nitro build defaults to a Cloudflare Workers target (see comment above,
// and src/server.ts's previous Cloudflare-module `fetch(request, env, ctx)` shape).
// That target/host mismatch is the most likely cause of the Vercel build failure
// ("Could not resolve entry for router entry: router") — Nitro builds a Cloudflare
// Workers-shaped bundle, which Vercel's build/runtime cannot resolve or run.
// Explicitly targeting "vercel" makes Nitro emit a Vercel-compatible server bundle.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    target: "vercel",
  },
});
