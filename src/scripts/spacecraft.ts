type Vector = [number, number, number];
type Face = {
  points: number[];
  colour: Vector;
  outline?: string;
  depth: number;
};

const alloy: Vector = [163, 181, 190];
const frame: Vector = [102, 125, 144];
const foil: Vector = [174, 135, 80];
const cellEdges = '#719cbd';

export function spacecraft(context: CanvasRenderingContext2D, camera: number) {
  const vertices: Vector[] = [];
  const faces: Face[] = [];

  function vertex(x: number, y: number, z: number) {
    return vertices.push([x, y, z]) - 1;
  }

  function face(points: number[], colour: Vector, outline?: string) {
    faces.push({ points, colour, outline, depth: 0 });
  }

  function box([x, y, z]: Vector, [right, bottom, front]: Vector, colour: Vector, outline?: string) {
    const points = [
      vertex(x, y, z), vertex(right, y, z), vertex(right, bottom, z), vertex(x, bottom, z),
      vertex(x, y, front), vertex(right, y, front), vertex(right, bottom, front), vertex(x, bottom, front),
    ];
    for (const side of [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [3, 7, 6, 2], [0, 4, 7, 3], [1, 2, 6, 5]]) {
      face(side.map((index) => points[index]!), colour, outline);
    }
  }

  box([-10, -9, -6], [10, 10, 7], alloy, '#536474');
  box([-8, -8, 7], [8, 8, 8.5], foil, '#816745');
  box([-5, -12, -3], [5, -9, 6], frame);
  box([-6, 8, 3], [6, 13, 7], frame);
  box([-6, -4, 8.5], [6, 1.5, 10], frame);
  box([-3, -3.1, 10], [3, .7, 10.3], [47, 76, 97], '#8399aa');

  for (const side of [-1, 1]) {
    const inner = side < 0 ? -43 : 14;
    const outer = inner + 29;
    box([side < 0 ? -15 : 10, -1.6, -1.3], [side < 0 ? -10 : 15, 1.6, 1.3], alloy);
    box([inner, -7, -1.5], [outer, 7, 0], frame, cellEdges);
    for (let column = 0; column < 7; column++) {
      for (let row = 0; row < 2; row++) {
        const x = inner + .85 + column * 3.95;
        const y = -6.1 + row * 6.1;
        const shade = (row + column * 2) % 3;
        face([vertex(x, y, .18), vertex(x + 3.7, y, .18),
          vertex(x + 3.7, y + 5.85, .18), vertex(x, y + 5.85, .18)],
        [35 + shade * 5, 75 + shade * 6, 119 + shade * 7]);
      }
    }
  }

  // The receiving dish is a shallow bowl built from twelve reflective facets.
  box([.4, -17, 3], [2.4, -8, 5.2], alloy);
  const dish = vertex(1.4, -18.3, 6);
  const rim: number[] = [];
  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    const elevation = Math.sin(angle);
    rim.push(vertex(1.4 + 8.1 * Math.cos(angle), -18.3 + elevation * 4.9, 10 + elevation * 2.7));
  }
  for (let i = 0; i < rim.length; i++) {
    face([dish, rim[i]!, rim[(i + 1) % rim.length]!], [192, 206, 211]);
  }
  box([.8, -19.2, 9.5], [2, -17.9, 13], [191, 157, 101]);

  const posed = vertices.map((): Vector => [0, 0, 0]);
  const screen = vertices.map((): Vector => [0, 0, 0]);

  return function paint(x: number, y: number, z: number, phase: number) {
    const yaw = .24 + .27 * Math.sin(phase);
    const pitch = -.36 + .17 * Math.cos(phase);
    const roll = -.29 + .19 * Math.sin(phase + .3);
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cx = Math.cos(pitch), sx = Math.sin(pitch);
    const cz = Math.cos(roll), sz = Math.sin(roll);

    vertices.forEach(([a, b, c], i) => {
      const pitchedY = b * cx - c * sx;
      const pitchedZ = b * sx + c * cx;
      const turnedX = a * cy + pitchedZ * sy;
      const point = posed[i]!;
      point[0] = turnedX * cz - pitchedY * sz;
      point[1] = turnedX * sz + pitchedY * cz;
      point[2] = pitchedZ * cy - a * sy;
      const scale = camera / (camera - z - point[2]);
      screen[i]![0] = (x + point[0]) * scale;
      screen[i]![1] = (y + point[1]) * scale;
    });

    for (const surface of faces) {
      let depth = 0;
      for (const point of surface.points) depth += posed[point]![2];
      surface.depth = depth / surface.points.length;
    }
    faces.sort((a, b) => a.depth - b.depth);

    context.lineWidth = .55;
    context.lineJoin = 'round';
    for (const { points, colour, outline } of faces) {
      const a = posed[points[0]!]!, b = posed[points[1]!]!, c = posed[points[2]!]!;
      const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2];
      const bx = c[0] - a[0], by = c[1] - a[1], bz = c[2] - a[2];
      const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      if (nz <= 0) continue;
      const daylight = Math.max(0, (-.55 * nx - .53 * ny + .65 * nz) / Math.hypot(nx, ny, nz));
      const light = .42 + daylight * .72;
      context.fillStyle = `rgb(${Math.round(colour[0] * light)} ${Math.round(colour[1] * light)} ${Math.round(colour[2] * light)})`;
      context.beginPath();
      const first = screen[points[0]!]!;
      context.moveTo(first[0], first[1]);
      for (let i = 1; i < points.length; i++) {
        const next = screen[points[i]!]!;
        context.lineTo(next[0], next[1]);
      }
      context.closePath();
      context.fill();
      if (outline) {
        context.strokeStyle = outline;
        context.stroke();
      }
    }
  };
}
