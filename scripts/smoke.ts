/**
 * End-to-end smoke check: runs the main user path against real services
 * (no UI, no LLM) and fails loudly. Run with `bun run smoke`.
 * Keep it, extend it as features land, and run it before every commit.
 */
let failures = 0;

function check(name: string, ok: boolean, detail?: unknown) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (!ok) {
    failures++;
    if (detail !== undefined) console.log("      ", detail);
  }
}

// Example: replace with real steps, e.g. read → propose → apply → rollback.
check("smoke script runs", true);

if (failures > 0) {
  console.log(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nall checks passed");
