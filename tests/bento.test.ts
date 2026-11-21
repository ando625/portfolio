import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bentoSpans } from '../lib/bento.ts';

// 3列のマス目に、隙間なく敷き詰められるかを数える（大きなカードは4マス）
function cells(spans: string[]): number {
  return spans.reduce((sum, s) => {
    if (s.includes('row-span-2')) return sum + 4;
    if (s.includes('col-span-3')) return sum + 3;
    if (s.includes('col-span-2')) return sum + 2;
    return sum + 1;
  }, 0);
}

test('Bento Grid は先頭を大きくし、最後の行に隙間を作らない', () => {
  assert.deepEqual(bentoSpans(1), ['']);
  for (let n = 2; n <= 12; n++) {
    assert.equal(cells(bentoSpans(n)) % 3, 0, `${n} 件のとき隙間ができる`);
  }
  assert.match(bentoSpans(5)[0]!, /row-span-2/);
});
