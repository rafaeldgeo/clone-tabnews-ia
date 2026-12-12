import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.{js,mjs}"],
    // O build do Next.js pode demorar.
    testTimeout: 30_000,
  },
});
