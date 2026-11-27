import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "filmdb.sqlite");

// Återanvänd samma anslutning i dev-läge (hot reload skapar annars nya hela tiden)
const globalForDb = globalThis;

export const db = globalForDb.db ?? new Database(dbPath);

if (process.env.NODE_ENV !== "production") {
  globalForDb.db = db;
}

db.pragma("journal_mode = WAL");
