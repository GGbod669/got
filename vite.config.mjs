import { defineConfig } from "vite";
import { resolve } from "node:path";

const { CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN } =
  process.env;
const domain = GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN || "app.github.dev";

export default defineConfig({
  root: "preview",
  appType: "mpa",
  envDir: false,
  publicDir: false,
  server: {
    host: CODESPACE_NAME ? "0.0.0.0" : "127.0.0.1",
    port: 3000,
    strictPort: true,
    allowedHosts: CODESPACE_NAME ? [`${CODESPACE_NAME}-3000.${domain}`] : [],
    fs: { allow: [resolve("preview"), resolve("node_modules")] },
  },
  build: { outDir: "../dist", emptyOutDir: true },
});
