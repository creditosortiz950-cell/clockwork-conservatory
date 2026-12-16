// The Clockwork Conservatory — make.fun entry hand-in (Node 22, standard
// library only). Copies game/ and screenshots/ beside this file into the
// output directory and writes dossier.json with the kit's buildDossier.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Submit with the formal title:
//   --title "The Clockwork Conservatory — Spot 120 Differences Across 12 Glasshouse Scenes, Chain Finds to Freeze Time (3 Modes, 120 Curios)"

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
}

try {
  handIn();
  console.log('clockwork-conservatory: game, screenshots and dossier.json written');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`clockwork-conservatory: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
