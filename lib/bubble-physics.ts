// バブルの動きの計算（ADR-0005）。部品を使わず、円どうしの簡単な計算だけで動かす。
// 画面には触らない（描くのは BubbleField）。同じ入力なら同じ結果になるので、テストできる。

/**
 * hx・hy は元の位置。元の位置のまわりをゆっくり回る点へ引き寄せるので、漂いながらも構図が崩れない。
 * phase はその回り方のずれ（バブルごとに変えると、そろって動かない）。
 */
export type Body = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hx?: number;
  hy?: number;
  phase?: number;
};
export type Pointer = { x: number; y: number } | null;
export type Bounds = { left: number; top: number; right: number; bottom: number };

export const PHYSICS = {
  minSpeed: 14, // 元の位置が無いバブルは、これより遅くならない（いつもゆっくり漂う）。1秒あたりの px
  maxSpeed: 120, // 押されて速くなっても、ここまでに抑える
  damping: 0.5, // 1秒あたりに残る速さの割合（だんだん落ち着く）
  homePull: 0.8, // 元の位置へ引き寄せる強さ
  drift: 24, // 元の位置のまわりを漂う大きさ（px）
  driftSpeed: 0.45, // 漂う速さ（1秒あたりの角度）
  pushRadius: 110, // マウスがバブルの縁からこの距離に入ると逃げる
  pushForce: 900, // 逃げる強さ
  bounce: 0.9, // 壁や他のバブルとぶつかったときに残る速さの割合
} as const;

const mass = (b: Body) => b.r * b.r;

/** 1コマ分（dt 秒）だけ進める。bodies の中身を書き換える */
export function step(bodies: Body[], bounds: Bounds, dt: number, pointer: Pointer = null): void {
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
    // 元の位置のまわりをゆっくり回る点へ、ゆるく引き寄せる
    const homed = b.hx !== undefined && b.hy !== undefined;
    if (homed) {
      b.phase = (b.phase ?? 0) + t * PHYSICS.driftSpeed;
      const tx = b.hx! + Math.cos(b.phase) * PHYSICS.drift;
      const ty = b.hy! + Math.sin(b.phase * 1.3) * PHYSICS.drift * 0.7;
      b.vx += (tx - b.x) * PHYSICS.homePull * t;
      b.vy += (ty - b.y) * PHYSICS.homePull * t;
    }
    // 速さを、ゆっくり漂う範囲に収める
    b.vx *= keep;
    b.vy *= keep;
    const speed = Math.hypot(b.vx, b.vy);
    if (speed > PHYSICS.maxSpeed) {
      b.vx *= PHYSICS.maxSpeed / speed;
      b.vy *= PHYSICS.maxSpeed / speed;
    } else if (homed) {
      // 元の位置があるバブルは、引き寄せる点が動くので、速さの下限は付けない
    } else if (speed === 0) {
      b.vx = PHYSICS.minSpeed * Math.SQRT1_2;
      b.vy = PHYSICS.minSpeed * Math.SQRT1_2;
    } else if (speed < PHYSICS.minSpeed) {
      b.vx *= PHYSICS.minSpeed / speed;
      b.vy *= PHYSICS.minSpeed / speed;
    }
    b.x += b.vx * t;
    b.y += b.vy * t;

    // 枠で跳ね返る
    if (b.x < bounds.left + b.r) {
      b.x = bounds.left + b.r;
      b.vx = Math.abs(b.vx) * PHYSICS.bounce;
    } else if (b.x > bounds.right - b.r) {
      b.x = bounds.right - b.r;
      b.vx = -Math.abs(b.vx) * PHYSICS.bounce;
    }
    if (b.y < bounds.top + b.r) {
      b.y = bounds.top + b.r;
      b.vy = Math.abs(b.vy) * PHYSICS.bounce;
    } else if (b.y > bounds.bottom - b.r) {
      b.y = bounds.bottom - b.r;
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
