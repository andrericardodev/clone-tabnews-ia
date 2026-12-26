import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const SEM_MOCKS =
  "Os testes acessam o servidor e o banco de verdade, sem mocks (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  {
    // Inclui os arquivos de apoio, para um mock não entrar por um import.
    files: ["tests/**/*.js"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          doMock: SEM_MOCKS,
          fn: SEM_MOCKS,
          importMock: SEM_MOCKS,
          mock: SEM_MOCKS,
          mockObject: SEM_MOCKS,
          setSystemTime: SEM_MOCKS,
          spyOn: SEM_MOCKS,
          stubEnv: SEM_MOCKS,
          stubGlobal: SEM_MOCKS,
          useFakeTimers: SEM_MOCKS,
          when: SEM_MOCKS,
        },
      ],
    },
  },
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
