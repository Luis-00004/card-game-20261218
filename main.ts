// Suit Thief — make.fun Best Card Game entry (Node 22, standard library only).
//
// The game itself is the static site in game/ (a single index.html, no network
// requests, keyboard + mouse). This program hands it in: it copies game/ and
// screenshots/ from beside this file into the output directory (/output in the
// grader, or $MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with
// buildDossier from the vendored make.fun library, under this competition's caps.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// This competition's screenshot caps, checked up front so a bad screenshots/
// folder fails here with a clear message instead of deep inside buildDossier.
const SCREENSHOT_MIN_COUNT = 3;
const SCREENSHOT_MAX_COUNT = 4;
const SCREENSHOT_MAX_BYTES = 262144; // 256 KiB

function validateScreenshots(dir: string): void {
  if (!existsSync(dir)) {
    throw new Error(
      `screenshots/ is missing: expected ${SCREENSHOT_MIN_COUNT}-${SCREENSHOT_MAX_COUNT} ` +
        `screenshots of at most ${SCREENSHOT_MAX_BYTES} bytes each`,
    );
  }
  const files = readdirSync(dir)
    .filter((name) => statSync(join(dir, name)).isFile())
    .sort();
  if (files.length < SCREENSHOT_MIN_COUNT || files.length > SCREENSHOT_MAX_COUNT) {
    throw new Error(
      `screenshots/ has ${files.length} file(s), expected ` +
        `${SCREENSHOT_MIN_COUNT}-${SCREENSHOT_MAX_COUNT}: ${files.join(', ') || '(none)'}`,
    );
  }
  for (const name of files) {
    const { size } = statSync(join(dir, name));
    if (size > SCREENSHOT_MAX_BYTES) {
      throw new Error(
        `screenshot ${name} is ${size} bytes, over the ${SCREENSHOT_MAX_BYTES}-byte cap`,
      );
    }
  }
}

validateScreenshots(join(here, 'screenshots'));

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// This competition's dossier caps: at most 4 screenshots of 256 KiB each,
// game/ at most 993 entries and 48 MiB, paths at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: SCREENSHOT_MAX_COUNT, max_bytes: SCREENSHOT_MAX_BYTES },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Suit Thief dossier written to', join(out, 'dossier.json'));
