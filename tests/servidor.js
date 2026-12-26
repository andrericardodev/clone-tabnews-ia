import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

const TEMPO_LIMITE_PARA_INICIAR = 30_000;
const TEMPO_LIMITE_PARA_DESLIGAR = 5_000;

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Executa o Next.js direto pelo Node.js, sem npm ou npx no meio, para que o
// sinal de desligamento chegue ao próprio servidor.
function executarNext(...argumentos) {
  return spawn(process.execPath, [next, ...argumentos], {
    stdio: "inherit",
    // O Vitest define NODE_ENV como "test", mas aqui testamos a produção.
    env: { ...process.env, NODE_ENV: "production" },
  });
}

async function fazerBuild() {
  const [codigo] = await once(executarNext("build"), "exit");
  if (codigo !== 0) throw new Error("O build falhou.");
}

async function buscarPortaLivre() {
  const servidor = createServer().listen(0, "127.0.0.1");
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

function encerrou(processo) {
  return processo.exitCode !== null || processo.signalCode !== null;
}

async function esperarServidor(processo, url) {
  const limite = Date.now() + TEMPO_LIMITE_PARA_INICIAR;

  while (Date.now() < limite) {
    if (encerrou(processo)) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }

    try {
      await fetch(url, { signal: AbortSignal.timeout(1000) });
      return;
    } catch {
      await esperar(100);
    }
  }

  throw new Error("O servidor não respondeu a tempo.");
}

async function desligar(processo) {
  if (encerrou(processo)) return;

  const saida = once(processo, "exit");
  processo.kill("SIGTERM");
  const forcar = setTimeout(
    () => processo.kill("SIGKILL"),
    TEMPO_LIMITE_PARA_DESLIGAR,
  );
  await saida;
  clearTimeout(forcar);
}

export default async function setup(projeto) {
  await fazerBuild();

  const porta = await buscarPortaLivre();
  const url = `http://127.0.0.1:${porta}`;
  const servidor = executarNext("start", "-H", "127.0.0.1", "-p", `${porta}`);

  try {
    await esperarServidor(servidor, url);
  } catch (erro) {
    await desligar(servidor);
    throw erro;
  }

  projeto.provide("url", url);

  return () => desligar(servidor);
}
