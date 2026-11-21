// バブルの動きの計算（ADR-0005）。部品を使わず、円どうしの簡単な計算だけで動かす。
// 画面には触らない（描くのは BubbleField）。同じ入力なら同じ結果になるので、テストできる。

export type Body = { x: number; y: number; vx: number; vy: number; r: number };
export type Pointer = { x: number; y: number } | null;

export const PHYSICS = {
  minSpeed: 8, // これより遅くならない（いつもゆっくり漂う）。1秒あたりの px
  maxSpeed: 90, // 押されて速くなっても、ここまでに抑える
  damping: 0.9, // 1秒あたりに残る速さの割合（だんだん落ち着く）
  pushRadius: 110, // マウスがバブルの縁からこの距離に入ると逃げる
  pushForce: 900, // 逃げる強さ
  bounce: 0.9, // 壁や他のバブルとぶつかったときに残る速さの割合
} as const;

const mass = (b: Body) => b.r * b.r;

/** 1コマ分（dt 秒）だけ進める。bodies の中身を書き換える */
export function step(bodies: Body[], width: number, height: number, dt: number, pointer: Pointer = null): void {
  const t = Math.min(dt, 1 / 20); // タブを戻したときなどに、一気に飛ばないようにする
  const keep = Math.pow(PHYSICS.damping, t);

  for (const b of bodies) {
    // マウスから逃げる
    if (pointer) {
      const dx = b.x - pointer.x;
      const dy = b.y - pointer.y;
      const dist = Math.hypot(dx, dy) || 1;
      const reach = b.r + PHYSICS.pushRadius;
      if (dist < reach) {
        const f = (PHYSICS.pushForce * (1 - dist / reach) * t * 60) / Math.sqrt(b.r);
        b.vx += (dx / dist) * f;
        b.vy += (dy / dist) * f;
      }
    }
    // 速さを、ゆっくり漂う範囲に収める
    b.vx *= keep;
    b.vy *= keep;
    const speed = Math.hypot(b.vx, b.vy);
    if (speed > PHYSICS.maxSpeed) {
      b.vx *= PHYSICS.maxSpeed / speed;
      b.vy *= PHYSICS.maxSpeed / speed;
    } else if (speed === 0) {
      b.vx = PHYSICS.minSpeed * Math.SQRT1_2;
      b.vy = PHYSICS.minSpeed * Math.SQRT1_2;
    } else if (speed < PHYSICS.minSpeed) {
      b.vx *= PHYSICS.minSpeed / speed;
      b.vy *= PHYSICS.minSpeed / speed;
    }
    b.x += b.vx * t;
    b.y += b.vy * t;

    // 壁で跳ね返る
    if (b.x < b.r) {
      b.x = b.r;
      b.vx = Math.abs(b.vx) * PHYSICS.bounce;
    } else if (b.x > width - b.r) {
      b.x = width - b.r;
      b.vx = -Math.abs(b.vx) * PHYSICS.bounce;
    }
    if (b.y < b.r) {
      b.y = b.r;
      b.vy = Math.abs(b.vy) * PHYSICS.bounce;
    } else if (b.y > height - b.r) {
      b.y = height - b.r;
      b.vy = -Math.abs(b.vy) * PHYSICS.bounce;
    }
  }

  // バブルどうしがぶつかったら、重なりをほどいて跳ね返る（大きいバブルほど動きにくい）
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) collide(bodies[i]!, bodies[j]!);
  }
}

function collide(a: Body, b: Body): void {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 0.0001;
  const overlap = a.r + b.r - dist;
  if (overlap <= 0) return;
  const nx = dx / dist;
  const ny = dy / dist;
  const ma = mass(a);
  const mb = mass(b);
  const total = ma + mb;
  // 重なりをほどく
  a.x -= nx * overlap * (mb / total);
  a.y -= ny * overlap * (mb / total);
  b.x += nx * overlap * (ma / total);
  b.y += ny * overlap * (ma / total);
  // 近づいているときだけ跳ね返す
  const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (rel >= 0) return;
  const impulse = (-(1 + PHYSICS.bounce) * rel) / (1 / ma + 1 / mb);
  a.vx -= (impulse / ma) * nx;
  a.vy -= (impulse / ma) * ny;
  b.vx += (impulse / mb) * nx;
  b.vy += (impulse / mb) * ny;
}

/** 最初の置き場所。重ならないように、決まった順で並べる（毎回同じ配置になる） */
export function initialLayout(radii: number[], width: number, height: number): Body[] {
  const bodies: Body[] = [];
  const golden = 2.399963; // 黄金角。点を偏りなく散らすのに使う
  radii.forEach((r, i) => {
    let placed: Body | undefined;
    for (let k = 0; k < 400 && !placed; k++) {
      const n = i * 7 + k;
      const rad = Math.sqrt((n + 0.5) / 60) * 0.5;
      const x = width / 2 + Math.cos(n * golden) * rad * width;
      const y = height / 2 + Math.sin(n * golden) * rad * height;
      const inside = x > r && x < width - r && y > r && y < height - r;
      const free = bodies.every((o) => Math.hypot(o.x - x, o.y - y) > o.r + r + 8);
      if (inside && free) {
        const angle = (i * 1.7) % (Math.PI * 2);
        placed = { x, y, r, vx: Math.cos(angle) * 20, vy: Math.sin(angle) * 20 };
      }
    }
    bodies.push(
      placed ?? {
        x: Math.min(Math.max(r, width / 2), width - r),
        y: Math.min(Math.max(r, height / 2), height - r),
        r,
        vx: 20,
        vy: 12,
      },
    );
  });
  return bodies;
}
