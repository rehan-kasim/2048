const TILE_COLORS = {
  2: ["#f4f1ff", "#2a35a0"],
  4: ["#d9d3ff", "#2a35a0"],
  8: ["#9fe6d6", "#0b2d3f"],
  16: ["#4fd1c5", "#06303a"],
  32: ["#28b5d8", "#05283a"],
  64: ["#3d8bff", "#ffffff"],
  128: ["#ffd23f", "#3a2a00"],
  256: ["#ffb12b", "#3a2200"],
  512: ["#ff8a3d", "#3a1600"],
  1024: ["#ff5c8a", "#ffffff"],
  2048: ["#ff2e7e", "#ffffff"],
  4096: ["#8a2eff", "#ffffff"],
}

export function getTileColor(value) {
  const colors = TILE_COLORS[value];

  if (colors === undefined) {
    return { background: "#111133", text: "#ffffff" };
  }
  return { background: colors[0], text: colors[1] };
}

export function getFontsSize(value) {
  const digits = String(value).length;

  if (digits <= 2) {
    return 8.5;
  } else if (digits === 3) {
    return 7;
  } else if (digits === 4) {
    return 5.6;
  } else {
    return 4.4;
  }
}