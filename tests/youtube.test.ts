import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isYouTubeId, youTubeEmbedUrl } from '../lib/youtube.ts';

test('ID の形を確かめる（11文字）', () => {
  assert.equal(isYouTubeId('dQw4w9WgXcQ'), true);
  assert.equal(isYouTubeId('short'), false);
  assert.equal(isYouTubeId('https://youtu.be/x'), false);
});

test('ふだんは押したら再生の URL（youtube-nocookie）', () => {
  const url = new URL(youTubeEmbedUrl('dQw4w9WgXcQ'));
  assert.equal(url.host, 'www.youtube-nocookie.com');
  assert.equal(url.searchParams.get('autoplay'), null);
  assert.equal(url.searchParams.get('playsinline'), '1');
});

test('自動再生のときは必ず消音でループする', () => {
  const url = new URL(youTubeEmbedUrl('dQw4w9WgXcQ', { autoplay: true }));
  assert.equal(url.searchParams.get('autoplay'), '1');
  assert.equal(url.searchParams.get('mute'), '1');
  assert.equal(url.searchParams.get('playlist'), 'dQw4w9WgXcQ');
});

test('形の正しくない ID は止める', () => {
  assert.throws(() => youTubeEmbedUrl('bad'));
});
