import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bentoLayout } from '../lib/bento.ts';

// 6列のマス目で、使う列の合計を数える
function columns(spans: string[]): number {
  return spans.reduce((sum, s) => sum + Number(/col-span-(\d)/.exec(s)?.[1] ?? 6), 0);
}

test('Bento Grid は先頭の2件を大きくし、残りは3件ずつ並べる（デザイン案）', () => {
  const five = bentoLayout(5);
  assert.deepEqual(
    five.map((c) => c.size),
    ['feature', 'feature', 'compact', 'compact', 'compact'],
  );
  assert.deepEqual(
    five.map((c) => c.span),
    ['md:col-span-3', 'md:col-span-3', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2'],
  );
});

test('Bento Grid は最後の行に隙間を作らない', () => {
  assert.deepEqual(bentoLayout(1), [{ size: 'feature', span: 'md:col-span-6' }]);
  for (let n = 1; n <= 12; n++) {
    assert.equal(columns(bentoLayout(n).map((c) => c.span)) % 6, 0, `${n} 件のとき隙間ができる`);
  }
});
