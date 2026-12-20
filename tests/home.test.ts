import { execSync, spawn, type ChildProcess } from "node:child_process";
import { afterAll, beforeAll, expect, test } from "vitest";

const PORT = 3100;
const URL = `http://localhost:${PORT}`;
let server: ChildProcess;

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(URL);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw new Error("Servidor não respondeu a tempo");
}

beforeAll(async () => {
  execSync("npm run build", { stdio: "inherit" });
  // Chama o node direto (sem shell) para que o kill() encerre o servidor de fato.
  server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)],
    { stdio: "inherit" },
  );
  await waitForServer();
}, 180_000);

afterAll(() => {
  server?.kill();
});

test("a home retorna 200 e mostra 'Em Construção'", async () => {
  const res = await fetch(URL);
  expect(res.status).toBe(200);
  expect(await res.text()).toContain("Em Construção");
});

test("um endereço que não existe retorna 404", async () => {
  const res = await fetch(`${URL}/nao-existe`);
  expect(res.status).toBe(404);
});
