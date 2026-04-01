import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function getBasePath() {
  const basePath = process.env.VITE_BASE_PATH;

  if (!basePath) {
    return "./";
  }

  if (basePath === "/" || basePath === "./") {
    return basePath;
  }

  return basePath.endsWith("/") ? basePath : `${basePath}/`;
}

export default defineConfig({
  base: getBasePath(),
  plugins: [react(), tailwindcss()],
});
