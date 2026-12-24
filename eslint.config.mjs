import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "@vitest/eslint-plugin";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  // Regras recomendadas do JavaScript (ESLint).
  js.configs.recommended,
  ...nextVitals,
  // Regras do Vitest só nos testes.
  {
    files: ["tests/**/*.{js,mjs}"],
    ...vitest.configs.recommended,
  },
  // Testes E2E não usam mocks (veja as regras do AGENTS.md).
  {
    files: ["tests/**/*.{js,mjs}"],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: "Mocks não são permitidos: os testes usam o servidor e o banco reais.",
          doMock:
            "Mocks não são permitidos: os testes usam o servidor e o banco reais.",
          fn: "Mocks não são permitidos: os testes usam o servidor e o banco reais.",
          spyOn:
            "Mocks não são permitidos: os testes usam o servidor e o banco reais.",
          stubGlobal:
            "Mocks não são permitidos: os testes usam o servidor e o banco reais.",
          stubEnv:
            "Mocks não são permitidos: os testes usam o servidor e o banco reais.",
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
