// D-15 動画・画像の検査（M1〜M12）。public/ のファイルと作品の台帳を突き合わせる
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { works } from '../data/works.ts';
import { validateWorks } from '../lib/works.ts';
import { isYouTubeId } from '../lib/youtube.ts';
import { probeImage, probeVideo } from './media-probe.ts';

const MiB = 1024 * 1024;
const LIMIT_ANY = 25 * MiB; // M1 Cloudflare Pages の上限
const LIMIT_LOOP_VIDEO = 5 * 1000 * 1000; // M1 目安: 自動再生の動画
const LIMIT_IMAGE = 500 * 1000; // M1 目安: 画像
const MEDIA_DIRS = ['public/works', 'public/videos'];

const problems: string[] = [];
const bad = (m: string) => problems.push(m);

function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// M11 などの台帳の決まり
problems.push(...validateWorks(works));

// 台帳に書かれたファイル（/works/... → public/works/...）
const referenced = new Map<
  string,
  { autoplay: boolean; kind: 'image' | 'video'; width?: number; height?: number; aspect?: string }
>();
for (const w of works) {
  for (const a of w.attachments) {
    const m = a.media;
    if (m.kind === 'image')
      referenced.set(`public${m.src}`, { kind: 'image', autoplay: false, width: m.width, height: m.height });
    if (m.kind === 'video') {
      referenced.set(`public${m.src}`, { kind: 'video', autoplay: !!m.autoplay, aspect: m.aspect });
      if (!m.poster) bad(`作品「${w.slug}」: 動画にポスター画像が無い（M4）`);
      else referenced.set(`public${m.poster}`, { kind: 'image', autoplay: false });
    }
    if (m.kind === 'youtube') {
      if (!isYouTubeId(m.id)) bad(`作品「${w.slug}」: YouTube の ID の形が正しくない: ${m.id}（M10）`);
      if (m.poster) referenced.set(`public${m.poster}`, { kind: 'image', autoplay: false });
    }
  }
}

// M3 台帳に書いたファイルが実在するか
for (const p of referenced.keys()) if (!existsSync(p)) bad(`${p}: 台帳に書いてあるがファイルが無い（M3）`);

// M1 すべてのファイルが 25MiB 以下
for (const f of walk('public')) if (statSync(f).size > LIMIT_ANY) bad(`${f}: 25MiB を超えている（M1）`);

const slugs = new Set(works.map((w) => w.slug));
for (const f of MEDIA_DIRS.flatMap(walk)) {
  const name = f.split('/').pop()!;
  const size = statSync(f).size;
  const ref = referenced.get(f);
  // M3 置いたのに使っていないファイル
  if (!ref) bad(`${f}: 台帳から使われていない（M3）`);
  // M12 ファイル名と置き場所
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+$/.test(name))
    bad(`${f}: ファイル名は英小文字・数字・ハイフンだけにする（M12）`);
  if (f.startsWith('public/works/')) {
    const slug = relative('public/works', f).split('/')[0];
    if (!slug || !slugs.has(slug) || relative('public/works', f).split('/').length !== 2) {
      bad(`${f}: public/works/〔台帳の slug〕/ の直下に置く（M12）`);
    }
  }
  const buf = readFileSync(f);
  if (/\.(webp|jpe?g|png)$/.test(name)) {
    const info = probeImage(buf);
    if (!info) {
      bad(`${f}: 画像として読めない（M2）`);
      continue;
    }
    if (size > LIMIT_IMAGE) bad(`${f}: 画像は 500KB 以下にする（今 ${Math.round(size / 1000)}KB）（M1）`);
    if (info.hasExif) bad(`${f}: EXIF（撮影場所などの隠れた情報）が残っている。消してから置く（M9）`);
    if (ref?.width && (ref.width !== info.width || ref.height !== info.height)) {
      bad(`${f}: 台帳の幅・高さ ${ref.width}x${ref.height} と実際の ${info.width}x${info.height} が違う（M5）`);
    }
  } else if (/\.mp4$/.test(name)) {
    const info = probeVideo(buf);
    if (!info) {
      bad(`${f}: MP4 として読めない（M2）`);
      continue;
    }
    if (!info.codecs.includes('avc1')) bad(`${f}: 映像は H.264（avc1）にする（今: ${info.codecs.join(',')}）（M2）`);
    if (!info.faststart) bad(`${f}: faststart になっていない（ffmpeg の -movflags +faststart）（M8）`);
    if (info.hasLocation) bad(`${f}: 撮影場所の情報が残っている（M9）`);
    if (ref?.autoplay) {
      if (size > LIMIT_LOOP_VIDEO) bad(`${f}: 自動再生の動画は 5MB 以下にする（M1）`);
      if (info.hasAudio) bad(`${f}: 自動再生の動画に音声が入っている。消してから置く（M7）`);
    }
    if (ref?.aspect && info.width && info.height) {
      const [w, h] = ref.aspect.split(':').map(Number) as [number, number];
      if (Math.abs(info.width / info.height - w / h) > 0.02)
        bad(`${f}: 台帳は ${ref.aspect} だが、実際は ${info.width}x${info.height}（M5）`);
    }
  } else {
    bad(`${f}: 使える形式は WebP・JPEG・PNG・MP4 だけ（M2）`);
  }
}

if (problems.length) {
  for (const p of problems) console.error(`✗ ${p}`);
  process.exit(1);
}
console.log(`✓ 動画・画像の検査（作品 ${works.length} 件・ファイル ${MEDIA_DIRS.flatMap(walk).length} 個）`);
