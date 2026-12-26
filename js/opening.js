// 開場畫面：窯匠的家，轉輪上的器皿做壞了，書名也是一塊一塊歪掉的濕泥。點一下，轉輪轉起來，泥都捲回輪子上，再升上來，排得整整齊齊，燒成發亮的陶（18:4）。章節清單出現時，書名移到旁邊
import { T, rig, camera, view, tween, tweenEnv, bg, onUpdate, lerp, flash, abortAll } from './engine.js';
import { refs, shared, stage, texOf } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { art, newCanvas } from './art.js';
import { glint, glow, later } from './kit.js';
import { cast } from './actors.js';
import { letterDots } from './ashheap.js';
import { CENTRE, sparks } from './proverbstage.js';
import { pottersHouse } from './jeremiahstage.js';

const TITLE = BOOK.name, MIDDLE = CENTRE; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ═════════ 重新做過的書名 ═════════
const CELL = 20;
// 一個點一塊泥。.remake(秒)：先捲回轉輪上，再升上來排整齊；.bake(秒)：從左邊燒到右邊。wheel 是轉輪在書名座標裡的位置
function titleInClay(text) {
  const { dots, width, height } = letterDots([text]), sheet = newCanvas(CELL * 2, CELL), pen = sheet.getContext('2d'); [0, 1].forEach(fired => pen.drawImage(art('titleclay:' + fired), fired * CELL + 1, 1));
  const uniforms = { made: { value: 0 }, baked: { value: 0 }, wheel: { value: new T.Vector3(0, -20, 0) }, uTime: shared.uTime }, shape = new T.PlaneGeometry(1.52, 1.52), about = new Float32Array(dots.length * 2);
  const material = new T.ShaderMaterial({ uniforms: { ...uniforms, sheet: { value: texOf(sheet, { mip: false }) } }, vertexShader: `attribute vec2 about;uniform float made,baked,uTime;uniform vec3 wheel;varying vec2 vAt;varying float vBaked,vSeed;
    void main(){vSeed=about.y;vAt=uv;vec3 home=instanceMatrix[3].xyz;vBaked=clamp((baked*1.55-about.x)*4.-.5+(vSeed-.5)*.8,0.,1.);
      float slump=sin(home.x*.33+.6)*.62+sin(home.x*.13+home.y*.4)*.5;vec3 crooked=home+vec3(sin(home.y*.62+home.x*.11)*.62+(vSeed-.5)*.42,-abs(slump)*.8+(fract(vSeed*7.3)-.5)*.42,0.);crooked.y+=sin(uTime*1.1+vSeed*6.3)*.05;
      float fall=smoothstep(0.,1.,clamp(made*3.-vSeed*.35,0.,1.)),rise=smoothstep(0.,1.,clamp((made-.46-about.x*.16)*3.2,0.,1.)),turn=vSeed*6.283+made*24.;
      vec3 lump=wheel+vec3(cos(turn)*.9,(fract(vSeed*3.7)-.5)*1.4,sin(turn)*.4),at=mix(crooked,lump,fall);at.xy+=vec2(cos(turn),sin(turn)*.3)*sin(fall*3.14159)*4.5;
      if(rise>0.){at=mix(lump,home,rise);at.xy+=vec2(cos(turn),sin(turn)*.3)*sin(rise*3.14159)*3.6;}
      float size=(1.-.3*fall*(1.-rise))*(1.+.16*sin(vBaked*3.14159));gl_Position=projectionMatrix*modelViewMatrix*vec4(at+position*size,1.);}`,
    fragmentShader: `uniform sampler2D sheet;uniform float uTime;varying vec2 vAt;varying float vBaked,vSeed;
    void main(){vec4 wet=texture2D(sheet,vec2(vAt.x*.5,vAt.y)),fired=texture2D(sheet,vec2(vAt.x*.5+.5,vAt.y));if(max(wet.a,fired.a)<.5)discard;
      float beat=.94+.06*sin(uTime*1.6+vSeed*30.);vec3 c=mix(wet.rgb*1.06,fired.rgb*beat*1.3,vBaked)+vec3(1.,.62,.24)*sin(vBaked*3.14159)*.55;gl_FragColor=vec4(c,1.);}` });
  const blocks = new T.InstancedMesh(shape, material, dots.length), place = new T.Object3D(), group = new T.Group(); dots.forEach(([dx, dy], index) => { place.position.set(dx, dy, 0); place.updateMatrix(); blocks.setMatrixAt(index, place.matrix); about.set([(dx + width / 2) / width, (index * 0.618) % 1], index * 2); }); shape.setAttribute('about', new T.InstancedBufferAttribute(about, 2)); blocks.frustumCulled = false; blocks.renderOrder = 3; group.add(blocks); stage.add(group);
  const run = key => seconds => bg(tween(seconds, t => { uniforms[key].value = t; }, t => t)); return { group, dots, width, height, uniforms, remake: run('made'), bake: run('baked') };
}
// 書名後面一片很暗的影子，架子和牆上的磚退到後面，字才看得清楚
function darkCorner(z, low) {
  const uniforms = { uTime: shared.uTime, thick: { value: 0.88 }, low: { value: low } }, cloth = new T.Mesh(new T.PlaneGeometry(60, 30), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float uTime,thick,low;varying vec2 vAt;void main(){vec2 p=floor(vAt*8.)/8.;float drift=sin(p.x*.7+uTime*.2+sin(p.y*.9-uTime*.13)*1.6)*.5+.5;float a=smoothstep(low-1.6,low+1.6,p.y+15.+drift*.7)*thick*(.9+.1*drift);gl_FragColor=vec4(mix(vec3(.040,.024,.020),vec3(.090,.050,.034),drift*.6),a);}' }));
  cloth.position.set(MIDDLE, 15, z); cloth.renderOrder = 2; stage.add(cloth); return uniforms;
}
const DIM = { hemiI: 0.62, keyI: 0.5, bloom: 0.16 }, WARM = { hemiI: 0.8, keyI: 0.66, bloom: 0.28 };
export function openingScene() {
  start(); const tall = view.portrait, low = view.h < 480, lift = tall ? (view.h < 680 ? 0.095 : 0) : low ? 0.17 : 0.04, FAR = -2; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  const shop = pottersHouse({ mood: 'still', clay: 2, wheel: [0, 0] }); bg(tweenEnv(DIM, 0.01)); const kiln = glow(MIDDLE, 2.4, 0.4, () => kiln.k, { c: '#ffb070', dist: 14, k: 16 }); kiln.k = 0.6;
  spawn(MIDDLE - (tall ? 2.1 : 3.8), 0.6, { bounds: [0, 22, -3, 4] }); face('side'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.6 : 3, ly: -lift });
  const potter = cast('窯匠', MIDDLE + (tall ? 1.3 : 1.7), { z: -0.7, face: 'side' }), prophet = cast('耶利米', MIDDLE - (tall ? 1.3 : 2.1), { z: -0.2, face: 'side' }); potter.a.flip = true; potter.face('glum', true);
  // 書名多大、多高：上面留給瀏海，下面不要碰到人和轉輪
  const title = titleInClay(TITLE), top = (parseFloat(getComputedStyle($('cover')).paddingTop) || 20) + (tall ? 26 : 8), bottom = spot(3.9, -0.7).py - lift * view.h, room = bottom - top, u = spot(4, FAR).u, unit = Math.min(view.w * (tall ? 0.86 : 0.56) / title.width, room * (tall ? 0.6 : 0.8) / title.height) / u; let y = 4; for (let i = 0; i < 6; i++) y += (spot(y, FAR).py - lift * view.h - (top + room * (tall ? 0.5 : 0.48))) / u; title.group.position.set(MIDDLE, y, FAR); title.group.scale.setScalar(unit); const heights = title.dots.map(([, dy]) => dy); title.group.position.y = y - (Math.min(...heights) + Math.max(...heights)) / 2 * unit;
  title.uniforms.wheel.value.set(0, (2.6 - title.group.position.y) / unit, (shop.lump.p.z + 0.3 - FAR) / unit); darkCorner(FAR - 0.24, y - title.height * unit * (tall ? 1.1 : 0.9)); const left = MIDDLE - title.width * unit / 2, halo = glow(MIDDLE, y, FAR + 2, () => halo.k, { c: '#ff9c58', dist: 18, k: 18 }); halo.k = 0;
  dawn(1.6); later(1, () => play('creak')); let working = false;
  const reveal = () => { if (working) return; working = true; potter.face('dig', true); prophet.face('side'); shop.spin(1); play('rumble'); title.remake(3.6); play('wind');
    later(0.5, () => { shop.lump.setArt('wheelclay:0'); play('pop'); }); for (let i = 0; i < 7; i++) later(0.3 + i * 0.42, () => play(i % 2 ? 'wstep' : 'dig')); later(1.7, () => play('rise'));
    later(2.7, () => { title.bake(2.4); play('fire'); bg(tweenEnv(WARM, 3)); bg(tween(2.6, t => { halo.k = t; kiln.k = 0.6 + t * 0.5; })); }); later(3.4, () => { shop.shape(3, 'chime'); shop.spin(0); potter.face('up'); });
    later(4.6, () => { setMood('light'); play('horn'); prophet.face('up'); glint(MIDDLE, y, FAR + 0.6, '#ffe2a0', 60); });
    onUpdate(dt => { const hot = title.uniforms.baked.value; if (hot > 0 && R() < dt * 16) sparks().emit({ x: left + R() * title.width * unit * Math.min(1, hot * 1.4), y: y + (R() - 0.3) * title.height * unit, z: FAR + 0.4, vx: (R() - 0.5) * 0.3, vy: 0.4 + R() * 0.6, life: 2, size: 0.04 + R() * 0.04, color: R() < 0.5 ? '#ffc070' : '#ff8a40', bright: 1.6 }); }); };
  return { reveal, enter: () => { reveal(); if (low) bg(tween(0.6, t => { for (const person of [prophet, potter]) { person.a.u.uBirth.value = Math.max(0.001, 1 - t); person.a.mesh.visible = t < 1; } })); return dock({ y: y - title.height * unit * (tall ? 0.5 : 0), z: FAR, w: title.width * unit * 1.12, h: title.height * unit * (tall ? 2.2 : 1.3) }, 1.9); } };
}
