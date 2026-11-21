import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PHYSICS, step, type Body, type Bounds } from '../lib/bubble-physics.ts';
import { buildBubbles } from '../lib/bubbles.ts';
import type { Work, WorkCategory } from '../types/work.ts';

const work = (slug: string, category: WorkCategory): Work => ({
  slug,
  title: slug,
  category,
  status: 'published',
  summary: '',
  purpose: '',
  role: '',
  highlights: [],
  attachments: [
    {
      role: 'thumbnail',
      media: { kind: 'image', src: `/works/${slug}/t.webp`, alt: 'サムネイル画像', width: 1200, height: 675 },
    },
  ],
});

test('作品の無いバブルは出さない', () => {
  const bubbles = buildBubbles([work('a', 'app'), work('b', 'app')]);
  assert.deepEqual(
    bubbles.map((b) => b.label),
    ['WEB / APP'],
  );
  assert.equal(bubbles[0]!.count, 2);
  assert.equal(buildBubbles([]).length, 0);
});

test('移るページは、カテゴリが1つならカテゴリ別の一覧、2つ以上なら /works/', () => {
  assert.equal(buildBubbles([work('a', 'app')])[0]!.href, '/works/category/app/');
  assert.equal(buildBubbles([work('a', 'app'), work('b', 'tool')])[0]!.href, '/works/');
  const banner = buildBubbles([work('c', 'banner')]);
  assert.equal(banner[0]!.label, 'DESIGN');
  assert.equal(banner[0]!.href, '/works/category/banner/');
});

test('中の画像は、いちばん新しい作品（先頭）のサムネイル', () => {
  assert.equal(buildBubbles([work('new', 'app'), work('old', 'app')])[0]!.image?.src, '/works/new/t.webp');
});

const box = (w: number, h: number): Bounds => ({ left: 0, top: 0, right: w, bottom: h });

test('動かし続けても、枠から出ず、速さは決めた範囲に収まる', () => {
  const bodies: Body[] = [
    { x: 300, y: 250, vx: 20, vy: 10, r: 150, hx: 300, hy: 250 },
    { x: 600, y: 120, vx: -20, vy: 5, r: 60, hx: 600, hy: 120 },
    { x: 650, y: 380, vx: 5, vy: -20, r: 70, hx: 650, hy: 380 },
  ];
  for (let i = 0; i < 2000; i++) step(bodies, box(800, 500), 1 / 60, i % 300 < 60 ? { x: 400, y: 250 } : null);
  for (const b of bodies) {
    assert.ok(b.x >= b.r - 0.01 && b.x <= 800 - b.r + 0.01);
    assert.ok(b.y >= b.r - 0.01 && b.y <= 500 - b.r + 0.01);
    // 速さは毎コマ maxSpeed に抑えたあと、ぶつかった分だけ増えることがある（2倍までに収まる）
    assert.ok(Math.hypot(b.vx, b.vy) <= PHYSICS.maxSpeed * 2);
  }
});

test('押されても、元の位置の近くへ戻る（構図が崩れない）', () => {
  const b: Body = { x: 200, y: 200, vx: 0, vy: 0, r: 50, hx: 200, hy: 200 };
  for (let i = 0; i < 30; i++) step([b], box(1000, 1000), 1 / 60, { x: 160, y: 200 });
  assert.ok(b.x > 215, '押されて右へ動く');
  for (let i = 0; i < 1200; i++) step([b], box(1000, 1000), 1 / 60);
  assert.ok(Math.hypot(b.x - 200, b.y - 200) < 60, '20秒たつと元の位置の近くにいる');
});

test('元の位置のあるバブルも、止まらずに漂い続ける', () => {
  const b: Body = { x: 200, y: 200, vx: 0, vy: 0, r: 50, hx: 200, hy: 200 };
  const seen: number[] = [];
  for (let i = 0; i < 1800; i++) {
    step([b], box(1000, 1000), 1 / 60);
    if (i % 300 === 0) seen.push(Math.round(b.x));
  }
  assert.ok(new Set(seen).size > 2, `動いていない: ${seen.join(',')}`);
});

test('枠の左端を決められる（左の文字の上に入らない）', () => {
  const b: Body = { x: 300, y: 200, vx: -120, vy: 0, r: 50 };
  for (let i = 0; i < 120; i++) step([b], { left: 250, top: 0, right: 1000, bottom: 1000 }, 1 / 60);
  assert.ok(b.x >= 300 - 0.01);
});

test('マウスが近づくと、バブルは離れる方へ動く', () => {
  const b: Body = { x: 200, y: 200, vx: 0, vy: 0, r: 50 };
  step([b], box(1000, 1000), 1 / 60, { x: 150, y: 200 });
  assert.ok(b.vx > 0, 'マウスの反対（右）へ動く');
});

test('ぶつかると重なりがほどけ、跳ね返る', () => {
  const a: Body = { x: 100, y: 100, vx: 30, vy: 0, r: 40 };
  const b: Body = { x: 170, y: 100, vx: -30, vy: 0, r: 40 };
  step([a, b], box(1000, 1000), 1 / 60);
  assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 79.99);
  assert.ok(a.vx < 0 && b.vx > 0);
});
