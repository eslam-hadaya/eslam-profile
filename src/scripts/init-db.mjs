import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const sql = fs.readFileSync(path.join(scriptDirectory, "init-db.sql"), "utf8");

const pool = new Pool({
  connectionString: databaseUrl,
  connectionTimeoutMillis: 10000,
});

try {
  await pool.query(sql);
  console.log("Database schema initialized successfully.");
} finally {
  await pool.end();
}
