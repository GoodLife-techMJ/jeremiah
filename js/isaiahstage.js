// 以賽亞書的舞臺：每章多一片葉子的樹、撒拉弗、飄著的大旗、把刀打成犁頭、在黑暗中亮起來的光
import { leafSpot } from './isaiahthings.js';
import { Actor, G, R, T, bg, glint, glow, later, lerp, onUpdate, play, stage, tween } from './kit.js';
import { CENTRE, at, fit, sparks, thing } from './proverbstage.js';
import { groundAt } from './world.js';
import { S } from './story.js';

// 一道光彎彎地飛過去，尾巴慢慢淡掉：from、to 是 [x, y, z]
export function arcOfLight(from, to, { high = 2, seconds = 1.6, colour = '#ffe2a0', size = 0.13 } = {}) { let last = 0; return bg(tween(seconds, t => { for (let k = last; k < t; k += 0.012) sparks().emit({ x: lerp(from[0], to[0], k), y: lerp(from[1], to[1], k) + Math.sin(k * Math.PI) * high, z: lerp(from[2], to[2], k), vx: (R() - 0.5) * 0.12, vy: -0.05 - R() * 0.1, life: 0.7 + R() * 0.7, size: size * (0.6 + R() * 0.7), color: R() > 0.4 ? colour : '#fffbe4', bright: 1.8 }); last = t; }, t => t)); }

const place = spot => Array.isArray(spot) ? at(...spot) : CENTRE + spot;
const smooth = t => t * t * (3 - 2 * t);

// ── 耶西的樹（6:13、11:1）：每章最後，樹墩子上多一片葉子；六十六章長滿、開花 ──
export function lightTree(chapter = S.ch?.num || 1, { spot = [1.4, 2.4], z = -4.6, scale = fit(0.62, 0.78), y } = {}) {
  const size = scale * lerp(1.4, 1, Math.min(1, chapter / 40)), x = place(spot), base = y ?? groundAt(x, z), tree = new Actor('jessetree:' + (chapter - 1), x, z, { y: base, scale: size, sink: y === undefined ? 0.1 : 0, shadow: false, birth: 0.001 }), [dx, up] = leafSpot(chapter), leaf = [x + dx * size, base + up * size, z + 0.2];
  tree.u.uLit.value = 0.14; play('rise'); bg(tree.birth(1.4)); tree.leaf = leaf;
  later(1.3, () => { play('light'); arcOfLight([x - fit(3.4, 6.4), base + fit(8.4, 6.6), z + 0.4], leaf, { high: 0.6, seconds: 1.4 }); });
  later(2.8, () => { tree.setArt('jessetree:' + chapter); play('chime'); glint(...leaf, '#ffe48c', chapter === 66 ? 90 : 42); bg(tween(1, t => { tree.u.uLit.value = 0.14 + Math.sin(t * Math.PI) * 0.34; })); });
  return tree;
}

// ── 撒拉弗：六個翅膀的光，停在半空，翅膀一拍一拍。.go(第幾個, [x, y, z], 秒)、.sing() 一起亮一下 ──
export function seraphim(spots, { scale = fit(0.62, 0.74), beat = 0.55 } = {}) {
  const group = spots.map(([spot, y, z = -3], index) => { const being = new Actor('seraph:0', place(spot), z, { y, scale, sink: 0, shadow: false, birth: 0.001 }); being.u.uLit.value = 0.3; being.high = y; being.phase = index * 1.3; return being; }); let clock = 0;
  onUpdate(dt => { clock += dt; group.forEach(being => { const wave = Math.sin(clock * 2 * Math.PI / beat / 2 + being.phase); const pose = wave > 0 ? 1 : 0; if (pose !== being.beat) { being.beat = pose; being.setArt('seraph:' + pose); } being.p.y = being.high + Math.sin(clock * 1.5 + being.phase) * 0.14; }); });
  group.appear = (seconds = 1.6) => group.forEach((being, index) => later(index * 0.25, () => { bg(being.birth(seconds)); glint(being.p.x, being.p.y + 2, being.p.z + 0.3, '#fff0c0', 30); }));
  group.sing = (power = 0.5) => group.forEach((being, index) => later(index * 0.18, () => { bg(tween(1.4, t => { being.u.uLit.value = 0.3 + Math.sin(t * Math.PI) * power; })); glint(being.p.x, being.p.y + 2.4, being.p.z + 0.3, '#ffe8a8', 22); }));
  group.go = (index, [x, y, z], seconds = 1.6) => { const being = group[index], from = [being.p.x, being.high, being.p.z]; return bg(tween(seconds, t => { const k = smooth(t); being.p.x = lerp(from[0], x, k); being.high = lerp(from[1], y, k); being.p.z = lerp(from[2], z, k); })); };
  return group;
}

