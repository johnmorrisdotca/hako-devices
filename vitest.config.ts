import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/*.test.ts"],
    // The byte-for-byte checks build the full catalogue twice.
    testTimeout: 180_000,
    maxWorkers: 2,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.data.ts", "src/**/*.d.ts"],
      reporter: ["text-summary", "html"],
      thresholds: { lines: 83, branches: 78, functions: 86, statements: 83 },
    },
  },
});
