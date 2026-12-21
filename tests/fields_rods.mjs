import assert from 'node:assert/strict';
import { rods, rodBoard } from '../site/fields_rods.js';

const html = rods(0);
const svgs = [...html.matchAll(/<svg\b[\s\S]*?<\/svg>/g)].map(([svg]) => svg);
assert.equal(svgs.length, 5, 'expected five SVGs');
assert.deepEqual(svgs.map(svg => svg.match(/aria-label="([ㅜㅂㅏㅗㅋ])/u)?.[1]), ['ㅜ', 'ㅂ', 'ㅏ', 'ㅗ', 'ㅋ']);
for (const [index, svg] of svgs.entries()) {
  const paths = [...svg.matchAll(/<path\s+d="M(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)L(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)"[^>]*stroke="#79583f"[^>]*>/g)];
  assert.equal(paths.length, 4, `figure ${index + 1} outer rod count`);
  const segments = [];
  for (const [, ax, ay, bx, by] of paths) {
    assert.equal(Math.hypot(Number(bx)-Number(ax), Number(by)-Number(ay)), 36, `figure ${index + 1} rod length`);
    segments.push([ax,ay,bx,by].map(Number));
  }
  const screws = [...svg.matchAll(/<circle\s+cx="(-?\d+(?:\.\d+)?)"\s+cy="(-?\d+(?:\.\d+)?)"\s+r="4"[^>]*>/g)];
  assert.equal(screws.length, [2,4,2,2,2][index], `figure ${index + 1} screw count`);
  const hits=screws.map(([,x,y])=>segments.filter(([ax,ay,bx,by])=>
    (x-ax)*(by-ay)===(y-ay)*(bx-ax) && (x-ax)*(x-bx)<=0 && (y-ay)*(y-by)<=0).length);
  assert.deepEqual(hits,index===1?[2,2,2,2]:[3,2]);
}
assert.doesNotMatch(html, /펴기|정답|힌트|설명/);
assert.doesNotMatch(rodBoard(), /ellipse|<rect|#176bc4/);
assert.match(rodBoard(2),/M45 39A36/);
assert.match(rodBoard(3),/<rect x="44" y="77"/);
assert.match(rodBoard(4),/translate\(108 0\)"><rect[^>]*>\s*<ellipse/);
