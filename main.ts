// Lantern Duel — hand-in program for make.fun's "best card game" bounty.
//
// The game itself is the static site under game/ (one self-contained
// game/index.html: no build step, no network, no external assets). This
// program copies game/ and screenshots/ from beside itself into the output
// directory and writes dossier.json there with buildDossier from the
// vendored make.fun library, under the same caps the bounty gate uses.
//
// In the grader the output directory is /output. Locally, point
// MAKEFUN_OUTPUT_DIR at a scratch folder instead:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then serve game/ with any static server and open it in desktop Chrome.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps: only text_max_bytes shapes the dossier bytes; the rest
// make this program refuse exactly what the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn(): void {
  // Fail loudly and early, before copying anything, if the entry is incomplete:
  // the gate needs game/index.html and 3-4 screenshots, and a half-copied
  // output directory would only confuse the next run.
  if (!existsSync(join(here, 'game', 'index.html'))) {
    console.error('Lantern Duel: game/index.html is missing — nothing handed in.');
    process.exitCode = 1;
    return;
  }
  const shots = existsSync(join(here, 'screenshots'))
    ? readdirSync(join(here, 'screenshots')).filter((n) => !n.startsWith('.'))
    : [];
  if (shots.length < 3 || shots.length > 4) {
    console.error(`Lantern Duel: screenshots/ holds ${shots.length} images, the bounty wants 3 or 4 — nothing handed in.`);
    process.exitCode = 1;
    return;
  }
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  try {
    const dossier = buildDossier(out, caps);
    writeFileSync(join(out, 'dossier.json'), dossier);
    console.log(`Lantern Duel handed in: game/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${out}`);
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`Lantern Duel: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  }
}

handIn();
