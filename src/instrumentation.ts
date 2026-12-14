export async function register() {
  // Run only in the Node.js server runtime (never during `next build` or Edge runtime)
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.NEXT_PHASE !== "phase-production-build" &&
    process.env.AUTO_SEED_ON_START !== "false"
  ) {
    const g = globalThis as typeof globalThis & { __autoSeedTriggered?: boolean };
    if (g.__autoSeedTriggered) return;
    g.__autoSeedTriggered = true;

    const { runSeeder } = await import("@/lib/seeder");
    console.log("[Auto-Seed] Checking MySQL database status on startup...");

    // Run non-blocking in-process so Hostinger health checks pass immediately
    void runSeeder({
      ifEmpty: true,
      onLog: (msg) => console.log(`[Auto-Seed] ${msg}`),
    }).catch((err: Error) => {
      console.error("[Auto-Seed] Error:", err.message);
    });
  }
}
