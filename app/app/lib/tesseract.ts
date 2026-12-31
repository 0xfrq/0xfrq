// Vertex indices encode the signs of x, y, z and w, one bit per axis.
const vertices = Array.from({ length: 16 }, (_, i) =>
  [1, 2, 4, 8].map(bit => (i & bit) ? 1 : -1)
);

const points = () => vertices.map(() => ({ x: 0, y: 0, z: 0 }));
type Point = ReturnType<typeof points>[number];

function rotate(v: number[], a: number, b: number, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const first = v[a];
  v[a] = first * cos - v[b] * sin;
  v[b] = first * sin + v[b] * cos;
}

// Opposite w cells are cool and warm glass. The joining faces stay clear.
const tints = [
  ["#008f76", "#174ffe", "#006bcf", "#002cfc", "#00a95f", "#0085ce"],
  ["#ff0418", "#ca007c", "#f50049", "#aa07ae", "#ff0010", "#d30381"],
];

function geometry(projected: Point[]) {
  const edges = [];
  const faces = [];
  for (let i = 0; i < 16; i++) {
    for (let a = 1; a <= 8; a *= 2) {
      if (i & a) continue;
      edges.push([projected[i], projected[i | a]]);
      for (let b = a * 2; b <= 8; b *= 2) {
        if (i & b) continue;
        const ids = [i, i | a, i | a | b, i | b];
        const side = a === 2 ? 0 : b === 4 ? 2 : 4;
        const tint = b === 8 ? null : tints[i >> 3][side + Number(!!(i & 7))];
        faces.push({ corners: ids.map(id => projected[id]), tint, depth: 0 });
      }
    }
  }
  return { edges, faces };
}

export function createRenderer(ctx: CanvasRenderingContext2D) {
  const projected = points();
  const { edges, faces } = geometry(projected);
  const v = [0, 0, 0, 0];

  return (time: number, yaw: number, pitch: number, reveal: number) => {
    const extent = ctx.canvas.width;
    const scale = extent * .13;
    ctx.clearRect(0, 0, extent, extent);

    for (let i = 0; i < vertices.length; i++) {
      // Unfold the wireframe one dimension at a time on first entry.
      for (let axis = 0; axis < 4; axis++) {
        const amount = Math.max(0, Math.min(1, reveal * 5 - axis));
        v[axis] = vertices[i][axis] * amount * amount * (3 - 2 * amount);
      }
      rotate(v, 0, 3, time * .32);
      rotate(v, 1, 2, time * .21);
      rotate(v, 0, 1, .34);
      rotate(v, 2, 3, -.27);
      const fourD = 3 / (3 - v[3]);
      rotate(v, 1, 2, .4);
      rotate(v, 2, 0, -.5);
      rotate(v, 0, 1, .1);
      rotate(v, 1, 2, pitch);
      rotate(v, 2, 0, yaw);
      const point = projected[i];
      point.z = v[2] * fourD;
      const perspective = scale * fourD * 5 / (5 - point.z);
      point.x = extent / 2 + v[0] * perspective;
      point.y = extent / 2 + v[1] * perspective;
    }

    const light = Math.max(0, (reveal - .65) / .35);
    if (light > 0) {
      for (const face of faces) {
        const [a,b,c,d] = face.corners;
        face.depth = (a.z + b.z + c.z + d.z) / 4;
      }
      faces.sort((a,b) => a.depth - b.depth);
      for (const { corners: [a,b,c,d], tint, depth } of faces) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.lineTo(d.x, d.y);
        ctx.closePath();
        if (tint) {
          const glass = ctx.createLinearGradient(a.x, a.y, c.x, c.y);
          glass.addColorStop(0, tint + "55");
          glass.addColorStop(.55, tint + "a0");
          glass.addColorStop(1, tint);
          ctx.fillStyle = glass;
          ctx.globalAlpha = light * (.39 + depth * .085);
        } else {
          ctx.fillStyle = "#a9bedf";
          ctx.globalAlpha = light * .027;
        }
        ctx.fill();
      }
    }

    ctx.lineJoin = ctx.lineCap = "round";
    ctx.globalAlpha = 1;
    for (const [a,b] of edges) {
      const depth = (a.z + b.z) * .5;
      const brightness = Math.round(light * (146 + depth * 36));
      ctx.strokeStyle = `rgba(${brightness},${brightness},${brightness},${1 - light * .45})`;
      ctx.lineWidth = Math.max(1, scale * (.024 + light * depth * .008));
      ctx.beginPath();
      ctx.moveTo(a.x,a.y);
      ctx.lineTo(b.x,b.y);
      ctx.stroke();
    }
  };
}
