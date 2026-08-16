import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    root: "../../",
    include: ["apps/**/*.test.ts"],
    environment: "node",
  },
});
