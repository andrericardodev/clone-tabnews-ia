import { Pool } from "pg";

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  connectionTimeoutMillis: 5_000,
});

// Sem este tratamento, a queda de uma conexão ociosa derrubaria o servidor.
pool.on("error", (erro) => {
  console.error("Uma conexão ociosa com o banco caiu:", erro);
});

export function consultar(texto, valores) {
  return pool.query(texto, valores);
}
