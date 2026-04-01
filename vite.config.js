import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function getBasePath() {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }

  if (process.env.GITHUB_ACTIONS !== "true") {
    return "/";
  }

  const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
  return repositoryName.endsWith(".github.io") ? "/" : `/${repositoryName}/`;
}

export default defineConfig({
  base: getBasePath(),
  plugins: [react(), tailwindcss()],
});
