// 画像・動画の先頭を読む関数のテスト。テストの中で小さな見本のバイト列を作る
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { probeImage, probeVideo } from '../scripts/media-probe.ts';

const box = (type: string, ...body: Buffer[]) => {
  const content = Buffer.concat(body);
  const head = Buffer.alloc(8);
  head.writeUInt32BE(8 + content.length);
  head.write(type, 4, 'latin1');
  return Buffer.concat([head, content]);
};

function png(w: number, h: number, exif = false) {
  const b = Buffer.alloc(33);
  b.writeUInt32BE(0x89504e47, 0);
  b.write('IHDR', 12, 'latin1');
  b.writeUInt32BE(w, 16);
  b.writeUInt32BE(h, 20);
  return exif ? Buffer.concat([b, Buffer.from('eXIf', 'latin1')]) : b;
}

function jpeg(w: number, h: number, exif = false) {
  const parts = [Buffer.from([0xff, 0xd8])];
  if (exif) parts.push(Buffer.from([0xff, 0xe1, 0x00, 0x08]), Buffer.from('Exif\0\0', 'latin1'));
  const sof = Buffer.from([0xff, 0xc0, 0x00, 0x11, 0x08, 0, 0, 0, 0]);
  sof.writeUInt16BE(h, 5);
  sof.writeUInt16BE(w, 7);
  parts.push(sof, Buffer.alloc(12), Buffer.from([0xff, 0xda, 0x00, 0x02]));
  return Buffer.concat(parts);
}

function tkhd(w: number, h: number) {
  const b = Buffer.alloc(84);
  b.writeUInt32BE(w << 16, 76);
  b.writeUInt32BE(h << 16, 80);
  return box('tkhd', b);
}

function trak(handler: string, codec: string, w = 0, h = 0) {
  const hdlr = Buffer.alloc(24);
  hdlr.write(handler, 8, 'latin1');
  const stsd = Buffer.alloc(16);
  stsd.write(codec, 12, 'latin1');
  return box('trak', tkhd(w, h), box('mdia', box('hdlr', hdlr), box('minf', box('stbl', box('stsd', stsd)))));
}

function mp4({ audio = false, faststart = true } = {}) {
  const moov = box('moov', trak('vide', 'avc1', 1080, 1920), ...(audio ? [trak('soun', 'mp4a')] : []));
  const mdat = box('mdat', Buffer.alloc(16));
  return Buffer.concat([box('ftyp', Buffer.from('isom0000', 'latin1')), ...(faststart ? [moov, mdat] : [mdat, moov])]);
}

test('PNG と JPEG の幅・高さと EXIF を読む', () => {
  assert.deepEqual(probeImage(png(1200, 675)), { format: 'png', width: 1200, height: 675, hasExif: false });
  assert.equal(probeImage(png(10, 10, true))?.hasExif, true);
  assert.deepEqual(probeImage(jpeg(800, 600)), { format: 'jpeg', width: 800, height: 600, hasExif: false });
  assert.equal(probeImage(jpeg(800, 600, true))?.hasExif, true);
  assert.equal(probeImage(Buffer.from('not an image')), null);
});

test('MP4 の縦横・音声・faststart を読む', () => {
  const v = probeVideo(mp4());
  assert.equal(v?.width, 1080);
  assert.equal(v?.height, 1920);
  assert.equal(v?.faststart, true);
  assert.equal(v?.hasAudio, false);
  assert.deepEqual(v?.codecs, ['avc1']);
  assert.equal(probeVideo(mp4({ audio: true }))?.hasAudio, true);
  assert.equal(probeVideo(mp4({ faststart: false }))?.faststart, false);
});
