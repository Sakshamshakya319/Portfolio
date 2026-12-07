import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      reportsDirectory: "coverage",
      reporter: ["text", "json-summary", "html"],
      include: [
        "src/types/result.ts",
        "src/config/**/*.ts",
        "src/constants/**/*.ts",
        "src/db/client.ts",
        "src/db/queries/**/*.ts",
        "src/db/schema/**/*.ts",
        "src/features/identity/intro/*.ts",
        "src/lib/**/*.ts",
        "src/server/**/*.ts",
      ],
      exclude: [
        "node_modules/**",
        ".next/**",
        "tests/**",
        "scripts/**",
        "**/*.d.ts",
        "src/types/common.ts",
      ],
    },
  },
});
