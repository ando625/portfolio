import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initialLayout, PHYSICS, step, type Body } from '../lib/bubble-physics.ts';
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

test('最初の配置は枠の中で重ならない', () => {
  const radii = [150, 40, 30, 55, 25, 35, 45];
  const bodies = initialLayout(radii, 1000, 560);
  for (const b of bodies) {
    assert.ok(b.x >= b.r && b.x <= 1000 - b.r && b.y >= b.r && b.y <= 560 - b.r);
  }
  for (let i = 0; i < bodies.length; i++)
    for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i]!;
      const b = bodies[j]!;
      assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= a.r + b.r, `${i} と ${j} が重なっている`);
    }
});

test('動かし続けても、枠から出ず、速さは決めた範囲に収まる', () => {
  const bodies = initialLayout([150, 40, 30, 55], 800, 500);
  for (let i = 0; i < 2000; i++) step(bodies, 800, 500, 1 / 60, i % 300 < 60 ? { x: 400, y: 250 } : null);
  for (const b of bodies) {
    assert.ok(b.x >= b.r - 0.01 && b.x <= 800 - b.r + 0.01);
    assert.ok(b.y >= b.r - 0.01 && b.y <= 500 - b.r + 0.01);
    // 速さは毎コマ maxSpeed に抑えたあと、ぶつかった分だけ増えることがある（2倍までに収まる）
    assert.ok(Math.hypot(b.vx, b.vy) <= PHYSICS.maxSpeed * 2);
  }
});

test('マウスが近づくと、バブルは離れる方へ動く', () => {
  const b: Body = { x: 200, y: 200, vx: 0, vy: 0, r: 50 };
  step([b], 1000, 1000, 1 / 60, { x: 150, y: 200 });
  assert.ok(b.vx > 0, 'マウスの反対（右）へ動く');
});

test('ぶつかると重なりがほどけ、跳ね返る', () => {
  const a: Body = { x: 100, y: 100, vx: 30, vy: 0, r: 40 };
  const b: Body = { x: 170, y: 100, vx: -30, vy: 0, r: 40 };
  step([a, b], 1000, 1000, 1 / 60);
  assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 79.99);
  assert.ok(a.vx < 0 && b.vx > 0);
});
