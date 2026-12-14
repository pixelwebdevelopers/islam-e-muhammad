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

    const { spawn } = await import("node:child_process");
    const path = await import("node:path");

    const seedScript = path.join(process.cwd(), "scripts", "seed.mjs");
    console.log("[Auto-Seed] Checking MySQL database status on startup...");

    // Run non-blocking in the background so Next.js / Hostinger health checks pass immediately
    const child = spawn(process.execPath, [seedScript, "--if-empty"], {
      cwd: process.cwd(),
      stdio: "inherit",
      env: process.env,
    });

    child.on("error", (err) => {
      console.error("[Auto-Seed] Failed to start seeder:", err.message);
    });
  }
}
