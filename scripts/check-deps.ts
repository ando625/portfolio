// D-6b 依存の健全性チェック（外部の道具は使わない）
//   --local  : 1 許可リスト / 5 インストール時のスクリプト / 7 GitHub Actions の部品        （make check）
//   --remote : 2 製造中止 / 3 放置 / 4 できたばかり（npm のサーバーに問い合わせる）       （make ci）
//   6 の署名の確認は Makefile から npm audit signatures を直接動かす
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const STALE_YEARS = 2; // 3: 直接使う部品で、これより長く新しい版が出ていなければ赤
const MIN_AGE_DAYS = 7; // 4: 公開からこれより短い版は赤（cooldown）

type Row = { name: string; installScript: boolean };

function readInventory(): Map<string, Row> {
  const text = readFileSync('docs/dependency-inventory.md', 'utf8');
  const rows = new Map<string, Row>();
  for (const line of text.split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    const name = cells[1]?.replace(/`/g, '');
    if (!name || name === '部品' || name.startsWith('---')) continue;
    rows.set(name, { name, installScript: (cells[6] ?? '').startsWith('許可') });
  }
  return rows;
}

// 4 の例外: docs/update-policy.md の「例外の記録」の2列目に `部品@版` で書いた版（`@next/*@16.5.2` のように `/*` も使える）
function readCooldownExceptions(): { name: string; version: string }[] {
  const text = readFileSync('docs/update-policy.md', 'utf8');
  const section = text.split('## 例外の記録')[1]?.split(/\n## /)[0] ?? '';
  const list: { name: string; version: string }[] = [];
  for (const line of section.split('\n')) {
    const cell = line.split('|')[2] ?? '';
    for (const [, spec] of cell.matchAll(/`([^`]+@[^`@]+)`/g)) {
      const at = spec!.lastIndexOf('@');
      list.push({ name: spec!.slice(0, at), version: spec!.slice(at + 1) });
    }
  }
  return list;
}

function isCooldownException(name: string, version: string, list: { name: string; version: string }[]) {
  return list.some(
    (x) => x.version === version && (x.name.endsWith('/*') ? name.startsWith(x.name.slice(0, -1)) : x.name === name),
  );
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const direct: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies };
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const problems: string[] = [];
const warnings: string[] = [];

async function local() {
  const inv = readInventory();
  // 1 許可リスト
  for (const name of Object.keys(direct)) {
    if (!inv.has(name))
      problems.push(`${name}: docs/dependency-inventory.md（許可リスト）に無い。理由を書いてから足す`);
  }
  for (const name of inv.keys()) {
    if (!(name in direct)) problems.push(`${name}: 許可リストにあるが package.json に無い。台帳から消す`);
  }
  // 5 インストール時のスクリプト
  const npmrc = existsSync('.npmrc') ? readFileSync('.npmrc', 'utf8') : '';
  if (!/^ignore-scripts=true$/m.test(npmrc)) problems.push('.npmrc に ignore-scripts=true が無い');
  const out = execFileSync(
    'npm',
    ['query', ':attr(scripts, [preinstall]), :attr(scripts, [install]), :attr(scripts, [postinstall])'],
    {
      encoding: 'utf8',
    },
  );
  for (const p of JSON.parse(out) as { name: string; version: string }[]) {
    if (!inv.get(p.name)?.installScript)
      problems.push(
        `${p.name}@${p.version}: インストール時のスクリプトを持っている（許可リストで「許可」にしていない）`,
      );
  }
  // 7 GitHub Actions の部品は公式（actions/・github/）だけで、SHA で固定
  const dir = '.github/workflows';
  if (existsSync(dir)) {
    for (const f of readdirSync(dir).filter((f) => /\.ya?ml$/.test(f))) {
      for (const [, ref] of readFileSync(`${dir}/${f}`, 'utf8').matchAll(/^\s*-?\s*uses:\s*['"]?([^\s'"#]+)/gm)) {
        const [path, ver] = ref!.split('@');
        if (!/^(actions|github)\//.test(path!)) problems.push(`${f}: ${ref} は GitHub 公式の部品ではない`);
        if (!/^[0-9a-f]{40}$/.test(ver ?? '')) problems.push(`${f}: ${ref} を SHA（40文字）で固定していない`);
      }
    }
  }
}

async function remote() {
  const now = Date.now();
  const exceptions = readCooldownExceptions();
  const entries = Object.entries(lock.packages as Record<string, { version?: string; link?: boolean }>)
    .filter(([path, p]) => path.startsWith('node_modules/') && p.version && !p.link)
    .map(([path, p]) => ({ name: path.slice(path.lastIndexOf('node_modules/') + 13), version: p.version! }));
  const unique = [...new Map(entries.map((e) => [`${e.name}@${e.version}`, e])).values()];
  const queue = [...unique];
  async function worker() {
    for (let e = queue.shift(); e; e = queue.shift()) {
      const res = await fetch(`https://registry.npmjs.org/${e.name.replace('/', '%2F')}`, {
        headers: { accept: 'application/json' },
      });
      if (!res.ok) {
        problems.push(`${e.name}: npm のサーバーから情報を取れない（${res.status}）`);
        continue;
      }
      const meta = await res.json();
      const isDirect = e.name in direct;
      // 2 製造中止
      const dep = meta.versions?.[e.version]?.deprecated;
      if (dep)
        (isDirect ? problems : warnings).push(`${e.name}@${e.version}: deprecated（${String(dep).slice(0, 80)}）`);
      // 3 放置（最後に新しい版が出た日）
      const latest = meta.time?.[meta['dist-tags']?.latest];
      if (latest && now - Date.parse(latest) > STALE_YEARS * 365 * 864e5) {
        (isDirect ? problems : warnings).push(
          `${e.name}: ${STALE_YEARS}年以上、新しい版が出ていない（最新 ${latest.slice(0, 10)}）`,
        );
      }
      // 4 できたばかりの版
      const published = meta.time?.[e.version];
      if (
        published &&
        now - Date.parse(published) < MIN_AGE_DAYS * 864e5 &&
        !isCooldownException(e.name, e.version, exceptions)
      ) {
        problems.push(`${e.name}@${e.version}: 公開から${MIN_AGE_DAYS}日たっていない（${published.slice(0, 10)}）`);
      }
    }
  }
  await Promise.all(Array.from({ length: 16 }, worker));
  console.log(`  調べた部品: ${unique.length} 個`);
}

const mode = process.argv[2];
if (mode === '--local') await local();
else if (mode === '--remote') await remote();
else throw new Error('使い方: check-deps.ts --local | --remote');

// 警告（間接的に入る部品の放置など）は件数と先頭の5件だけ出す。全部見るときは VERBOSE=1
const shown = process.env.VERBOSE ? warnings : warnings.slice(0, 5);
for (const w of shown) console.warn(`△ ${w}`);
if (warnings.length > shown.length)
  console.warn(`△ ほか ${warnings.length - shown.length} 件（全部見るときは VERBOSE=1）`);
if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  process.exit(1);
}
console.log(`✓ 依存の健全性チェック（${mode}）`);
