import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Roda depois de `npm run build` (veja o script `test`).
describe("build de produção", () => {
  it("gera a pasta .next com o BUILD_ID", () => {
    expect(existsSync(".next/BUILD_ID")).toBe(true);
  });
});
