type Point = { x: number; y: number; z: number };
const step = .0125;
const historySize = 4480;
const tailSize = 72;

// Fixed simulation steps keep the path independent of the screen refresh rate.
function advance({ x, y, z }: Point): Point {
  function slope(dx = 0, dy = 0, dz = 0) {
    const a = x + dx, b = y + dy, c = z + dz;
    return { x: 10 * (b - a), y: a * (28 - c) - b, z: a * b - 8 * c / 3 };
  }
  const a = slope();
  const b = slope(a.x * step / 2, a.y * step / 2, a.z * step / 2);
  const c = slope(b.x * step / 2, b.y * step / 2, b.z * step / 2);
  const d = slope(c.x * step, c.y * step, c.z * step);
  return {
    x: x + step / 6 * (a.x + 2 * b.x + 2 * c.x + d.x),
    y: y + step / 6 * (a.y + 2 * b.y + 2 * c.y + d.y),
    z: z + step / 6 * (a.z + 2 * b.z + 2 * c.z + d.z),
  };
}

function orbit(seed: Point, length: number) {
  const points = [seed];
  for (let i = 1; i < length; i++) points.push(advance(points[i - 1]));
  return points;
}

export function createLorenz(ctx: CanvasRenderingContext2D) {
  // Skip the initial approach to the attractor so both wings appear on first paint.
  const path = orbit({ x: 10, y: 1, z: 1 }, historySize + 800).slice(800);
  const traces: { path: Point[]; age: number }[] = [];
  let oldest = 0, fraction = 0;
  let scale = 1, cosY = 1, sinY = 0, cosP = 1, sinP = 0;
  let u = 0, v = 0;

  // Project directly into canvas space without allocating a point per sample.
  function project({ x, y, z }: Point) {
    u = scale * (x * cosY + y * sinY);
    v = scale * ((24 - z) * cosP + (y * cosY - x * sinY) * sinP);
  }

  function trace(x: number, y: number, paused: boolean) {
    // Start on the visible orbit nearest the pointer, even in a rotated view.
    let nearest = path[0], best = Infinity;
    for (const point of path) {
      project(point);
      const distance = (u - x) ** 2 + (v - y) ** 2;
      if (distance < best) {
        best = distance;
        nearest = point;
      }
    }
    const seed = { ...nearest, x: nearest.x + Math.random() - .5 };
    if (traces.length === 6) traces.shift();
    traces.push({ path: orbit(seed, paused ? tailSize : 1), age: 0 });
  }

  function simulate(dt: number) {
    fraction += dt * .64 / step;
    while (fraction >= 1) {
      fraction--;
      path[oldest] = advance(path[(oldest + historySize - 1) % historySize]);
      oldest = (oldest + 1) % historySize;
      for (const trace of traces) {
        const points = trace.path;
        points.push(advance(points[points.length - 1]));
        if (points.length > tailSize) points.shift();
        trace.age++;
      }
      while (traces.length && traces[0].age >= 480) traces.shift();
    }
  }

  function spark(radius: number, color: string) {
    const glow = ctx.createRadialGradient(u, v, 0, u, v, radius * 6);
    glow.addColorStop(0, "#fff");
    glow.addColorStop(.16, color);
    glow.addColorStop(.3, color + "60");
    glow.addColorStop(1, color + "00");
    ctx.fillStyle = glow;
    ctx.fillRect(u - radius * 6, v - radius * 6, radius * 12, radius * 12);
  }

  function draw(dt: number, yaw: number, pitch: number) {
    simulate(dt);
    const size = ctx.canvas.width;
    scale = size / 67;
    cosY = Math.cos(yaw);
    sinY = Math.sin(yaw);
    cosP = Math.cos(pitch);
    sinP = Math.sin(pitch);
    ctx.setTransform(1, 0, 0, 1, size / 2, size / 2);
    ctx.clearRect(-size / 2, -size / 2, size, size);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineJoin = ctx.lineCap = "round";
    const ink = ctx.createLinearGradient(-size * .34, 0, size * .34, 0);
    ink.addColorStop(0, "#ff365f");
    ink.addColorStop(.35, "#ff4899");
    ink.addColorStop(.5, "#985bff");
    ink.addColorStop(.66, "#357aff");
    ink.addColorStop(1, "#22efec");
    ctx.strokeStyle = ink;
    // Smooth the fast outer turns and batch strokes with similar opacity.
    function stroke(points: Point[], start: number, batch: number, opacity: number) {
      project(points[start]);
      let x = u, y = v;
      for (let i = 0; i < points.length - 1; i += batch) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        const end = Math.min(points.length - 1, i + batch);
        for (let j = i + 1; j <= end; j++) {
          const prevX = u, prevY = v;
          project(points[(start + j) % points.length]);
          x = (prevX + u) / 2;
          y = (prevY + v) / 2;
          ctx.quadraticCurveTo(prevX, prevY, x, y);
        }
        if (end === points.length - 1) ctx.lineTo(u, v);
        const t = end / points.length;
        if (points === path) {
          ctx.globalAlpha = .06 + t * .48 + t ** 36 * .46;
          ctx.lineWidth = Math.max(1, size * (.0011 + .0008 * t));
        } else {
          ctx.lineWidth = size * .0035 * t;
          ctx.globalAlpha = opacity * t * t;
        }
        ctx.stroke();
      }
    }
    stroke(path, oldest, 64, 1);
    ctx.globalAlpha = 1;
    spark(size * .005, "#dbfaff");
    for (const trace of traces) {
      const alpha = Math.min(1, (480 - trace.age) / 90);
      ctx.strokeStyle = "#ffcf72";
      stroke(trace.path, 0, 6, alpha);
      ctx.globalAlpha = alpha;
      spark(size * .007, "#ffb643");
    }
  }
  return { draw, trace };
}
