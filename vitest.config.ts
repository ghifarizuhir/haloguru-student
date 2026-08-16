import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "api",
          environment: "node",
          include: ["apps/api/**/*.test.ts"],
        },
      },
      "apps/web/vite.config.ts",
      "packages/*",
    ],
  },
});
