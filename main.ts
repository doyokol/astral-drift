// Entrypoint for make.fun bounty best-space-exploration-game-20261204-1200.
// "Make the best space exploration game" — runs on Node 22, no network.
//
// What it does: copies the playable game (game/) into the grader output
// directory and writes a dossier describing it. The game itself is static
// files (game/index.html) that open and play in a desktop browser offline.
// Everything this program reads ships in this repository; nothing is
// fetched, and the output is deterministic.
import { cp, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE: string = dirname(fileURLToPath(import.meta.url));
const OUT: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

async function exists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir: string, base = ""): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await listFiles(join(dir, entry.name), rel)));
    else out.push(rel);
  }
  return out.sort();
}

async function main(): Promise<void> {
  await mkdir(OUT, { recursive: true });
  // The playable game, at the output root so out/index.html opens directly.
  await cp(join(HERE, "game"), OUT, { recursive: true });
  // Screenshots ride along for the judges (the graded set is screenshots/ in the repo).
  if (await exists(join(HERE, "screenshots"))) {
    await cp(join(HERE, "screenshots"), join(OUT, "screenshots"), { recursive: true });
  }
  const files = await listFiles(join(HERE, "game"));
  const dossier = [
    "# Astral Drift — Salvage Run (dossier)",
    "",
    "A complete, original space-exploration game for make.fun bounty",
    "best-space-exploration-game-20261204-1200. It runs offline in a desktop",
    "browser from static files: open out/index.html (or game/index.html).",
    "",
    "## The game",
    "- Pilot a salvage ship across Kepler's Wake, a six-site star system.",
    "- Sites worth reaching: Tidegate Station (home dock), Cinder (lava world),",
    "  Verdant (ocean world), The Shallows (asteroid field), Echo Fleet",
    "  (derelict ghost fleet), Pale Choir (ice world).",
    "- Resources: fuel, hull, credits, ore, salvage — all shown in the HUD.",
    "- A ship's log records every discovery (surveys, pickups, damage, flares).",
    "- Contracts: recover 40 salvage, survey all 5 sites, mine 20 ore.",
    "  Finish all three to win; lose the ship to hull 0 or run dry adrift.",
    "- Hazards: solar flares (telegraphed expanding rings), mines near Echo",
    "  Fleet, asteroid collisions, and the star's own heat.",
    "- Controls: W A S D / arrows to fly, hold E to survey / mine / dock,",
    "  click anywhere to autopilot there, P pause, M mute, R restart.",
    "- Sound is synthesized with WebAudio; art is drawn in code. No assets,",
    "  no network, no copies of any commercial game.",
    "",
    "## Files shipped (game/)",
    ...files.map((f) => `- ${f}`),
    "",
    "## How it was built",
    "- One self-contained HTML file (game/index.html), plain JavaScript + Canvas 2D.",
    "- Deterministic world layout (seeded RNG, seed 20261204).",
    "- Staged screenshot scenes via ?scene=cruise|survey|victory render the",
    "  game's own code in mid-flight states; ?demo=1 flies a tour on autopilot.",
    "",
  ].join("\n");
  await writeFile(join(OUT, "dossier.md"), dossier, "utf8");
  console.log(`astral-drift: wrote ${OUT}/index.html + dossier.md (${files.length} game file(s))`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
