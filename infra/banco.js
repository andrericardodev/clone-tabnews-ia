import { Pool } from "pg";

// A DATABASE_URL tem prioridade e usa SSL, com verificação do certificado. Um
// sslmode na própria URL prevalece (sslmode=disable, por exemplo, desliga o SSL).
export const configuracao = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: true }
  : {
      host: process.env.POSTGRES_HOST,
      port: process.env.POSTGRES_PORT,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    };

const pool = new Pool({ ...configuracao, connectionTimeoutMillis: 5_000 });

// Sem este tratamento, a queda de uma conexão ociosa derrubaria o servidor.
pool.on("error", (erro) => {
  console.error("Uma conexão ociosa com o banco caiu:", erro);
});

export function consultar(texto, valores) {
  return pool.query(texto, valores);
}
