import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);

    expect(body.dependencies.database.version).toBe("19.0");
    expect(body.dependencies.database.max_connections).toBe(100);
    // A única conexão aberta é a que a própria rota usa para consultar.
    expect(body.dependencies.database.opened_connections).toBe(1);
  });
});
