import { crx } from "@crxjs/vite-plugin";
import babelPlugin from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import zip from "vite-plugin-zip-pack";

import manifest from "./manifest.config";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), babelPlugin({ presets: [reactCompilerPreset()] }), crx({ manifest }), zip({ outDir: "release", outFileName: "release.zip" })],
  server: { port: 3000, cors: { origin: [/chrome-extension:\/\//] } },
});
