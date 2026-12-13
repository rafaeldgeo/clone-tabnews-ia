import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:net";
import { parseEnv } from "node:util";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Roda depois de `npm run build` (veja o script `test`).
let servidor;
let url;

function portaLivre() {
  return new Promise((resolve, reject) => {
    const s = createServer();
    s.once("error", reject);
    s.listen(0, () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}

// Credenciais do banco: .env.development (local) ou variáveis do ambiente (CI).
function variaveisDeAmbiente() {
  const arquivo = ".env.development";
  const doArquivo = existsSync(arquivo)
    ? parseEnv(readFileSync(arquivo, "utf8"))
    : {};
  return { ...process.env, ...doArquivo };
}

async function aguardarServidor(url, processo) {
  const limite = Date.now() + 20_000;
  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(`next start encerrou com código ${processo.exitCode}`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error("O servidor não ficou pronto a tempo");
}

beforeAll(async () => {
  const porta = await portaLivre();
  url = `http://127.0.0.1:${porta}`;
  // Chama o Node direto (sem npx/npm) para que kill() derrube o próprio servidor.
  servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(porta)],
    { stdio: "ignore", env: variaveisDeAmbiente() },
  );
  await aguardarServidor(url, servidor);
}, 30_000);

afterAll(async () => {
  if (!servidor || servidor.exitCode !== null) return;
  const encerrou = new Promise((resolve) => servidor.once("exit", resolve));
  servidor.kill("SIGTERM");
  await encerrou;
});

describe("servidor de produção", () => {
  it("a home retorna 200 e mostra “Em construção” no <h1>", async () => {
    const res = await fetch(url);
    expect(res.status).toBe(200);
    // O <title> também tem esse texto, então confere o <h1> especificamente.
    expect(await res.text()).toMatch(/<h1[^>]*>Em construção<\/h1>/);
  });

  it("um endereço que não existe retorna 404", async () => {
    const res = await fetch(`${url}/essa-pagina-nao-existe`);
    expect(res.status).toBe(404);
  });

  it("GET /api/v1/status retorna data, versão e conexões do banco real", async () => {
    const antes = Date.now();
    const res = await fetch(`${url}/api/v1/status`);
    expect(res.status).toBe(200);

    const corpo = await res.json();
    const { database } = corpo.dependencies;

    // Data/hora atual em ISO 8601.
    const atualizadoEm = new Date(corpo.updated_at).getTime();
    expect(corpo.updated_at).toBe(new Date(atualizadoEm).toISOString());
    expect(atualizadoEm).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm).toBeLessThanOrEqual(Date.now() + 1000);

    // Valores vindos do Postgres de verdade.
    expect(database.version).toMatch(/^19\./);
    expect(database.max_connections).toBeGreaterThan(0);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});
