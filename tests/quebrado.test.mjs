import { describe, expect, it, vi } from "vitest";

const naoUsada = 1;

describe("quebrado de propósito", () => {
  it("usa mock", () => {
    const falso = vi.fn();
    falso();
    expect(falso).toHaveBeenCalled();
  });

  it("tem expect que nunca roda", () => {
    if (false) {
      expect(1).toBe(1);
    }
  });
});
