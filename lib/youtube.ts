// YouTube の埋め込み URL を作る（youtube-nocookie を使う。ADR-0003）

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

export function isYouTubeId(id: string): boolean {
  return YOUTUBE_ID.test(id);
}

/** 埋め込み用の URL。autoplay のときは必ず消音・ループ用の playlist を付ける */
export function youTubeEmbedUrl(id: string, opts: { autoplay?: boolean } = {}): string {
  if (!isYouTubeId(id)) throw new Error(`YouTube の ID の形が正しくない: ${id}`);
  const params = new URLSearchParams({ rel: '0', playsinline: '1' });
  if (opts.autoplay) {
    params.set('autoplay', '1');
    params.set('mute', '1');
    params.set('loop', '1');
    params.set('playlist', id);
  }
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
