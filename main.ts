// Suit Thief — make.fun Best Card Game entry (Node 22, standard library only).
//
// The game itself is the static site in game/ (a single index.html, no network
// requests, keyboard + mouse). This program hands it in: it copies game/ and
// screenshots/ from beside this file into the output directory (/output in the
// grader, or $MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with
// buildDossier from the vendored make.fun library, under this competition's caps.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// This competition's dossier caps: at most 4 screenshots of 256 KiB each,
// game/ at most 993 entries and 48 MiB, paths at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Suit Thief dossier written to', join(out, 'dossier.json'));
