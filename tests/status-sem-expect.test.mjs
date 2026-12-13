import { describe, it } from "vitest";

// SEM EXPECT DE PROPÓSITO: o ESLint (vitest/expect-expect) deve reprovar.
describe("status", () => {
  it("teste sem nenhuma verificação", async () => {
    await fetch("http://127.0.0.1:3000/api/v1/status");
  });
});
