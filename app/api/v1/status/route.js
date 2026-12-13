import { query } from "../../../../infra/database.js";

// Sempre consulta o banco na hora da requisição (nunca vem de cache).
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [versao, maximo, abertas] = await Promise.all([
      query("SHOW server_version;"),
      query("SHOW max_connections;"),
      query(
        "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
        [process.env.POSTGRES_DB],
      ),
    ]);

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          version: versao.rows[0].server_version,
          max_connections: Number(maximo.rows[0].max_connections),
          opened_connections: abertas.rows[0].total,
        },
      },
    });
  } catch (error) {
    console.error("Falha ao consultar o status do banco:", error);
    return Response.json(
      { error: "Banco de dados indisponível" },
      { status: 503 },
    );
  }
}