// ── 大旗：插在高處，一直在飄。.raise() 從地上立起來 ──
export function signalFlag(spot, z = -2.4, { scale = fit(0.62, 0.74), y, hidden = false } = {}) {
  const flag = thing('signalflag:0', spot, z, { scale, hidden, ...(y === undefined ? {} : { y }) }); let clock = 0; onUpdate(dt => { clock += dt; const pose = Math.floor(clock * 2.4) % 2; if (pose !== flag.pose) { flag.pose = pose; flag.setArt('signalflag:' + pose); } });
  flag.raise = (seconds = 1.4) => { play('rise'); play('horn'); bg(flag.birth(seconds)); later(seconds * 0.7, () => glint(flag.p.x + 1.4 * scale, flag.p.y + 7.6 * scale, z + 0.2, '#ffe2a0', 40)); return flag; }; return flag;
}

// ── 把刀打成犁頭（2:4）：打幾下，火星飛起來，就變成另一樣東西 ──
export function beatInto(from, to, spot, z = -0.4, { scale = [0.62, 0.62], y = 1, times = 3, gap = 0.42 } = {}) {
  const item = thing(from, spot, z, { scale: scale[0], y }); item.strike = () => { for (let i = 0; i < times; i++) later(i * gap, () => { play('clang'); sparks().burst(16, (_, r) => ({ x: item.p.x + (r() - 0.5) * 0.5, y: y + 0.5, z: z + 0.2, vx: (r() - 0.5) * 3, vy: 1.4 + r() * 2.4, vz: r(), g: 7, life: 0.5 + r() * 0.4, size: 0.05 + r() * 0.06, color: r() > 0.5 ? '#ffd070' : '#ff9040', bright: 2 })); }); later(times * gap, () => { item.setArt(to); item.mesh.scale.set(scale[1] / scale[0], scale[1] / scale[0], 1); play('chime'); glint(item.p.x, y + 0.8, z + 0.2, '#ffe2a0', 30); }); return item; }; return item;
}

