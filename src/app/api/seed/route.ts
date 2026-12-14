import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";
import { spawn } from "node:child_process";
import path from "node:path";

export const dynamic = "force-dynamic";

interface SeedState {
  status: "idle" | "running" | "completed" | "error";
  startedAt: string | null;
  finishedAt: string | null;
  error: string | null;
  logs: string[];
}

declare global {
  var __seedState: SeedState | undefined;
}

function getSeedState(): SeedState {
  if (!globalThis.__seedState) {
    globalThis.__seedState = {
      status: "idle",
      startedAt: null,
      finishedAt: null,
      error: null,
      logs: [],
    };
  }
  return globalThis.__seedState;
}

async function getDatabaseStats() {
  const host = process.env.MYSQL_HOST || "localhost";
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = process.env.MYSQL_USER || "root";
  const password = process.env.MYSQL_PASSWORD || "";
  const database = process.env.MYSQL_DATABASE || "islamic_muhammad";

  let conn: mysql.Connection | null = null;
  try {
    conn = await mysql.createConnection({
      host,
      port,
      user,
      password,
      database,
      charset: "utf8mb4",
    });

    const countTable = async (table: string) => {
      try {
        const [rows] = await conn!.query<mysql.RowDataPacket[]>(
          `SELECT COUNT(*) AS cnt FROM \`${table}\``
        );
        return Number(rows[0]?.cnt ?? 0);
      } catch {
        return 0;
      }
    };

    const [surahs, verses, hadithBooks, hadithChapters, hadiths, namesOfAllah] =
      await Promise.all([
        countTable("surahs"),
        countTable("verses"),
        countTable("hadith_books"),
        countTable("hadith_chapters"),
        countTable("hadiths"),
        countTable("names_of_allah"),
      ]);

    return {
      connected: true,
      database,
      counts: {
        surahs,
        verses,
        hadith_books: hadithBooks,
        hadith_chapters: hadithChapters,
        hadiths,
        names_of_allah: namesOfAllah,
      },
    };
  } catch (err) {
    return {
      connected: false,
      database,
      error: (err as Error).message,
      counts: {
        surahs: 0,
        verses: 0,
        hadith_books: 0,
        hadith_chapters: 0,
        hadiths: 0,
        names_of_allah: 0,
      },
    };
  } finally {
    if (conn) await conn.end().catch(() => {});
  }
}

function startSeederProcess(force = false) {
  const state = getSeedState();
  if (state.status === "running") return;

  state.status = "running";
  state.startedAt = new Date().toISOString();
  state.finishedAt = null;
  state.error = null;
  state.logs = [`[${state.startedAt}] Starting seeder...`];

  const seedScript = path.join(process.cwd(), "scripts", "seed.mjs");
  const args = force ? [seedScript] : [seedScript, "--if-empty"];

  const child = spawn(process.execPath, args, {
    cwd: process.cwd(),
    env: process.env,
  });

  const pushLines = (chunk: Buffer) => {
    const lines = chunk
      .toString("utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    for (const line of lines) {
      state.logs.push(line);
      if (state.logs.length > 80) state.logs.shift();
    }
  };

  child.stdout?.on("data", pushLines);
  child.stderr?.on("data", pushLines);

  child.on("error", (err) => {
    state.status = "error";
    state.error = err.message;
    state.finishedAt = new Date().toISOString();
    state.logs.push(`ERROR: ${err.message}`);
  });

  child.on("close", (code) => {
    state.finishedAt = new Date().toISOString();
    if (code === 0) {
      state.status = "completed";
    } else {
      state.status = "error";
      state.error = `Seeder exited with code ${code}`;
    }
  });
}

export async function GET(req: NextRequest) {
  const statusOnly = req.nextUrl.searchParams.get("status") === "1";
  const force = req.nextUrl.searchParams.get("force") === "1";

  if (!statusOnly) {
    startSeederProcess(force);
  }

  const [stats, state] = await Promise.all([
    getDatabaseStats(),
    Promise.resolve(getSeedState()),
  ]);

  return NextResponse.json({
    seeder: state,
    stats,
  });
}

export async function POST(req: NextRequest) {
  const force = req.nextUrl.searchParams.get("force") === "1";
  startSeederProcess(force);

  const [stats, state] = await Promise.all([
    getDatabaseStats(),
    Promise.resolve(getSeedState()),
  ]);

  return NextResponse.json({
    seeder: state,
    stats,
  });
}
