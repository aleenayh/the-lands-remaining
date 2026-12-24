import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      corePlugins: { preflight: false },
    }),
    svgr({
      svgrOptions: {
        exportType: "named",
        ref: true,
        svgo: false,
        titleProp: true,
      },
      include: "**/*.svg",
    }),
  ],
  css: {
    postcss: {
      plugins: [],
    },
  },
  build: {
    outDir: "build", // CRA's default build output
  },
  resolve: {
    tsconfigPaths: true,
  },
  //inject package.json version as environment variable
  define: {
    "import.meta.env.VITE_SCHEMA_VERSION": JSON.stringify(
      process.env.npm_package_version,
    ),
  },
});
