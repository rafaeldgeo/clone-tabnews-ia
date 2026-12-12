import { spawn } from "node:child_process";
import { createServer } from "node:net";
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
    { stdio: "ignore" },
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
});
