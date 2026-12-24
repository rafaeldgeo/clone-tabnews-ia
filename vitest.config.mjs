import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    // Todo teste precisa executar pelo menos um expect.
    expect: { requireAssertions: true },
    include: ["tests/**/*.test.{js,mjs}"],
    // O build do Next.js pode demorar.
    testTimeout: 30_000,
  },
});
