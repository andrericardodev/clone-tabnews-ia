import { consultar } from "../../../../infra/banco.js";

export async function GET() {
  const resultado = await consultar(`
    SELECT
      current_setting('server_version') AS versao,
      current_setting('max_connections')::int AS conexoes_maximas,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
          AND backend_type = 'client backend'
      ) AS conexoes_abertas
  `);

  return Response.json({
    data_hora: new Date().toISOString(),
    banco_de_dados: resultado.rows[0],
  });
}
