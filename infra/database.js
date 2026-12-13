import { Client } from "pg";

// Abre uma conexão, executa a consulta e fecha a conexão em seguida.
export async function query(textoOuConfig, valores) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5000,
  });

  try {
    await client.connect();
    return await client.query(textoOuConfig, valores);
  } finally {
    await client.end();
  }
}
