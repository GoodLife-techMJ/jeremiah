// 虛空和時辰的舞臺：日頭走過的十二個時辰、化成霧氣的東西、看得見的風、四季的樹、三股的繩子、吊著金罐的銀鍊、年老的房子
import './preacherthings.js';
import { Actor, G, NOISE, P2, R, T, bg, glint, glow, later, lerp, onUpdate, play, tween, vanish, wait } from './kit.js';
import { CENTRE, at, fit, folk, sparks } from './proverbstage.js';
import { P, sky, sunTo } from './stagecraft.js';
import { refs, stage, waterfall } from './world.js';
import { S } from './story.js';
import { walkTo } from './troupe.js';
import { shades } from './psalmthings.js';

const place = spot => Array.isArray(spot) ? at(...spot) : CENTRE + spot;

// ── 虛空：希伯來文是「一口氣」。東西化成霧氣，被風帶走 ──
const MIST = ['#f4f8fc', '#d0dce8', '#a8b8cc'];
const MIST_FRAGMENT = `varying vec2 vAt;uniform float age,seed,power;uniform vec2 span;${NOISE}void main(){vec2 p=floor(vAt*span*14.)/14.,c=(floor(vAt*span*14.)+.5)/(span*14.)*2.-1.;float curl=vn(vec2(p.x*1.1+seed,p.y*1.3-age*2.2))*.62+vn(vec2(p.x*2.7-age*1.4+seed*3.,p.y*2.9-age*3.6))*.38;float hold=1.-smoothstep(.25,1.,length(c*vec2(1.,.92)));float thick=curl*1.5*hold-age*.62-.14+.2*hold*smoothstep(0.,.2,age);if(thick<.06)discard;float level=thick>.42?.82:thick>.26?.56:thick>.15?.34:.16;gl_FragColor=vec4(mix(vec3(.66,.74,.84),vec3(.97,.99,1.),smoothstep(.1,.5,thick)),level*power*smoothstep(0.,.12,age));}`;
let mistCount = 0;
export function vapour(x, y, z = 0, { count = 36, wide = 1, high = 1, drift = 0.7, seconds = 1.2, power = 1 } = {}) {
  const span = new T.Vector2(wide + 1.3, high + 1.5), uniforms = { age: { value: 0 }, seed: { value: mistCount++ * 7.3 }, power: { value: power }, span: { value: span } }, veil = new T.Mesh(new T.PlaneGeometry(span.x, span.y), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: MIST_FRAGMENT })); veil.position.set(x, y + high / 2, z + 0.1); veil.renderOrder = 6; stage.add(veil);
  const life = seconds + 2.2; bg(tween(life, t => { uniforms.age.value = t; veil.position.x = x + drift * t * life * 0.8; veil.position.y = y + high / 2 + t * life * 0.42; veil.scale.setScalar(0.8 + t * 0.7); }, t => t).then(() => { stage.remove(veil); veil.geometry.dispose(); veil.material.dispose(); }));
  for (let i = 0; i < count / 3; i++) later(i / count * 3 * seconds, () => sparks().emit({ x: x + (R() - 0.5) * wide, y: y + R() * high, z: z + 0.2, vx: drift * (0.5 + R()), vy: 0.3 + R() * 0.5, life: 1.4 + R(), size: 0.045 + R() * 0.03, color: MIST[i % 3], bright: 0.9, solid: 0.5, sw: 0.8 }));
}
// 一片散不掉的霧：.to(多濃, 秒)
export function mistBank(spot, z = -0.8, { wide = 3, high = 1.4, y = 0.6, drift = 0.15, k = 1, every = 0.5 } = {}) { const x = place(spot), bank = { k }; let next = 0, turn = 0; onUpdate(dt => { next -= dt; if (next > 0 || bank.k < 0.05) return; next = every; turn += 0.38; const across = (turn % 1 - 0.5) * wide; vapour(x + across, y + R() * 0.3, z + (R() - 0.5) * 1.4, { count: 3, wide: 1.6 + wide * 0.3, high: high * (0.5 + R() * 0.6), drift, seconds: 2.4, power: bank.k * 0.5 }); }); bank.to = (value, seconds = 2) => { const from = bank.k; return bg(tween(seconds, t => { bank.k = lerp(from, value, t); })); }; return bank; }
// 一樣一樣散掉；.a 是人，直接給的是東西
export function toBreath(items, { seconds = 1.6, gap = 0.22, drift = 0.8 } = {}) {
  play('breath'); return Promise.all([items].flat(3).filter(Boolean).map((item, index) => wait(index * gap + 0.01).then(() => { const actor = item.a || item; vapour(actor.p.x, actor.p.y + actor.h * 0.1, actor.p.z + 0.25, { count: 34, wide: actor.w * 0.8, high: actor.h * 0.8, seconds: seconds * 0.8, drift }); return tween(seconds, t => { actor.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => { actor.mesh.visible = false; }); })));
}
// 嘆一口氣：從嘴邊飄出來的一小團白霧
export const sigh = (person, amount = 26) => { play('breath'); vapour(person.p.x + (person.a?.flip ? -0.4 : 0.4), person.p.y + 1.5, person.p.z + 0.3, { count: amount, wide: 0.1, high: 0, drift: person.a?.flip ? -0.8 : 0.8, seconds: 0.6 }); };

// ── 看得見的風：路上留下一道一道的細線。path(t, 第幾道) 回傳 [x, y, z] ──
export function windTrail(path, { seconds = 4, colour = '#dcecf8', streams = 3, gap = 0.14, size = 0.05, last = 0.7 } = {}) {
  for (let stream = 0; stream < streams; stream++) later(stream * gap, () => { let before = 0; bg(tween(seconds, t => { for (let step = before; step < t; step += 0.016 / seconds) { const [x, y, z] = path(step, stream); sparks().emit({ x, y, z, life: last * (0.5 + R() * 0.7), size: size * (stream % 2 ? 0.8 : 1.1), color: colour, bright: 0.85, solid: 0.35 }); } before = t; }, t => t)); });
}
// 風往南颳，又向北轉，不住地旋轉（1:6）：繞著一個人，一圈一圈的大渦
export const roundAndRound = (centre, { turns = 2, seconds = 6, wide = fit(3.2, 5.4), high = fit(4, 3.6), tall = fit(2.2, 1.7) } = {}) => { play('wind'); windTrail((t, stream) => { const angle = t * turns * Math.PI * 2 + stream * 0.12, reach = 1 - stream * 0.16; return [centre + Math.cos(angle) * wide * reach, high + Math.sin(angle) * tall * reach, -1.6 - stream * 0.3]; }, { seconds, streams: 4 }); };
// 捕風：他一伸手，風就從旁邊繞過去
export const slipsAway = (person, { seconds = 3.2 } = {}) => { play('wind'); windTrail((t, stream) => { const angle = -0.6 + t * 7, reach = 0.7 + t * 0.5; return t < 0.75 ? [person.p.x + Math.cos(angle) * reach, person.p.y + 1.3 + Math.sin(angle * 1.3) * 0.5 + stream * 0.1, person.p.z + Math.sin(angle) * 0.6 + 0.3] : [person.p.x + 1 + (t - 0.75) * fit(16, 30), person.p.y + 1.6 + (t - 0.75) * 9, person.p.z]; }, { seconds }); };

// ── 江河往海裡流（1:7）：岩壁上的水流進海裡 ──
export function riverToSea(spot, z = -2.6, { scale = fit(0.5, 0.62) } = {}) {
  const x = place(spot), rock = new Actor('highrock:1', x, z, { y: -0.3, scale, sink: 0 }), high = 82 / 16 * scale, fall = waterfall(x - 0.3 * scale, z + 0.12, 1.5 * scale, high); fall.position.y = 0.1; fall.u.k.value = 1; onUpdate(dt => { if (R() < dt * 40) sparks().emit({ x: x + (R() - 0.7) * 1.8 * scale, y: 0.15, z: z + 0.4, vx: (R() - 0.5) * 1.2, vy: 0.6 + R(), g: 3, life: 0.8, size: 0.07, color: '#effdff', bright: 0.9, solid: 0.7 }); }); return { x, rock, fall };
}

// ── 日頭：從一邊出來，走過天空，從另一邊落下 ──
export async function sunAcross(seconds = 5, { high = P2() ? 0.26 : 0.22, reach = P2() ? 0.24 : 0.44, low = -0.08, back = false } = {}) { const side = back ? -1 : 1; Object.assign(sky, { sa: -reach * side, se: low }); refs.sky.u.sunOn.value = 1; return tween(seconds, t => { sky.sa = lerp(-reach, reach, t) * side; sky.se = low + Math.sin(t * Math.PI) * (high - low); }, t => t); }
export const sunAt = (across, high) => { Object.assign(sky, { sa: across, se: high }); refs.sky.u.sunOn.value = 1; };
export const sunDown = (seconds = 3, across = sky.sa) => bg(sunTo(across, -0.12, seconds));

// 一堆金子：.to(0–5) 變高變矮（每一種高度是一張不同大小的圖）
export function hoard(spot, z = -0.9, { stage: first = 0, scale = 0.6 } = {}) { const x = place(spot), heaps = [1, 2, 3, 4, 5].map(size => { const heap = new Actor('goldheap:' + size, x, z, { scale, shadow: false }); heap.mesh.visible = size === first; return heap; }), pile = { stage: first, p: heaps[0].p }; pile.shown = () => heaps[pile.stage - 1]; pile.to = next => { const less = next < pile.stage; pile.stage = next; heaps.forEach((heap, index) => { heap.mesh.visible = index + 1 === next; }); play(less ? 'creak' : 'pop'); glint(x, 1.3, z + 0.2, less ? '#a89c8c' : '#ffd868', 16); }; return pile; }

// ── 日光之下的十二個時辰：走完一章，天上的日頭往前移一格；第十二章，日頭落下，十二個時辰都變成星 ──
export function twelveHours(chapter = S.ch?.num || 1, { wide = fit(8.4, 16.6), top = fit(8.8, 6.5), rise = fit(2, 1.7), z = -3.2, scale = fit(0.62, 0.8), total = 12 } = {}) {
  const spotOf = hour => { const t = (hour - 0.5) / total; return [CENTRE - wide / 2 + t * wide, top - rise + Math.sin(t * Math.PI) * rise]; }, half = 4.5 / 16;
  const marks = Array.from({ length: total }, (_, index) => { const [x, y] = spotOf(index + 1), mark = new Actor('hourmark:' + (index + 1 < chapter ? 'lit' : 'dim'), x, z, { y: y - half, scale: 1, sink: 0, shadow: false, birth: 0.001 }); mark.u.uLit.value = index + 1 < chapter ? 0.7 : 0.2; later(index * 0.05, () => bg(mark.birth(0.5))); return mark; });
  const from = Math.max(0.2, chapter - 1), radius = 21 / 16 * scale, [startX, startY] = spotOf(from), disc = new Actor('sundisc', startX, z + 0.1, { y: startY - radius, scale, sink: 0, shadow: false, birth: 0.001 }); disc.u.uLit.value = 0.9; bg(disc.birth(0.8));
  const hours = { marks, disc, spotOf, at: from, to(hour, seconds = 2.2) { const start = hours.at; hours.at = hour; return bg(tween(seconds, t => { const [x, y] = spotOf(lerp(start, hour, t)); disc.p.x = x; disc.p.y = y - radius; })); }, sink(seconds = 3) { const y = disc.p.y, x = disc.p.x; return bg(tween(seconds, t => { disc.p.y = y - t * fit(4.6, 3.6); disc.p.x = x + t * fit(0.6, 1.2); disc.u.uLit.value = 0.9 - t * 0.5; if (t > 0.7) disc.u.uBirth.value = Math.max(0.001, (1 - t) / 0.3); })); }, stars() { marks.forEach((mark, index) => later(index * 0.14, () => { mark.setArt('hourmark:lit'); mark.u.uLit.value = 1; glint(mark.p.x, mark.p.y + 0.3, z + 0.3, '#ffe8b0', 14); play('star'); })); } };
  later(1, () => { hours.to(chapter); later(2.1, () => { const mark = marks[chapter - 1]; mark.setArt('hourmark:lit'); mark.u.uLit.value = 0.8; glint(mark.p.x, mark.p.y + 0.3, z + 0.3, '#ffe2a0', 40); play('chime'); bg(tween(0.9, t => { const k = 1 + Math.sin(t * Math.PI) * 0.3; disc.mesh.scale.set(k, k, 1); })); }); }); return hours;
}

// ── 同一棵樹，四季輪流過去（3:1）：0 春、1 夏、2 秋、3 冬 ──
const FALLING = [['#fcc0cc', '#ffffff'], ['#5ca448', '#a4d870'], ['#f0a434', '#cc6420'], ['#ffffff', '#d8e8f4']];
export function seasonTree(x, z = -2.6, { stage: first = 0, scale = fit(0.86, 1) } = {}) {
  const tree = new Actor('seasontree:' + first, x, z, { scale, sway: 0.03 }); tree.season = first;
  tree.shed = (season = tree.season, count = 46) => { for (let i = 0; i < count; i++) later(i * 0.04, () => sparks().emit({ x: x + (R() - 0.5) * 6.4 * scale, y: 0.8 + (3 + R() * 3) * scale, z: z + 0.4 + R(), vx: 0.3 + R() * 0.5, vy: -0.7 - R() * 0.5, life: 3.4, size: 0.08 + R() * 0.05, color: FALLING[season][i % 2], bright: 0.95, solid: 0.9, sw: 1.2, floor: 0.8 })); };
  tree.turn = next => { tree.shed(tree.season); tree.season = next; later(0.5, () => { tree.setArt('seasontree:' + next); play(['chime', 'bird', 'wind', 'star'][next]); bg(tween(0.7, t => { tree.mesh.scale.y = 0.94 + 0.06 * t; })); }); }; return tree;
}

// ── 人來人往：從一邊走進來，從另一邊走出去 ──
export function passAcross(list, { from = fit(-7, -12.5), to = fit(7, 12.5), gap = 1.3, speed = 2, z = -0.7, shade = false } = {}) {
  const rows = list.map(([kind, garb = 'ochre', size = 1], index) => [kind, from - Math.sign(to - from) * index * gap, z - index % 2 * 0.5, garb, size]), group = shade ? shades(rows.map(row => [row[0], CENTRE + row[1], ...row.slice(2)])) : folk(...rows);
  group.forEach(person => { person.sp = speed; bg(walkTo(person, CENTRE + to + (person.p.x - CENTRE - from), person.p.z, to < from).then(() => { person.a.mesh.visible = false; })); }); return group;
}

// ── 影兒經過（6:12、8:13）：雲的影子從地上滑過去 ──
export function passingShadow({ from = fit(-9, -16), to = fit(9, 16), seconds = 6, wide = fit(3.4, 5), deep = 1.9, z = -0.4, dark = 0.42 } = {}) {
  const shape = new T.CircleGeometry(1, 20); shape.rotateX(-Math.PI / 2); const patch = new T.Mesh(shape, new T.MeshBasicMaterial({ color: '#181430', transparent: true, opacity: 0, depthWrite: false })); patch.scale.set(wide, 1, deep); patch.position.set(CENTRE + from, 0.8, z); patch.renderOrder = 2; stage.add(patch);
  return bg(tween(seconds, t => { patch.position.x = CENTRE + lerp(from, to, t); patch.material.opacity = dark * Math.min(1, Math.sin(t * Math.PI) * 2.4); }, t => t).then(() => stage.remove(patch)));
}

// ── 三股合成的繩子（4:12）：三股各飄各的，.join() 合成一條，.pull() 怎麼拉也不斷 ──
export function threeCords(x, y, { z = -0.2, scale = fit(0.5, 0.66) } = {}) {
  const strands = [0, 1, 2].map(index => new Actor('strand:' + index, x, z + index * 0.02, { y: y + (index - 1) * 0.7, scale, sink: 0, shadow: false, birth: 0.001 })), braid = new Actor('braid', x, z + 0.08, { y, scale, sink: 0, shadow: false, birth: 0.001 }), drift = { k: 1 }; braid.mesh.visible = false;
  onUpdate(() => strands.forEach((strand, index) => { strand.p.y = y + (index - 1) * 0.7 * drift.k + Math.sin(G.time * 1.6 + index * 2) * 0.12 * drift.k; }));
  return { strands, braid, show() { strands.forEach((strand, index) => later(index * 0.3, () => { play('pop'); bg(strand.birth(0.6)); })); }, async join(seconds = 1.4) { await tween(seconds, t => { drift.k = 1 - t; }); braid.mesh.visible = true; braid.u.uBirth.value = 1; strands.forEach(strand => { strand.mesh.visible = false; }); play('chime'); glint(x, y + 0.3, z + 0.3, '#ffe2a0', 40); braid.u.uLit.value = 0.3; }, pull() { play('creak'); return bg(tween(1.4, t => { const k = Math.sin(t * Math.PI * 4) * 0.06 * (1 - t); braid.mesh.scale.set(1 + Math.abs(k) * 2, 1 - Math.abs(k), 1); braid.p.x = x + k; })); } };
}

// ── 銀鍊吊著的金罐（12:6）：.light() 點著、.snap() 鍊子斷了，罐子落下來 ──
export function hangingBowl(spot, z = -1, { top = fit(8.6, 6.6), low = fit(3.6, 3), scale = fit(0.86, 1), lit = true } = {}) {
  const x = place(spot), long = Math.round((top - low) / scale * 16), chain = new Actor('silverchain:' + long, x, z, { y: low + 28 / 16 * scale, scale, sink: 0, shadow: false }), bowl = new Actor('goldbowl:' + (lit ? 1 : 0), x, z + 0.05, { y: low, scale, sink: 0, shadow: false }), flame = { k: lit ? 1 : 0 }, sway = { k: 1 }; bowl.u.uLit.value = 0.3;
  glow(x, low + 1.6, z + 1.2, () => flame.k, { c: '#ffc060', dist: 13, k: 22 }); onUpdate(() => { if (!sway.k) return; const swing = Math.sin(G.time * 0.9) * 0.05 * sway.k; bowl.p.x = x + swing; chain.mesh.rotation.z = swing * 0.1; });
  return { x, chain, bowl, flame, async snap() { sway.k = 0; play('crack'); glint(x, top - 1, z + 0.3, '#e0f0ff', 30); bg(tween(0.9, t => { chain.p.y = low + 28 / 16 * scale + t * 1.4; chain.u.uBirth.value = Math.max(0.001, 1 - t); })); const from = bowl.p.y; await tween(0.6, t => { bowl.p.y = lerp(from, 0.78, t * t); bowl.mesh.rotation.z = t * 0.5; }); play('clang'); play('crash'); bowl.setArt('goldbowl:2'); bowl.mesh.rotation.z = 0; bowl.mesh.scale.y = 20 / 34; flame.k = 0; glint(x, 1, z + 0.4, '#ffd060', 40); for (let i = 0; i < 26; i++) sparks().emit({ x: x + (R() - 0.5) * 0.6, y: 1, z: z + 0.2, vx: (R() - 0.5) * 3, vy: 1.4 + R() * 2, g: 6, life: 1, size: 0.08, color: i % 2 ? '#ffd060' : '#ff9030', bright: 1.6, floor: 0.8 }); } };
}
// ── 井上的水輪（12:6）：.turn() 轉、.stop()、.shatter() 破爛 ──
export function wellWheel(spot, z = -1.6, { scale = fit(0.8, 0.94) } = {}) { const x = place(spot), well = new Actor('wellwheel:0', x, z, { scale }), spin = { k: 0, angle: 0, broken: false }; onUpdate(dt => { if (spin.broken || !spin.k) return; spin.angle += dt * 8 * spin.k; well.setArt('wellwheel:' + Math.floor(spin.angle) % 4); }); return { x, well, turn() { spin.k = 1; play('creak'); }, stop() { spin.k = 0; }, shatter() { spin.broken = true; well.setArt('wellwheel:broken'); play('crack'); play('crash'); glint(x, 2.6, z + 0.4, '#d8b888', 26); } }; }

// ── 年老的房子（12:3–4）：.windows(0–2) 窗戶多亮、.shut() 關門、.tremble() 發顫 ──
export function agedHouse(spot, z = -4.4, { scale = fit(0.84, 1.06) } = {}) {
  const x = place(spot), state = { light: 2, door: 'open' }, house = new Actor('oldhouse:2:open', x, z, { scale }), draw = () => house.setArt(`oldhouse:${state.light}:${state.door}`), lamp = { k: 1 }; glow(x, 2.4, z + 2, () => lamp.k, { c: '#ffb860', dist: 12, k: 14 });
  return { x, house, windows(light) { state.light = light; draw(); play('low'); const from = lamp.k; bg(tween(1, t => { lamp.k = lerp(from, light / 2, t); })); }, shut() { state.door = 'shut'; draw(); play('creak'); play('thud'); }, tremble(seconds = 2) { play('rumble'); return bg(tween(seconds, t => { house.p.x = x + Math.sin(t * seconds * 26) * 0.05 * (1 - t); })); } };
}

// ── 靈歸於賜靈的上帝（12:7）：一點一點的光慢慢往上 ──
export function riseToHeaven(x, { y = 1, z = -0.6, seconds = 5, count = 60, wide = 0.8 } = {}) { play('light'); for (let i = 0; i < count; i++) later(i / count * seconds, () => P().emit({ x: x + (R() - 0.5) * wide, y: y + R() * 0.6, z: z + (R() - 0.5) * 0.4, vy: 1.6 + R() * 1.4, life: 3 + R() * 1.4, size: 0.07 + R() * 0.07, color: i % 3 ? '#ffe8a8' : '#ffffff', bright: 1.6, sw: 0.5 })); }

// 一個人慢慢淡去，變成很小的光（不畫死亡的樣子）
export const fadeToLight = (person, seconds = 2.4) => { const x = person.p.x; riseToHeaven(x, { seconds, count: 40, z: person.p.z }); return bg(vanish(person, seconds)); };
