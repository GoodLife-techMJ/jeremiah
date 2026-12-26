// 會開花的園子：會一朵一朵開的花田、看得見的香氣、跳過山嶺的羚羊、像頭髮一樣從山上流下來的羊群、關鎖的園門、華轎、大水淹不熄的火焰；每走完一章，花環上多開一朵花
import './gardenthings.js';
import { Actor, G, NOISE, P2, R, T, bg, glint, glow, later, lerp, onUpdate, people, play, shared, stage, tween, wait } from './kit.js';
import { art, newCanvas } from './art.js';
import { groundAt, texOf } from './world.js';
import { CENTRE, at, fit, folk, sparks } from './proverbstage.js';
import { S } from './story.js';
import { petals } from './stagecraft.js';
import { heightOf } from './psalmthings.js';

const place = spot => Array.isArray(spot) ? at(...spot) : CENTRE + spot;
const ease = t => t * t * (3 - 2 * t);

// ── 花田：一大片花，從 from 那一點往外，一朵一朵開 ──
const FLOWERS = { white: ['lily:0:white', 'lily:1:white', 'lily:2:white'], pink: ['lily:0:pink', 'lily:1:pink', 'lily:2:pink'], rose: ['sharonrose:0', 'sharonrose:0', 'sharonrose:1'], crocus: ['crocus', 'crocus', 'crocus'], nard: ['nard', 'nard', 'nard'], purple: ['lily:0:purple', 'lily:1:purple', 'lily:2:purple'], orange: ['lily:0:orange', 'lily:1:orange', 'lily:2:orange'] };
const CELL = { wide: 26, high: 45 }, atlases = {};
function flowerAtlas(kinds) { const key = kinds.join(); if (atlases[key]) return atlases[key]; const sheet = newCanvas(CELL.wide * kinds.length * 3, CELL.high), pen = sheet.getContext('2d'); kinds.forEach((kind, row) => FLOWERS[kind].forEach((name, stageOf) => { const picture = art(name); pen.drawImage(picture, (row * 3 + stageOf) * CELL.wide + Math.floor((CELL.wide - picture.width) / 2), CELL.high - picture.height); })); return atlases[key] = texOf(sheet, { mip: false }); }
export function flowerField({ kinds = ['white'], count = fit(150, 260), wide = fit(15, 30), depth = [-5.6, -1], size = [0.27, 0.42], open = 1, grown = 1, from = CENTRE, clear = [], seed = 7 } = {}) {
  let value = seed; const dice = () => { value = Math.sin(value * 127.1 + 11.7) * 43758.5453; value -= Math.floor(value); return value; }, spots = [];
  for (let tries = 0; tries < count * 4 && spots.length < count; tries++) { const x = CENTRE + (dice() - 0.5) * wide, z = lerp(...depth, dice()), kind = Math.floor(dice() * kinds.length); if (clear.some(([left, right, back = -9, front = 9]) => x > CENTRE + left && x < CENTRE + right && z > back && z < front)) continue; spots.push([x, z, kind, dice(), lerp(...size, dice())]); }
  const far = Math.max(...spots.map(([x]) => Math.abs(x - from))), uniforms = { bloom: { value: open }, rise: { value: grown } }, shape = new T.PlaneGeometry(CELL.wide / 16, CELL.high / 16), about = new Float32Array(spots.length * 4), cells = kinds.length * 3; shape.translate(0, CELL.high / 32, 0);
  const material = new T.MeshLambertMaterial({ map: flowerAtlas(kinds), alphaTest: 0.5, side: T.DoubleSide }); material.onBeforeCompile = shader => { Object.assign(shader.uniforms, uniforms, { uTime: shared.uTime, uHero: shared.uHero }); shader.vertexShader = 'attribute vec4 about;uniform float bloom,rise,uTime;uniform vec3 uHero;\n' + shader.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>\n float wave=about.z*.62+about.y*.38,stageOf=floor(clamp((bloom*1.5-wave)*3.2,0.,2.99));vMapUv.x=(uv.x+about.x*3.+stageOf)/${cells}.;`).replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(vec3(0.,.8,.6));').replace('#include <begin_vertex>', `float upTo=clamp((rise*1.5-wave)*3.,0.,1.);vec3 transformed=position*(upTo*(1.+.2*sin(upTo*3.14159)));vec3 rooted=vec3(instanceMatrix[3]);float bend=uv.y*uv.y;transformed.x+=sin(uTime*1.3+rooted.x*.9+rooted.z*.6)*.12*bend;vec2 away=rooted.xz-uHero.xz;float pushed=max(0.,1.-length(away));transformed.x+=sign(away.x)*pushed*.9*bend;`); }; material.customProgramCacheKey = () => 'flowerfield' + cells;
  const mesh = new T.InstancedMesh(shape, material, spots.length), matrix = new T.Matrix4(); spots.sort((a, b) => a[1] - b[1]).forEach(([x, z, kind, dieRoll, big], index) => { matrix.makeScale(big, big, big).setPosition(x, groundAt(x, z) - 0.04, z); mesh.setMatrixAt(index, matrix); about.set([kind, dieRoll, Math.abs(x - from) / (far || 1), 0], index * 4); }); shape.setAttribute('about', new T.InstancedBufferAttribute(about, 4)); mesh.frustumCulled = false; stage.add(mesh);
  const move = key => (target, seconds = 3) => { const start = uniforms[key].value; return bg(tween(seconds, t => { uniforms[key].value = lerp(start, target, t); }, t => t)); };
  return { mesh, uniforms, spots, bloom: (target = 1, seconds = 3.4) => { play('chime'); return move('bloom')(target, seconds); }, grow: move('rise') };
}

// ── 香氣：飄在風裡的一道一道，帶著花瓣 ──
const SCENT = { myrrh: ['#ffc870', '#f0964c'], nard: ['#e8a8f0', '#b080e8'], henna: ['#fff0b8', '#f8cc70'], rose: ['#ffb0b8', '#ff7888'], lily: ['#ffffff', '#d0ecff'], spice: ['#ffd070', '#f0a0d8'], wine: ['#f08898', '#c04868'], fruit: ['#ffc090', '#ff8c5c'] };
export function fragrance(kind, path, { seconds = 4, streams = 5, size = 0.07, last = 1.5 } = {}) { // 一縷一縷，不是一條直直的光
  const [bright, soft] = SCENT[kind]; play('breath'); for (let stream = 0; stream < streams; stream++) later(stream * 0.16, () => { let before = 0; bg(tween(seconds, t => { for (let step = before; step < t; step += 0.05 / seconds) { if (R() < 0.3) continue; const [x, y, z] = path(step, stream * 0.7), wander = 0.09 + step * 0.16; sparks().emit({ x: x + (R() - 0.5) * wander, y: y + (R() - 0.5) * wander, z, vy: 0.1 + R() * 0.14, life: last * (0.5 + R() * 0.8), size: size * (0.55 + R() * 0.7), color: stream % 2 ? soft : bright, bright: 0.82, solid: 0.75, sw: 0.5 }); } before = t; }, t => t)); });
}
// 從一個地方飄到另一個地方：from、to 是 [x, 高, z]
export const scentTo = (kind, from, to, { seconds = 3.4, wave = 0.4, ...options } = {}) => fragrance(kind, (t, stream) => [lerp(from[0], to[0], t), lerp(from[1], to[1], t) + Math.sin(t * 7 + stream * 1.1) * wave * Math.sin(t * Math.PI) + stream * 0.09, lerp(from[2] ?? 0, to[2] ?? 0, t)], { seconds, ...options });
// 一直往上冒的香氣：.k 是濃淡
export function perfumeAt(spot, z = -0.6, { kind = 'myrrh', y = 1.4, k = 1, wide = 0.5, rate = 14 } = {}) { const x = place(spot), colours = SCENT[kind], cloud = { k }; onUpdate(dt => { if (R() < dt * rate * cloud.k) sparks().emit({ x: x + (R() - 0.5) * wide, y: y + R() * 0.2, z: z + 0.2, vx: 0.18 + R() * 0.2, vy: 0.4 + R() * 0.4, life: 2.4 + R(), size: 0.05 + R() * 0.05, color: colours[R() < 0.6 ? 0 : 1], bright: 1.15, sw: 0.7 }); }); return cloud; }
// 曠野上一道直直往上的煙，形狀如柱（3:6）：.to(多濃, 秒)
const SMOKE_FRAGMENT = `varying vec2 vAt;uniform float k,clock,seed;uniform vec3 colour;${NOISE}void main(){vec2 p=(floor(vAt*vec2(30.,120.))+.5)/vec2(30.,120.);float across=p.x*2.-1.,up=p.y;if(up>k*1.05)discard;float drift=(vn(vec2(seed+up*2.4,clock*.35))-.5)*(.12+up*.5),wide=.2+up*.34;float d=abs(across-drift)/wide;float curl=vn(vec2(p.x*7.+seed,up*13.-clock*1.5))*.6+vn(vec2(p.x*15.,up*27.-clock*2.6))*.4;float thick=(1.-d)*1.25+(curl-.5)*1.15-up*.34;if(thick<.16)discard;vec3 c=colour*(.72+.34*smoothstep(.2,.95,thick+(curl-.5)*.3));float a=thick>.66?.86:thick>.4?.62:.34;gl_FragColor=vec4(c,a*(1.-smoothstep(.72,1.,up))*smoothstep(0.,.05,up));}`;
export function incenseColumn(spot, z = -8, { wide = fit(2.6, 3), high = fit(10.5, 7.6), y = 0.8, colour = '#f4e4cc' } = {}) { const uniforms = { k: { value: 0 }, clock: { value: R() * 9 }, seed: { value: R() * 30 }, colour: { value: new T.Color(colour) } }, mesh = new T.Mesh(new T.PlaneGeometry(wide, high), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: SMOKE_FRAGMENT })); mesh.position.set(place(spot), y + high / 2, z); mesh.renderOrder = 3; stage.add(mesh); onUpdate(dt => { uniforms.clock.value += dt; }); return { mesh, to(value, seconds = 3) { const from = uniforms.k.value; return bg(tween(seconds, t => { uniforms.k.value = lerp(from, value, t); }, t => t)); } }; }
// 花瓣雨
export const petalFall = (colours = ['#ffffff', '#ffd0dc', '#fff0f4'], count = fit(50, 90)) => petals(count, CENTRE, fit(12, 24), colours);

// ── 羚羊 ──：.leap([[x, z, 高], …]) 一跳一跳過去、.graze() 低頭吃草、.stand()
export function gazelle(spot, z = -1, { scale = 0.62, flip = false, pose = 0, y, hidden = false } = {}) {
  const deer = new Actor('gazelle:' + pose, place(spot), z, { scale, sink: 0.02, ...(y === undefined ? {} : { y }), ...(hidden ? { birth: 0.001 } : {}) }); const turn = left => { deer.flip = left; deer.u.uFlip.value = left ? 1 : 0; }; turn(flip); let next = 1 + R() * 2; deer.calm = true;
  onUpdate(dt => { if (!deer.calm) return; next -= dt; if (next > 0) return; const low = deer.name === 'gazelle:4'; deer.setArt(low ? 'gazelle:0' : 'gazelle:4'); next = low ? 1.4 + R() * 2 : 2 + R() * 2.4; });
  deer.stand = (left = deer.flip) => { deer.calm = false; turn(left); deer.setArt('gazelle:0'); }; deer.graze = () => { deer.calm = true; };
  deer.leap = async (points, { seconds = 0.72, high = 1.2, rest = 0.08 } = {}) => { deer.calm = false; for (const [x, depth = deer.p.z, floor] of points) { const from = { x: deer.p.x, y: deer.p.y, z: deer.p.z }, ground = floor ?? groundAt(x, depth), far = Math.abs(x - from.x), life = seconds * (0.7 + Math.min(1.4, far / 4) * 0.4); turn(x < from.x); play('step'); await tween(life, t => { deer.p.set(lerp(from.x, x, t), lerp(from.y, ground, t) + Math.sin(t * Math.PI) * high * (0.6 + far * 0.12), lerp(from.z, depth, t)); deer.setArt('gazelle:' + (t < 0.24 ? 1 : t < 0.7 ? 2 : 3)); }, t => t); deer.setArt('gazelle:0'); if (rest) await wait(rest); } }; return deer;
}

// ── 山羊群臥在基列山旁，好像頭髮（4:1）：一隻一隻排成彎彎的線，從山頂流下來 ──
export function flowingGoats(spot, z = -7, { scale = fit(0.9, 1.15), strands = fit(9, 12), each = 15, seconds = 4.4 } = {}) {
  const x = place(spot), hill = new Actor('spicehill:3', x, z, { y: 0.3, scale, sink: 0, shadow: false }), unit = scale / 16, top = 0.3 + 112 * unit; hill.mat.color.set('#ece4c4'); hill.u.uLit.value = 0.14;
  const goats = Array.from({ length: strands * each }, (_, index) => { const strand = index % strands, goat = new Actor('tinygoat:' + (index * 7 % 5), x, z + 0.1 + index / each * 0.004, { y: top, scale: scale * 0.4, sink: 0, shadow: false, birth: 0.001 }); goat.lane = (strand + 0.5) / strands * 2 - 1; goat.rank = Math.floor(index / strands); return goat; }), spotOf = (lane, t) => [x + lane * (10 + t * 96) * unit + Math.sin(t * 9 + lane * 1.6) * 5 * unit, top - (t * 92 + lane * lane * t * 18) * unit];
  return { hill, goats, flow() { play('sheep'); goats.forEach(goat => { const target = 0.03 + (each - 1 - goat.rank + (goat.lane * 7.13 + 9) % 1) / each * 0.95; later((each - 1 - (each - 1 - goat.rank)) * seconds / each * 0.5 + R() * 0.2, () => { goat.u.uBirth.value = 1; goat.flip = goat.lane < 0; goat.u.uFlip.value = goat.flip ? 1 : 0; bg(tween(seconds * (0.3 + target * 0.7), t => { const [gx, gy] = spotOf(goat.lane, target * t); goat.p.x = gx; goat.p.y = gy + Math.abs(Math.sin(t * 40)) * 0.05; })); }); }); }, rest() { goats.forEach(goat => { goat.mesh.scale.y = 0.78; }); } };
}

// ── 關鎖的園（4:12）：兩邊是牆，中間是門。.open() 打開 ──
export function walledGarden(spot = 0, z = -2.6, { scale = fit(0.62, 0.8), open = false } = {}) {
  const x = place(spot), gate = new Actor('gardengate:' + (open ? 1 : 0), x, z + 0.06, { scale }), walls = []; for (const side of [-1, 1]) for (let index = 0; index < fit(1, 2); index++) { const wall = new Actor('gardenwall:' + (1 + index + (side > 0 ? 2 : 0)), x + side * (gate.w * 0.43 + (index + 0.5) * 11 * scale), z, { scale }); walls.push(wall); }
  const light = { k: open ? 1 : 0 }; glow(x, 2.4, z + 1.4, () => light.k, { c: '#e8ffb8', dist: 8, k: 4 }); return { x, gate, walls, light, open(seconds = 1.2) { play('creak'); later(0.35, () => { gate.setArt('gardengate:1'); gate.u.uLit.value = 0.06; play('light'); glint(x, 2, z + 0.5, '#f4ffc0', 50); }); bg(tween(seconds, t => { light.k = t; })); }, shut() { play('thud'); gate.setArt('gardengate:0'); gate.u.uLit.value = 0; light.k = 0; } };
}

// ── 華轎（3:7–10）：轎子和抬轎的人一起走。.go(往前多遠, 秒)、.part() 拉開帳子 ──
export function bridalLitter(spot, z = -1.2, { scale = fit(0.62, 0.76), closed = true, lift = 0.62 } = {}) {
  const x = place(spot), half = 73 / 16 * scale, chair = new Actor('bridallitter:' + (closed ? 1 : 0), x, z, { y: 0.75 + lift, scale, sink: 0 }), bearers = people([[-half, 0.24, 'clay'], [-half + 0.9, -0.34, 'ochre'], [half - 0.9, 0.24, 'ochre'], [half, -0.34, 'clay']].map(([dx, dz, garb], index) => [index % 2 ? 'youth' : 'man', x + dx, z + dz, garb, 1])), state = { walking: false }; bearers.forEach(man => { man.home = man.p.x - x; man.face('side'); });
  onUpdate(() => { chair.p.y = 0.75 + lift + (state.walking ? Math.abs(Math.sin(G.time * 5)) * 0.06 : 0); bearers.forEach(man => { if (state.walking) { man.p.x = chair.p.x + man.home; man.a.anim = true; } }); });
  return { chair, bearers, state, go(distance, seconds = 5) { const from = chair.p.x; state.walking = true; bearers.forEach(man => { man.rest = ['side', distance < 0]; man.to = { x: man.p.x + distance * 3, z: man.p.z }; man.sp = 0.001; }); return bg(tween(seconds, t => { chair.p.x = from + distance * t; }, t => t).then(() => { state.walking = false; bearers.forEach(man => { man.to = null; man.p.x = chair.p.x + man.home; man.face('side', distance < 0); }); })); }, part() { play('wind'); chair.setArt('bridallitter:0'); glint(chair.p.x, chair.p.y + 2, z + 0.3, '#ffe2a0', 40); } };
}

// ── 愛情的火焰（8:6–7）：.to(多亮, 秒)；大水打過來，只會矮一下，又站起來 ──
const FLAME_FRAGMENT = `varying vec2 vAt;uniform float k,clock,press;${NOISE}void main(){vec2 cell=floor(vAt*vec2(56.,84.));vec2 p=(cell+.5)/vec2(56.,84.);p.x=p.x*2.-1.;float high=mix(1.,.56,press);float y=p.y/high;if(y>1.)discard;float bend=(vn(vec2(y*3.2,clock*1.7))-.5)*.5*y;float body=.56*pow(1.-y,.72)*smoothstep(-.06,.2,y)+.02;body*=1.+(vn(vec2(p.x*2.4+3.,y*5.-clock*3.4))-.5)*.86*(.3+y);float d=abs(p.x-bend)/max(.001,body);float tongue=vn(vec2(p.x*7.,y*6.-clock*4.6));float heat=(1.-d)*1.3+(tongue-.5)*.7-y*.3;if(heat<.08)discard;vec3 c=heat>1.02?vec3(.98,.9,.62):heat>.8?vec3(.96,.7,.24):heat>.56?vec3(.9,.44,.08):heat>.34?vec3(.74,.22,.05):vec3(.44,.08,.06);gl_FragColor=vec4(c*.82,k*(heat>.18?1.:.7));}`;
export function flameOfLove(spot, z = -0.8, { wide = fit(2.6, 3.2), high = fit(4.2, 4.6), y = 0.9, k = 0 } = {}) {
  const x = place(spot), uniforms = { k: { value: k }, clock: { value: 0 }, press: { value: 0 } }, mesh = new T.Mesh(new T.PlaneGeometry(wide, high), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: FLAME_FRAGMENT })), flame = { x, k, press: 0, mesh, size: 1 }; mesh.renderOrder = 8; stage.add(mesh); glow(x, y + 1.6, z + 1.5, () => flame.k * (0.9 + Math.sin(G.time * 9) * 0.08), { c: '#ffa040', dist: 18, k: 15 });
  onUpdate(dt => { uniforms.clock.value += dt; uniforms.k.value = Math.min(1, flame.k * 1.4); uniforms.press.value = flame.press; mesh.visible = flame.k > 0.02; const now = flame.size * (0.35 + 0.65 * Math.min(1, flame.k)); mesh.scale.set(now, now, 1); mesh.position.set(x, y + high * now / 2, z); if (R() < dt * 26 * flame.k) sparks().emit({ x: x + (R() - 0.5) * wide * 0.5, y: y + R() * high * 0.6 * now, z: z + 0.2, vx: (R() - 0.5) * 0.6, vy: 1.2 + R() * 1.6, life: 1.4, size: 0.05 + R() * 0.05, color: R() < 0.5 ? '#ffd070' : '#ff9048', bright: 1.6, sw: 0.8 }); });
  flame.to = (value, seconds = 1.6) => { const from = flame.k; if (value > from) play('fire'); return bg(tween(seconds, t => { flame.k = lerp(from, value, t); })); }; flame.duck = (amount = 1, seconds = 1.8) => bg(tween(seconds, t => { flame.press = Math.sin(t * Math.PI) * amount; })); flame.grow = (value, seconds = 2) => { const from = flame.size; return bg(tween(seconds, t => { flame.size = lerp(from, value, ease(t)); })); }; return flame;
}

// 耶路撒冷的眾女子：每一章都是同樣的幾個人
const DAUGHTERS = [['woman', 'sun', 1], ['wife', 'lilac', 1], ['maid', 'moss', 0.94], ['girl', 'teal', 0.86], ['princess', 'ochre', 1], ['keziah', 'plum', 0.96]];
export const daughters = (spots, { z = -1.1, deep = 0.3 } = {}) => folk(...spots.map((spot, index) => { const [kind, garb, size] = DAUGHTERS[index % DAUGHTERS.length]; return [kind, spot, z - index % 2 * deep, garb, size]; }));
// 兩個人：.sitBy() 靠著坐在一起、.walk(到哪裡) 牽著手走
export const sitTogether = (one, other, x, z = -0.5) => { one.p.x = x - 0.44; other.p.x = x + 0.44; one.p.z = other.p.z = z; one.to = other.to = null; one.face('sit'); other.face('sit', true); };
export const handInHand = (one, other, x, { z = -0.6, speed = 1.7, gap = 0.72 } = {}) => { const left = x < one.p.x; [one, other].forEach((person, index) => { person.sp = speed; person.rest = ['side', left]; bg(person.go(x + (left ? -1 : 1) * (index ? -gap : 0), z - index * 0.12)); }); };
// 高處的一群人或羊：站在指定的高度
export const standOn = (person, height) => heightOf(person, height);

// ── 花環（每章最後）：八種花，一章開一朵 ──
export function wreath(chapter = S.ch?.num || 1, { wide = fit(8.8, 16.4), top = fit(8.9, 6.7), sag = fit(1.5, 1.8), z = -3.2, scale = fit(0.5, 0.72), total = 8, x = CENTRE } = {}) {
  const spotOf = t => [x - wide / 2 + t * wide, top - Math.sin(t * Math.PI) * sag], tilt = t => Math.atan2(-Math.cos(t * Math.PI) * Math.PI * sag, wide), leafCount = fit(26, 34);
  const leaves = Array.from({ length: leafCount }, (_, index) => { const t = (index + 0.5) / leafCount, [px, py] = spotOf(t), leaf = new Actor('wreathleaf:' + index % 3, px, z, { y: py - 7 / 16 * scale, scale: scale * 0.9, sink: 0, shadow: false, birth: 0.001 }); leaf.mesh.rotation.z = tilt(t); leaf.u.uLit.value = 0.16; later(index * 0.025, () => bg(leaf.birth(0.5))); return leaf; });
  const flowers = Array.from({ length: total }, (_, index) => { const [px, py] = spotOf((index + 0.5) / total), flower = new Actor(`wreathflower:${index}:${index + 1 < chapter ? 'lit' : 'dim'}`, px, z + 0.12, { y: py - 15 / 16 * scale, scale, sink: 0, shadow: false, birth: 0.001 }); flower.u.uLit.value = index + 1 < chapter ? 0.3 : 0.1; later(0.3 + index * 0.07, () => bg(flower.birth(0.6))); return flower; });
  later(1.5, () => { const flower = flowers[chapter - 1]; if (!flower) return; flower.setArt(`wreathflower:${chapter - 1}:lit`); flower.u.uLit.value = 0.42; glint(flower.p.x, flower.p.y + 0.5, z + 0.4, '#fff0c0', 46); play('chime'); bg(tween(1, t => { const k = 0.4 + 0.6 * ease(t) + Math.sin(t * Math.PI) * 0.5; flower.mesh.scale.set(k, k, 1); })); });
  // 八朵都開了：花環從天上落下來，圍成一圈
  const gather = (cx, cy, { radius = 1.3, seconds = 3, depth = -0.2 } = {}) => { play('light'); const pieces = [...leaves, ...flowers], from = pieces.map(piece => [piece.p.x, piece.p.y, piece.p.z, piece.mesh.rotation.z]); return bg(tween(seconds, t => { const s = ease(t); pieces.forEach((piece, index) => { const isLeaf = index < leaves.length, share = isLeaf ? index / leaves.length : (index - leaves.length + 0.5) / total, angle = Math.PI * (1.5 - share * 2), [fx, fy, fz, fr] = from[index], half = isLeaf ? 7 / 16 * scale : 15 / 16 * scale; piece.p.set(lerp(fx, cx + Math.cos(angle) * radius, s), lerp(fy, cy + Math.sin(angle) * radius * 0.9 - half * (isLeaf ? 1 : 0.6), s) + Math.sin(s * Math.PI) * 0.6, lerp(fz, depth + (isLeaf ? 0 : 0.08), s)); piece.mesh.rotation.z = lerp(fr, isLeaf ? angle - Math.PI / 2 : 0, s); const k = lerp(1, isLeaf ? 0.8 : 0.6, s); piece.mesh.scale.set(k, k, 1); }); })); };
  return { leaves, flowers, gather };
}
export { rainbow } from './world.js';
