// D-13 安全チェックの呼び出しの確認: 作品の台帳（data/works）を読んでよいのは lib/works.ts だけ。
// あわせて、<video> は VideoPlayer の部品の中だけで使う（D-15 の M6）。
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['app', 'components', 'lib'];
const problems: string[] = [];

function walk(dir: string): string[] {
  let out: string[] = [];
  let names: string[] = [];
  try {
    names = readdirSync(dir);
  } catch {
    return out;
  }
  for (const n of names) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(n)) out.push(p);
  }
  return out;
}

for (const file of ROOTS.flatMap(walk)) {
  const src = readFileSync(file, 'utf8');
  if (file !== join('lib', 'works.ts') && /from\s+['"][^'"]*data\/works(\.ts)?['"]/.test(src)) {
    problems.push(`${file}: data/works を直接読んでいる。lib/works.ts の関数を使う`);
  }
  if (!file.endsWith(join('media', 'VideoPlayer.tsx')) && /<video[\s>]/.test(src)) {
    problems.push(`${file}: <video> を直接書いている。VideoPlayer の部品を使う`);
  }
}

if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  process.exit(1);
}
console.log('✓ 台帳と <video> の使い方の決まりを守っている');
