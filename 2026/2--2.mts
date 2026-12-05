let input = `rybryb`;

const distances: { [key: string]: number } = {
  ro: 1,
  ry: 2,
  rg: 3,
  rb: 4,
  rv: 5,
  rr: 6,
  oy: 1,
  og: 2,
  ob: 3,
  ov: 4,
  or: 5,
  oo: 6,
  yg: 1,
  yb: 2,
  yv: 3,
  yr: 4,
  yo: 5,
  yy: 6,
  gb: 1,
  gv: 2,
  gr: 3,
  go: 4,
  gy: 5,
  gg: 6,
  bv: 1,
  br: 2,
  bo: 3,
  by: 4,
  bg: 5,
  bb: 6,
  vr: 1,
  vo: 2,
  vy: 3,
  vg: 4,
  vb: 5,
  vv: 6,
};

input =
  "r" +
  input
    .trim()
    .split("")
    .sort(
      (a, b) =>
        (
          ({
            r: 0,
            v: 1,
            b: 2,
            g: 3,
            y: 4,
            o: 5,
          }) as any
        )[a] -
        (
          {
            r: 0,
            v: 1,
            b: 2,
            g: 3,
            y: 4,
            o: 5,
          } as any
        )[b],
    )
    .join("");
let distance = 0;
for (let index = 0; index < input.length - 1; index++)
  distance += distances[input[index] + input[index + 1]];
console.log(distance);
