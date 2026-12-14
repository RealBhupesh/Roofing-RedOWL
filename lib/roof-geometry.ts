/** A simple gable house, drawn to scale in feet, whose ridge height follows the roof pitch. */
export const HOUSE = { span: 30, length: 40, wall: 10 };
export const FOOTPRINT = HOUSE.span * HOUSE.length;

/** Sloped area in square feet for a pitch of `rise` inches per 12 inches of run. */
export const roofArea = (rise: number) => FOOTPRINT * Math.hypot(1, rise / 12);

type Point = readonly [number, number, number];
const yaw = (54 * Math.PI) / 180;
const tilt = (24 * Math.PI) / 180;

/** Orthographic projection of (across, up, along), in feet, to SVG units. */
export function project([x, y, z]: Point): [number, number] {
  const right = x * Math.cos(yaw) + z * Math.sin(yaw);
  const depth = -x * Math.sin(yaw) + z * Math.cos(yaw);
  return [right * 8, -(y * Math.cos(tilt) + depth * Math.sin(tilt)) * 8];
}

const path = (...points: Point[]) => `M${points.map((p) => project(p).map((n) => n.toFixed(1)).join(" ")).join("L")}Z`;

export function houseShapes(rise: number) {
  const { span, length, wall } = HOUSE;
  const half = span / 2, end = length / 2, eave = 1.6;
  const slope = rise / 12;
  const ridge = wall + half * slope;
  const low = wall - eave * slope;
  const courses = 9;
  const roofAt = (x: number) => ridge - x * slope;
  const stack = { x: [4.5, 8], z: [7, 11], top: ridge + 4.5 } as const;
  const rake = [[-half - eave, low, -end - eave], [0, ridge, -end - eave], [half + eave, low, -end - eave]] as Point[];
  return {
    rake: `M${rake.map((p) => project(p).map((n) => n.toFixed(1)).join(" ")).join("L")}`,
    eave: `M${([[half + eave, low, -end - eave], [half + eave, low, end + eave]] as Point[]).map((p) => project(p).map((n) => n.toFixed(1)).join(" ")).join("L")}`,
    stackSide: path([stack.x[1], roofAt(stack.x[1]), stack.z[0]], [stack.x[1], roofAt(stack.x[1]), stack.z[1]], [stack.x[1], stack.top, stack.z[1]], [stack.x[1], stack.top, stack.z[0]]),
    stackFace: path([stack.x[0], roofAt(stack.x[0]), stack.z[0]], [stack.x[1], roofAt(stack.x[1]), stack.z[0]], [stack.x[1], stack.top, stack.z[0]], [stack.x[0], stack.top, stack.z[0]]),
    stackTop: path([stack.x[0], stack.top, stack.z[0]], [stack.x[1], stack.top, stack.z[0]], [stack.x[1], stack.top, stack.z[1]], [stack.x[0], stack.top, stack.z[1]]),
    side: path([half, 0, -end], [half, 0, end], [half, wall, end], [half, wall, -end]),
    gable: path([-half, 0, -end], [half, 0, -end], [half, wall, -end], [0, ridge, -end], [-half, wall, -end]),
    back: path([-half - eave, low, -end - eave], [0, ridge, -end - eave], [0, ridge, end + eave], [-half - eave, low, end + eave]),
    front: path([half + eave, low, -end - eave], [0, ridge, -end - eave], [0, ridge, end + eave], [half + eave, low, end + eave]),
    courses: Array.from({ length: courses }, (_, i) => {
      const x = ((i + 1) / (courses + 1)) * (half + eave);
      const y = roofAt(x);
      const [a, b] = [project([x, y, -end - eave]), project([x, y, end + eave])];
      return `M${a.map((n) => n.toFixed(1)).join(" ")}L${b.map((n) => n.toFixed(1)).join(" ")}`;
    }).join(""),
    door: path([-2, 0, -end], [2, 0, -end], [2, 7.4, -end], [-2, 7.4, -end]),
    windows: [-13, 0, 13].map((z) => path([half, 3.2, z - 2.2], [half, 3.2, z + 2.2], [half, 7.8, z + 2.2], [half, 7.8, z - 2.2])).join(""),
  };
}
