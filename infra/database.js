import { Client } from "pg";

const HOSTS_LOCAIS = ["localhost", "127.0.0.1", "::1"];

function criarConfig() {
  const config = { connectionTimeoutMillis: 5000 };

  if (process.env.DATABASE_URL) {
    config.connectionString = process.env.DATABASE_URL;
    // Bancos remotos (ex.: Neon) exigem SSL; o Postgres local do Docker não tem.
    const { hostname } = new URL(process.env.DATABASE_URL);
    if (!HOSTS_LOCAIS.includes(hostname)) {
      config.ssl = true;
    }
    return config;
  }

  return {
    ...config,
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ssl: HOSTS_LOCAIS.includes(process.env.POSTGRES_HOST) ? false : true,
  };
}

// Abre uma conexão, executa a consulta e fecha a conexão em seguida.
// Usa DATABASE_URL quando existir; senão, as variáveis POSTGRES_*.
export async function query(textoOuConfig, valores) {
  const client = new Client(criarConfig());

  try {
    await client.connect();
    return await client.query(textoOuConfig, valores);
  } finally {
    await client.end();
  }
}
