import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function byCodeUnit(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function copyDirDeterministic(src: string, dst: string): void {
  rmSync(dst, { recursive: true, force: true });
  mkdirSync(dst, { recursive: true });

  const entries = readdirSync(src, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith('.'))
    .sort((a, b) => byCodeUnit(a.name, b.name));

  for (const entry of entries) {
    const srcPath = join(src, entry.name);
    const dstPath = join(dst, entry.name);
    const stat = lstatSync(srcPath);

    if (stat.isDirectory()) {
      copyDirDeterministic(srcPath, dstPath);
    } else if (stat.isFile()) {
      writeFileSync(dstPath, readFileSync(srcPath));
    }
  }
}

function main(): void {
  const rootDir = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const gameSrc = join(rootDir, 'game');
  const screenshotsSrc = process.env.MAKEFUN_SCREENSHOTS_DIR || join(rootDir, 'screenshots');

  mkdirSync(outDir, { recursive: true });

  copyDirDeterministic(gameSrc, join(outDir, 'game'));

  if (existsSync(screenshotsSrc) && lstatSync(screenshotsSrc).isDirectory()) {
    copyDirDeterministic(screenshotsSrc, join(outDir, 'screenshots'));
  }

  const dossierBytes = buildDossier(outDir, DOSSIER_CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
}

main();
