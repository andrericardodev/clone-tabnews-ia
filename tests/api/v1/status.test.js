import { Client } from "pg";
import { afterAll, beforeAll, expect, inject, test } from "vitest";

const url = `${inject("url")}/api/v1/status`;
const conexoes = [];

async function conectar() {
  const conexao = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
  await conexao.connect();
  conexoes.push(conexao);
  return conexao;
}

async function buscarStatus() {
  const resposta = await fetch(url);
  expect(resposta.status).toBe(200);
  return resposta.json();
}

let banco;

beforeAll(async () => {
  banco = await conectar();
});

afterAll(async () => {
  await Promise.all(conexoes.map((conexao) => conexao.end()));
});

test("GET /api/v1/status retorna a data e a hora atuais", async () => {
  const antes = Date.now();
  const { data_hora } = await buscarStatus();
  const depois = Date.now();

  const instante = new Date(data_hora);
  expect(instante.toISOString()).toBe(data_hora);
  expect(instante.getTime()).toBeGreaterThanOrEqual(antes);
  expect(instante.getTime()).toBeLessThanOrEqual(depois);
});

test("GET /api/v1/status retorna a versão e o máximo de conexões do banco", async () => {
  const versao = await banco.query("SHOW server_version");
  const maximo = await banco.query("SHOW max_connections");

  const { banco_de_dados } = await buscarStatus();

  expect(banco_de_dados.versao).toBe(versao.rows[0].server_version);
  expect(banco_de_dados.conexoes_maximas).toBe(
    Number(maximo.rows[0].max_connections),
  );
});

test("GET /api/v1/status conta as conexões abertas no banco", async () => {
  const antes = await buscarStatus();
  await Promise.all([conectar(), conectar(), conectar()]);
  const depois = await buscarStatus();

  expect(depois.banco_de_dados.conexoes_abertas).toBe(
    antes.banco_de_dados.conexoes_abertas + 3,
  );
});

test("GET /api/v1/status responde sem erros", async () => {
  await fetch(url);
});
