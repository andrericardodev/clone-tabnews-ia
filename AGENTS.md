# AGENTS.md

Clone do TabNews criado com IA no curso.dev/ia.

## Stack

- Next.js com App Router (diretório `app/`)
- JavaScript, sem TypeScript

## Produção

- Hospedado na Vercel, no domínio https://clone-tabnews-ia-one-eta.vercel.app.

## Convenções

- Textos da interface e mensagens de commit em português (pt-BR).

## Testes

- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de verdade, sem mocks.
- O banco precisa estar no ar antes de `npm test`: `docker compose up -d --wait`.

## Lint e formatação

- ESLint (`eslint-config-next/core-web-vitals`) e Prettier com a configuração padrão.
- Depois de alterar código, rode `npm run format` e `npm run lint`.
- Antes de cada commit, `npm run format:check` e `npm run lint` devem passar sem erros.
- Não desative regras com `eslint-disable`; corrija o código.
