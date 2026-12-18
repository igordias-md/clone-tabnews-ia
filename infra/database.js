import { Client } from "pg";

// Em ambientes como o Preview da Vercel, o banco (Neon) é informado por uma
// única DATABASE_URL e exige SSL. No banco local (Docker), usamos as
// credenciais separadas do .env.development, sem SSL.
function getClientConfig() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  };
}

async function query(queryObject) {
  const client = new Client(getClientConfig());

  await client.connect();

  try {
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
