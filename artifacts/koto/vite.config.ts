import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { androidShell } from "./scripts/vite-android-shell";

// PORT is read only by `server` and `preview` below — a production build writes
// files and never binds a port. Demanding it at module load made `vite build`
// throw in every environment that does not inject PORT, which is every one
// except Replit. It stays authoritative when present: an unparseable value is
// still a hard error, and the server options below are applied exactly as before.
const rawPort = process.env.PORT;
const port = rawPort === undefined ? undefined : Number(rawPort);

if (port !== undefined && (Number.isNaN(port) || port <= 0)) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

// BASE_PATH does reach the build: it becomes vite's `base`, the prefix on every
// emitted asset URL. It defaults to "/" because that is what a site served from
// a domain root needs, which is how this deploys on Cloudflare Pages. Set it
// explicitly to serve from a sub-path.
const basePath = process.env.BASE_PATH ?? "/";

// `vite build --ssr src/entry-server.tsx` is the second step of `build`: it bundles the app for
// Node so scripts/prerender.mjs can render each sitemap route to static HTML. That bundle goes to
// dist/server, outside the published dist/public, and gets no copy of public/.
//
// `vite build --mode android` is the app's own build, into dist/android. It is never prerendered.
export default defineConfig(({ command, isSsrBuild, mode }) => ({
  base: basePath,
  // The page of samples (/amostra) is for whoever draws the site: Cloudflare Pages names the branch it builds, and a
  // build of `main`, of the app or of CI leaves the page out, code and all.
  define: {
    __SAMPLES__: JSON.stringify(command === "serve" || (mode !== "android" && Boolean(process.env.CF_PAGES_BRANCH) && process.env.CF_PAGES_BRANCH !== "main")),
  },
  plugins: [
    react(),
    tailwindcss(),
    mode === "android" && androidShell(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, isSsrBuild ? "dist/server" : mode === "android" ? "dist/android" : "dist/public"),
    emptyOutDir: true,
    copyPublicDir: !isSsrBuild,
  },
  server: {
    ...(port === undefined ? {} : { port, strictPort: true }),
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    ...(port === undefined ? {} : { port }),
    host: "0.0.0.0",
    allowedHosts: true,
  },
}));
