# clone-tabnews-ia

Clone do TabNews criado com IA no curso.dev/ia

Site em Next.js 16.2.12 com App Router. Requer Node.js 26, a versão fixada no `package.json` (usada também pelo CI) e no `.nvmrc`. Com o nvm, execute `nvm install` para instalar e ativar essa versão.

```sh
npm install
npm run dev
```

Acesse http://localhost:3000. Para produção, execute `npm run build` e `npm start`.

## Banco de dados

O banco local é um PostgreSQL 19.0 que roda no Docker (veja `compose.yml`), com as credenciais em `.env.development`:

- `docker compose up -d --wait`: sobe o banco em `localhost:5432` e espera ficar pronto.
- `docker compose down`: desliga o banco e mantém os dados (`docker compose down -v` também apaga os dados).

O usuário, a senha e o nome do banco só são aplicados na primeira vez que ele sobe. Para trocá-los depois, apague os dados e suba de novo.

Quando a variável `DATABASE_URL` existe (como no Preview e na Produção da Vercel), ela é usada no lugar das credenciais separadas. A conexão usa SSL e verifica o certificado, a menos que a URL defina outro `sslmode`.

## API

- `GET /api/v1/status`: retorna a data e a hora atuais (UTC) e a versão, o máximo de conexões e as conexões abertas do banco.

## Testes

Os testes acessam o banco de verdade, então suba-o antes com `docker compose up -d --wait`.

`npm test` faz o build, sobe o servidor de produção em uma porta livre, roda os testes de `tests/` com o Vitest e desliga o servidor no fim.

Nos pull requests, o GitHub Actions também roda `npm test` (veja `.github/workflows/testes.yml`).

## Lint e formatação

O projeto usa ESLint e Prettier:

- `npm run lint`: verifica o código com o ESLint (`npm run lint:fix` corrige o que for possível).
- `npm run format`: formata os arquivos com o Prettier (`npm run format:check` só verifica).

Ao rodar `npm install`, um hook de pre-commit é instalado com husky e lint-staged. A cada commit, ele roda o ESLint e o Prettier só nos arquivos staged:

- problemas de formatação são corrigidos automaticamente e entram no commit;
- erros **e avisos** do ESLint bloqueiam o commit. O hook é mais rígido que o `npm run lint`, que aceita avisos.

Nos pull requests, o GitHub Actions roda `npm run lint` e `npm run format:check` (veja `.github/workflows/lint.yml`).
