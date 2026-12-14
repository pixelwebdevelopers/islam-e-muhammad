import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";
import { runSeeder, SEEDER_DB_CONFIG } from "@/lib/seeder";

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
  let conn: mysql.Connection | null = null;
  try {
    conn = await mysql.createConnection({
      ...SEEDER_DB_CONFIG,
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
      database: SEEDER_DB_CONFIG.database,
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
      database: SEEDER_DB_CONFIG.database,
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

function startSeederInProcess(force = false) {
  const state = getSeedState();
  if (state.status === "running") return;

  state.status = "running";
  state.startedAt = new Date().toISOString();
  state.finishedAt = null;
  state.error = null;
  state.logs = [`[${state.startedAt}] Starting seeder...`];

  void runSeeder({
    ifEmpty: !force,
    onLog: (msg) => {
      state.logs.push(msg);
      if (state.logs.length > 80) state.logs.shift();
    },
  })
    .then(() => {
      state.status = "completed";
      state.finishedAt = new Date().toISOString();
    })
    .catch((err: Error) => {
      state.status = "error";
      state.error = err.message;
      state.finishedAt = new Date().toISOString();
      state.logs.push(`ERROR: ${err.message}`);
    });
}

export async function GET(req: NextRequest) {
  const statusOnly = req.nextUrl.searchParams.get("status") === "1";
  const force = req.nextUrl.searchParams.get("force") === "1";

  if (!statusOnly) {
    startSeederInProcess(force);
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
  startSeederInProcess(force);

  const [stats, state] = await Promise.all([
    getDatabaseStats(),
    Promise.resolve(getSeedState()),
  ]);

  return NextResponse.json({
    seeder: state,
    stats,
  });
}
