import { defineConfig } from "vitest/config";

// Os testes rodam o servidor em produção, que não carrega este arquivo sozinho.
// Variáveis já definidas no ambiente têm prioridade.
process.loadEnvFile(new URL(".env.development", import.meta.url));

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/servidor.js",
    // Falha o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