// ── 在黑暗中亮起來的大光（9:2、60:1）：從地平線升上來的一片光。.to(0–1, 秒) ──
export function greatLight(x = CENTRE, { z = -13, wide = fit(16, 34), high = fit(15, 12), y = 0, colour = '#ffe0a0', core = '#fffbe4' } = {}) {
  const uniforms = { power: { value: 0 }, uTime: { value: 0 }, tint: { value: new T.Color(colour) }, core: { value: new T.Color(core) } }, sheet = new T.Mesh(new T.PlaneGeometry(wide, high), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec2 vAt;void main(){vAt=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float power,uTime;uniform vec3 tint,core;varying vec2 vAt;void main(){vec2 p=vec2((vAt.x-.5)*2.,vAt.y);p=floor(p*vec2(80.,60.))/vec2(80.,60.);float far=length(p*vec2(1.,1.15));float angle=atan(p.y+.02,p.x);float rays=.72+.28*sin(angle*22.+sin(uTime*.4)*.8);float glow=smoothstep(1.,.0,far/max(.05,power*1.05));float heart=smoothstep(.42,.0,far/max(.05,power));float level=floor((glow*glow*rays+heart*.7)*9.)/9.;gl_FragColor=vec4(mix(tint,core,heart)*level*.85,level*power);}' }));
  sheet.position.set(x, y + high / 2, z); sheet.renderOrder = 1; stage.add(sheet); onUpdate(dt => { uniforms.uTime.value += dt; }); const lamp = glow(x, 3.4, -2.6, () => uniforms.power.value, { c: colour, dist: 24, k: 16 }); void lamp;
  return { sheet, to: (value, seconds = 3) => { const from = uniforms.power.value; return bg(tween(seconds, t => { uniforms.power.value = lerp(from, value, smooth(t)); })); } };
}

// 一點一點飛起來的光（禱告、歌聲、盼望）
export function lightsRise(spot, { count = 40, wide = 3, z = -0.6, seconds = 3, colour = '#ffe6a0' } = {}) { const x = place(spot); for (let i = 0; i < count; i++) later(R() * seconds, () => sparks().emit({ x: x + (R() - 0.5) * wide, y: 1 + R() * 0.8, z: z + (R() - 0.5), vx: (R() - 0.5) * 0.3, vy: 0.9 + R() * 0.9, life: 2.6 + R(), size: 0.06 + R() * 0.07, color: R() > 0.3 ? colour : '#ffffff', bright: 1.5, sw: 0.7 })); }
void G;
// ── 垂下來的衣裳（6:1）：只看見一大幅發亮的布從很高的地方垂下，鋪滿聖殿；上面是光，不畫別的 ──
export function robeOfLight(x = CENTRE, { z = -3.9, wide = fit(9, 17), high = fit(15, 11), y = 0.75 } = {}) {
  const uniforms = { shown: { value: 0 }, uTime: { value: 0 } }, cloth = new T.Mesh(new T.PlaneGeometry(wide, high), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float shown,uTime;varying vec2 vAt;void main(){vec2 p=floor(vAt*vec2(136.,88.))/vec2(136.,88.);float side=(p.x-.5)*2.;float spread=mix(.34,1.,pow(1.-p.y,1.6));if(abs(side)>spread)discard;float fold=sin(side/spread*19.+sin(p.y*5.+uTime*.5)*.7);float level=floor((fold*.5+.5)*4.)/4.;vec3 c=mix(vec3(.86,.62,.30),vec3(1.,.95,.78),level);c=mix(c,vec3(1.,.98,.9),smoothstep(.45,1.,p.y));float hem=step(p.y,.045)*step(.02,p.y);c=mix(c,vec3(.96,.72,.24),hem);float edge=smoothstep(1.,.86,abs(side)/spread);float come=smoothstep(0.,.12,p.y-(1.-shown*1.14));float a=come*(.5+.36*level)*mix(.65,1.,edge)*mix(1.,.55,smoothstep(.6,1.,p.y));if(a<.04)discard;gl_FragColor=vec4(c,a);}' }));
  cloth.position.set(x, y + high / 2, z); cloth.renderOrder = 2; stage.add(cloth); onUpdate(dt => { uniforms.uTime.value += dt; }); glow(x, 6, -1.4, () => uniforms.shown.value, { c: '#ffe8b8', dist: 22, k: 18 });
  return { cloth, fall: (seconds = 5) => bg(tween(seconds, t => { uniforms.shown.value = smooth(t); })), fade: (seconds = 2) => { const from = uniforms.shown.value; return bg(tween(seconds, t => { uniforms.shown.value = from * (1 - t); })); } };
}

// ── 殿的山：.shine() 整座亮起來，金色的光從山頂照下來 ──
export function holyMount(spot = [2.6, 4.6], z = -9, { scale = fit(0.78, 0.98), y = -0.4 } = {}) {
  const mount = new Actor('zionmount:0', place(spot), z, { y, scale, sink: 0, shadow: false }); mount.top = y + (178 - 50) / 16 * scale; const light = greatLight(mount.p.x, { z: z - 1.4, wide: fit(14, 24), high: fit(14, 11), y: mount.top - 3 }); mount.light = light;
  mount.shine = (seconds = 4, power = 0.9) => { play('light'); light.to(power, seconds); later(seconds * 0.4, () => { mount.setArt('zionmount:1'); mount.u.uLit.value = 0.1; glint(mount.p.x, mount.top + 1, z + 0.4, '#fff0b0', 60); }); return mount; }; return mount;
}
// 一群蝙蝠從洞裡飛出來
export function batsFly(count = 7, { from = [6, 11], to = [-6, -12], y = 4, z = -2.4 } = {}) { for (let i = 0; i < count; i++) { const bat = new Actor('bat', place(from), z - R(), { y: y + R() * 2, scale: 0.34, sink: 0, shadow: false }), base = bat.p.y, start = bat.p.x, end = place(to); bat.mesh.visible = false; later(i * 0.22, () => { bat.mesh.visible = true; bg(tween(3 + R(), t => { bat.p.x = lerp(start, end, t); bat.p.y = base + Math.sin(t * 16 + i) * 0.4; bat.mesh.scale.y = 0.8 + Math.sin(t * 60) * 0.3; }, t => t).then(() => bat.remove())); }); } }
