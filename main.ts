import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function readCase(): { id: string; snapshot: unknown } {
  try {
    const files = readdirSync(INPUT_DIR).filter((f) => f.endsWith('.in'));
    const file = files[0];
    if (!files.length) {
      return { id: '', snapshot: {} };
    }
    return { id: file.slice(0, -'.in'.length), snapshot: JSON.parse(readFileSync(join(INPUT_DIR, file), 'utf8')) };
  } catch {
    return { id: '', snapshot: {} };
  }
}

function score(snapshot: unknown): number {
  const visits = Number(snapshot?.visits ?? 0);
  const avg_session_min = Number(snapshot?.avg_session_min ?? 0);
  return visits * avg_session_min;
}

function reason(snapshot: unknown): string {
  if (snapshot?.reason) {
    return String(snapshot.reason);
  }
  if (score(snapshot) > 0) {
    return 'eligible';
  }
  return 'not eligible';
}

function main() {
  const case_ = readCase();
  const { id, snapshot } = case_;
  const answer = { reason: reason(snapshot), score: score(snapshot) };
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, `${id}.out`), JSON.stringify(answer), 'utf8');
}

main();
