// ARMS wordmark in the style of the event poster: wide, geometric letters. The left part is blue, the right part
// white, split on a diagonal that cuts through the M. All coordinates are absolute (no transform attributes).
export const OFF = { A: 0, R: 380, M: 720, S: 1170 };
export const WIDTH = 1460;
export const A_SHIFT = WIDTH / 2 - 167; // moves the lone A to the middle of the finished word
export const VIEWBOX = '-8 -8 1476 288';
export const SPLIT = { x1: 361, y1: -54, x2: 1499, y2: 326, left: '#3d7bff', right: '#f7f6f4' };
export const glyph = {
  A: (o) => `M${o} 272L${o + 124} 0H${o + 206}L${o + 330} 272H${o + 258}L${o + 236} 214H${o + 94}L${o + 72} 272ZM${o + 167} 70L${o + 203} 160H${o + 127}Z`,
  R: (o) => `M${o} 0H${o + 176}C${o + 244} 0 ${o + 290} 44 ${o + 290} 100C${o + 290} 148 ${o + 260} 184 ${o + 214} 196L${o + 290} 272H${o + 214}L${o + 146} 200H${o + 62}V272H${o}ZM${o + 62} 56V146H${o + 172}C${o + 204} 146 ${o + 226} 128 ${o + 226} 101C${o + 226} 74 ${o + 204} 56 ${o + 172} 56Z`,
  M: (o) => `M${o} 272V0H${o + 66}L${o + 200} 164L${o + 334} 0H${o + 400}V272H${o + 338}V104L${o + 222} 236H${o + 178}L${o + 62} 104V272Z`,
  S: (o) => `M${o + 290} 28H${o + 82}A54 54 0 0 0 ${o + 82} 136H${o + 208}A54 54 0 0 1 ${o + 208} 244H${o}`, // stroked, width 56
};
