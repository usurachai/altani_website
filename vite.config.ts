// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// TanStack Start's client hydrate modules read `process.env.*` in the browser,
// where `process` is undefined — crashing hydration into a blank page. Vite's
// `define` does not cover raw node_modules source modules in dev, so shim
// `globalThis.process` at the top of each affected module. Dev-only; the
// production build does not need it.
const processShimPlugin = {
  name: "tanstack-start-process-shim",
  apply: "serve" as const,
  enforce: "pre" as const,
  transform(code: string, id: string) {
    if (id.includes("/node_modules/@tanstack/start-client-core/") && code.includes("process.env")) {
      return { code: `globalThis.process ??= { env: {} };\n${code}`, map: null };
    }
    return null;
  },
};

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [processShimPlugin],
  },
});