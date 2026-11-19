// D-11 静的 export の構造: ビルドしてできた out/ を確かめる（make ci で next build のあとに動かす）
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { works } from '../data/works.ts';
import { activeCategories, publishedWorks } from '../lib/works.ts';
import { WORK_CATEGORIES } from '../types/work.ts';

const OUT = 'out';
const MAX_FILE = 25 * 1024 * 1024; // Cloudflare Pages の上限
const MAX_FILES = 20000;
const problems: string[] = [];
const bad = (m: string) => problems.push(m);

if (!existsSync(OUT)) {
  console.error('✗ out/ が無い。先に next build を動かす');
  process.exit(1);
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(OUT);
const page = (path: string) => join(OUT, path, 'index.html');

// 上限
if (files.length > MAX_FILES) bad(`ファイルが ${files.length} 個ある（上限 ${MAX_FILES}）`);
for (const f of files) if (statSync(f).size > MAX_FILE) bad(`${f}: 25MiB を超えている`);

// 公開してはいけないファイル
for (const f of files) {
  if (/\.map$/.test(f)) bad(`${f}: ソースマップが入っている`);
  if (/(^|\/)\.env/.test(f)) bad(`${f}: .env のファイルが入っている`);
}

// 404 ページ
if (!existsSync(join(OUT, '404.html'))) bad('404.html が無い');

// 作品のページ: 公開する作品はある・下書きは無い
const published = publishedWorks(works);
for (const w of published) if (!existsSync(page(`works/${w.slug}`))) bad(`作品「${w.slug}」の詳細ページが無い`);
for (const w of works.filter((w) => w.status !== 'published')) {
  if (existsSync(join(OUT, 'works', w.slug))) bad(`下書きの作品「${w.slug}」のページができている`);
}

// カテゴリ別のページ: 作品のあるカテゴリだけ
const active = new Set(activeCategories(works));
for (const c of WORK_CATEGORIES) {
  const exists = existsSync(join(OUT, 'works', 'category', c));
  if (active.has(c) && !exists) bad(`カテゴリ「${c}」のページが無い`);
  if (!active.has(c) && exists) bad(`作品の無いカテゴリ「${c}」のページができている`);
}

// HTML の中身: サイト内のリンク切れ・YouTube の埋め込み
const html = files.filter((f) => f.endsWith('.html'));
for (const f of html) {
  const src = readFileSync(f, 'utf8');
  for (const [, href] of src.matchAll(/href="(\/[^"#?]*)/g)) {
    if (href!.startsWith('/_next/')) continue;
    const target = join(OUT, decodeURI(href!));
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) bad(`${f}: リンク切れ ${href}`);
  }
  if (/youtube\.com\/embed\//.test(src)) bad(`${f}: YouTube は youtube-nocookie.com で埋め込む`);
}

if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  process.exit(1);
}
console.log(
  `✓ 静的 export の構造（ページ ${html.length} 枚・ファイル ${files.length} 個・公開する作品 ${published.length} 件）`,
);
