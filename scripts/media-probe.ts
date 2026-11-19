// 画像・動画のファイルの先頭を読んで、大きさ・形式・隠れた情報を調べる（外部の道具は使わない）

export type ImageInfo = { format: 'png' | 'jpeg' | 'webp'; width: number; height: number; hasExif: boolean };
export type VideoInfo = {
  format: 'mp4';
  width: number;
  height: number;
  faststart: boolean; // moov が mdat より前にある
  hasAudio: boolean;
  codecs: string[]; // 例: avc1・mp4a
  hasLocation: boolean; // 撮影場所（©xyz）の情報がある
};

const ascii = (b: Buffer, s: number, e: number) => b.toString('latin1', s, e);

export function probeImage(b: Buffer): ImageInfo | null {
  // PNG: 幅・高さは IHDR。EXIF は eXIf チャンク
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
    return {
      format: 'png',
      width: b.readUInt32BE(16),
      height: b.readUInt32BE(20),
      hasExif: b.includes('eXIf', 0, 'latin1'),
    };
  }
  // JPEG: SOF で幅・高さ。APP1 の Exif
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    let width = 0;
    let height = 0;
    let hasExif = false;
    while (i + 4 < b.length && b[i] === 0xff) {
      const marker = b[i + 1]!;
      const len = b.readUInt16BE(i + 2);
      if (marker === 0xe1 && ascii(b, i + 4, i + 8) === 'Exif') hasExif = true;
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        height = b.readUInt16BE(i + 5);
        width = b.readUInt16BE(i + 7);
      }
      if (marker === 0xda) break;
      i += 2 + len;
    }
    return { format: 'jpeg', width, height, hasExif };
  }
  // WebP: VP8 / VP8L / VP8X。EXIF チャンク
  if (b.length > 30 && ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') {
    const chunk = ascii(b, 12, 16);
    let width = 0;
    let height = 0;
    if (chunk === 'VP8 ') {
      width = b.readUInt16LE(26) & 0x3fff;
      height = b.readUInt16LE(28) & 0x3fff;
    } else if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      width = (bits & 0x3fff) + 1;
      height = ((bits >> 14) & 0x3fff) + 1;
    } else if (chunk === 'VP8X') {
      width = b.readUIntLE(24, 3) + 1;
      height = b.readUIntLE(27, 3) + 1;
    }
    return { format: 'webp', width, height, hasExif: b.includes('EXIF', 12, 'latin1') };
  }
  return null;
}

type Box = { type: string; start: number; end: number; body: number };

function boxes(b: Buffer, start: number, end: number): Box[] {
  const out: Box[] = [];
  let i = start;
  while (i + 8 <= end) {
    let size = b.readUInt32BE(i);
    const type = ascii(b, i + 4, i + 8);
    let body = i + 8;
    if (size === 1) {
      size = Number(b.readBigUInt64BE(i + 8));
      body = i + 16;
    } else if (size === 0) size = end - i;
    if (size < 8 || i + size > end) break;
    out.push({ type, start: i, end: i + size, body });
    i += size;
  }
  return out;
}

export function probeVideo(b: Buffer): VideoInfo | null {
  const top = boxes(b, 0, b.length);
  if (top[0]?.type !== 'ftyp') return null;
  const moov = top.find((x) => x.type === 'moov');
  const mdat = top.find((x) => x.type === 'mdat');
  const info: VideoInfo = {
    format: 'mp4',
    width: 0,
    height: 0,
    faststart: !!moov && (!mdat || moov.start < mdat.start),
    hasAudio: false,
    codecs: [],
    hasLocation: false,
  };
  if (!moov) return info;
  info.hasLocation = b.subarray(moov.start, moov.end).includes(Buffer.from([0xa9, 0x78, 0x79, 0x7a])); // ©xyz
  for (const trak of boxes(b, moov.body, moov.end).filter((x) => x.type === 'trak')) {
    const kids = boxes(b, trak.body, trak.end);
    const tkhd = kids.find((x) => x.type === 'tkhd');
    const mdia = kids.find((x) => x.type === 'mdia');
    if (!mdia) continue;
    const mkids = boxes(b, mdia.body, mdia.end);
    const hdlr = mkids.find((x) => x.type === 'hdlr');
    const handler = hdlr ? ascii(b, hdlr.body + 8, hdlr.body + 12) : '';
    const minf = mkids.find((x) => x.type === 'minf');
    const stbl = minf && boxes(b, minf.body, minf.end).find((x) => x.type === 'stbl');
    const stsd = stbl && boxes(b, stbl.body, stbl.end).find((x) => x.type === 'stsd');
    if (stsd) info.codecs.push(ascii(b, stsd.body + 12, stsd.body + 16));
    if (handler === 'soun') info.hasAudio = true;
    if (handler === 'vide' && tkhd) {
      // tkhd の最後の8バイトが幅・高さ（16.16 の固定小数点）
      info.width = b.readUInt32BE(tkhd.end - 8) >>> 16;
      info.height = b.readUInt32BE(tkhd.end - 4) >>> 16;
    }
  }
  return info;
}
