import { spawn } from "node:child_process";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30000;

async function waitForServer() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms.`);
}

export default async function setup({ provide }) {
  // O `next start` roda em modo produção e não lê o `.env.development`.
  // Carregando aqui, o servidor herda as credenciais do banco local.
  process.loadEnvFile(".env.development");

  // Sobe o build de produção (gerado antes por `next build`) num grupo de
  // processos próprio, para que o teardown encerre o servidor por completo.
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    detached: true,
    stdio: "ignore",
  });

  const stopServer = () => {
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch {
      // O servidor já foi encerrado.
    }
  };

  try {
    await waitForServer();
  } catch (error) {
    stopServer();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return stopServer;
}
