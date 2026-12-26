# AGENTS.md

Clone do TabNews criado com IA no curso.dev/ia.

## Stack

- Next.js com App Router (diretório `app/`)
- JavaScript, sem TypeScript

## Convenções

- Textos da interface e mensagens de commit em português (pt-BR).

## Lint e formatação

- ESLint (`eslint-config-next/core-web-vitals`) e Prettier com a configuração padrão.
- Depois de alterar código, rode `npm run format` e `npm run lint`.
- Antes de cada commit, `npm run format:check` e `npm run lint` devem passar sem erros.
- Não desative regras com `eslint-disable`; corrija o código.
