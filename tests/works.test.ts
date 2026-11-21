// 台帳の決まりのテスト。ここの作品はテスト用の見本で、公開データではない。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { works } from '../data/works.ts';
import { activeCategories, publishedWorks, toolsInUse, validateWorks } from '../lib/works.ts';
import type { Work } from '../types/work.ts';

function sample(over: Partial<Work>): Work {
  return {
    slug: 'sample',
    title: '見本',
    category: 'app',
    status: 'published',
    summary: '見本の作品',
    purpose: '見本',
    role: '見本',
    highlights: [],
    attachments: [
      {
        role: 'thumbnail',
        media: { kind: 'image', src: '/works/sample/thumb.webp', alt: '見本の画面の写真', width: 1200, height: 675 },
      },
    ],
    ...over,
  };
}

test('本物の台帳が決まりを守っている', () => {
  assert.deepEqual(validateWorks(works), []);
});

test('下書きは公開の一覧に入らない', () => {
  const list = [sample({ slug: 'a' }), sample({ slug: 'b', status: 'draft' })];
  assert.deepEqual(
    publishedWorks(list).map((w) => w.slug),
    ['a'],
  );
});

test('公開の一覧は新しい順', () => {
  const list = [sample({ slug: 'old', createdOn: '2025-01' }), sample({ slug: 'new', createdOn: '2026-10' })];
  assert.deepEqual(
    publishedWorks(list).map((w) => w.slug),
    ['new', 'old'],
  );
});

test('作品の無いカテゴリは出さない（下書きしか無いカテゴリも出さない）', () => {
  const list = [sample({ slug: 'a', category: 'app' }), sample({ slug: 'b', category: 'ai-video', status: 'draft' })];
  assert.deepEqual(activeCategories(list), ['app']);
  assert.deepEqual(activeCategories([]), []);
});

test('slug の重なり・サムネイルなし・短い alt を見つける', () => {
  const problems = validateWorks([
    sample({ slug: 'dup' }),
    sample({ slug: 'dup' }),
    sample({ slug: 'no-thumb', attachments: [] }),
    sample({
      slug: 'short-alt',
      attachments: [{ role: 'thumbnail', media: { kind: 'image', src: '/x.webp', alt: '画面', width: 1, height: 1 } }],
    }),
    sample({ slug: 'Bad Slug' }),
  ]);
  assert.equal(problems.length, 4);
});

test('AI 動画は規約を確かめた日が無いと止める', () => {
  const base = { slug: 'ai', category: 'ai-video' as const };
  assert.equal(validateWorks([sample({ ...base, video: { aiTools: [{ name: 'X', usage: '生成' }] } })]).length, 1);
  assert.equal(
    validateWorks([
      sample({ ...base, video: { aiTools: [{ name: 'X', usage: '生成', licenseCheckedOn: '2026-11-19' }] } }),
    ]).length,
    0,
  );
});

test('バナーは使った AI ツール（使っていなければ空の配列）と規約を確かめた日が無いと止める', () => {
  const base = { slug: 'bn', category: 'banner' as const };
  assert.equal(validateWorks([sample(base)]).length, 1);
  assert.equal(validateWorks([sample({ ...base, design: { aiTools: [{ name: 'X', usage: '生成' }] } })]).length, 1);
  assert.equal(
    validateWorks([
      sample({ ...base, design: { aiTools: [{ name: 'X', usage: '生成', licenseCheckedOn: '2026-11-20' }] } }),
    ]).length,
    0,
  );
  assert.equal(validateWorks([sample({ ...base, design: { aiTools: [] } })]).length, 0);
});

test('使った技術は、公開中の作品だけから、使った作品の数が多い順に数える', () => {
  const w = (slug: string, status: Work['status'], tools: string[]) => sample({ slug, status, tools });
  const result = toolsInUse([
    w('a', 'published', ['Next.js', 'Laravel']),
    w('b', 'published', ['Next.js', 'Next.js']),
    w('c', 'draft', ['Vue']),
  ]);
  assert.deepEqual(result, [
    { name: 'Next.js', count: 2 },
    { name: 'Laravel', count: 1 },
  ]);
});
