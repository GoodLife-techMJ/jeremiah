// 耶利米書第一章：亞拿突的少年；我是年幼的；按我的口；一根杏樹枝；燒開的鍋；堅城鐵柱
import { Actor, bg, fire, glint, later, onUpdate, petals, play } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { arcOfLight, lightsRise } from './isaiahstage.js';
import { passAcross, vapour } from './undersun.js';
import { CENTRE, at, collapse, fit, folk, heart, land, role, sparks, thing, words } from './proverbstage.js';
import { breathe } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { farTown, village } from './town.js';
import { farLights, lightAt, quake } from './battle.js';

async function theBoyFromAnathoth() {
  // 亞拿突是一個小村子，從村口就看得見耶路撒冷的燈火。祭司希勒家有一個兒子，叫耶利米。那時候的王是約西亞；後來換了一個王，又換了一個王，上帝的話一直沒有停
  village({ ...SKY.dawn, place: 'upland' }, { start: CENTRE - 14, well: at(3.4, 6), mood: 'still', spacing: 5.8 }); farTown(at(-3.4, -9), -13, { scale: fit(0.4, 0.5), seed: 6 }); const father = role('希勒家', [1.7, 2.6], { pose: 'side', left: true, z: -0.8 }), boy = role('少年耶利米', [0.3, 0.2], { pose: 'side', z: -0.5, scale: 0.9 }); await arrive(CENTRE, '走進亞拿突的村子');
  await tell(1, 1, { '亞拿突城的祭司': () => { callOut(father, '希勒家', 2.4); play('step'); }, '耶利米的話': () => { boy.named(2.6); boy.face('down'); play('harp'); } });
  const kings = ['約西亞', '約雅敬', '西底家王'].map((name, index) => { const king = role(name, [-0.9 + index * 1.7, -2.4 + index * 3.4], { pose: 'down', z: -3.4, hidden: true }); return king; });
  await tell(2, 3, { '在位十三年': () => { kings[0].appear(1); kings[0].named(2.4); play('horn'); }, '約雅敬': () => { kings[0].leave(1); kings[1].appear(1); kings[1].named(2.4); skyTo('gold', 2); play('drum'); }, '西底家': () => { kings[1].leave(1); kings[2].appear(1); kings[2].named(2.4); skyTo('dusk', 3); play('low'); }, '被擄的時候': () => { kings[2].leave(1.2); passAcross([['father', 'dim'], ['mother', 'dim'], ['boy', 'dim'], ['elder', 'dim']], { speed: 2, gap: 0.8, shade: true }); play('flute'); }, '也常臨到耶利米': () => { heaven(boy.p.x, { rest: 0.4 }).pulse(4); boy.face('up'); play('light'); } }, { endHold: 2.6 }); await close();
}

async function iAmOnlyYoung() {
  // 夜裡，山坡上只有他一個人。上帝說：你還沒有出生，我就認識你了。他好緊張：可是，我還小，不會說話呀。上帝說：不要怕，我跟你在一起
  land('night', 'upland', 'still', { hill: 1.4, grass: 420, flowers: 0.2, trees: ['olive', 'fig'], stars: 1.6 }); const boy = role('少年耶利米', [0.8, 1.2], { pose: 'sit', scale: 0.9 }), light = heaven(at(0.8, 1.2), { rest: 0.4 }), cities = farLights(60); await arrive(CENTRE, '走上夜裡的山坡');
  await tell(4, 5, { '臨到我說': () => { light.pulse(5); boy.face('up'); play('light'); }, '我已曉得你': () => { heart(boy, { power: 1.2 }).beat(); play('heart'); }, '分別你為聖': 'chime', '列國的先知': () => { for (let i = 0; i < 34; i++) lightAt(cities, at(-4, -11) + i / 33 * fit(9, 24), -12 - i % 5, { size: 1.1, lift: 0.6 + i % 3 * 0.3, delay: i * 0.05 }); play('star'); } });
  await tell(6, 8, { '我不知怎樣說': () => { boy.face('glum'); play('breath'); }, '因為我是年幼的': 'flute', '你不要說': () => { light.pulse(6); play('light'); }, '你都要去': () => { boy.face('down'); play('step'); }, '你不要懼怕': () => { boy.face('up'); heart(boy, { power: 1.4 }).beat(); play('harp'); }, '我與你同在': () => { lightsRise([0.8, 1.2], { count: 40, wide: 2 }); play('chime'); } }, { endHold: 3 }); await close();
}

async function heTouchedMyMouth() {
  // 一點光輕輕地停在他的嘴唇上：我已經把話放在你的嘴裡了。有些牆要拆掉，有些房子要重新蓋，有些種子要種下去
  land('dawn', 'highland', 'hold', { hill: 1.6, grass: 340, flowers: 0.1, trees: ['olive', 'stump'] }); const boy = role('少年耶利米', [-0.6, -1.4], { pose: 'up', scale: 0.9 }), wall = new Actor('ruin:2', at(1.8, 2.6), -2.4, { scale: fit(0.6, 0.76) }), house = new Actor('house:2', at(3.2, 5.4), -2.8, { scale: fit(0.6, 0.7), birth: 0.001 }), sapling = new Actor('tree:fig:1', at(1.2, 1.6), -0.9, { scale: fit(0.4, 0.5), birth: 0.001 }); await arrive(CENTRE, '走到少年身旁');
  await tell(9, 10, { '伸手按我的口': () => { heaven(boy.p.x, { rest: 0.6 }).pulse(5); arcOfLight([boy.p.x + 1.6, 7, -0.6], [boy.p.x + 0.1, 1.9, -0.3], { high: 0.4, seconds: 1.4 }); later(1.4, () => { glint(boy.p.x + 0.1, 1.9, 0, '#ffe8a0', 50); play('chime'); }); }, '我已將當說的話': () => { boy.face('side'); lightsRise([-0.6, -1.4], { count: 24, wide: 0.8 }); play('harp'); }, '在列邦列國之上': 'horn', '拔出': () => { quake(0.16); collapse(wall, 1.2, 0.3); }, '傾覆': 'crash', '又要建立': () => { bg(house.birth(1.4)); play('rise'); glint(house.p.x, 2.6, -2.4, '#ffe2a0', 40); }, '栽植': () => { bg(sapling.birth(1.6)); play('chime'); boy.face('down'); } }, { endHold: 3 }); await close();
}

async function anAlmondBranch() {
  // 冬天還沒走，山上的樹都還光光的。只有一棵樹醒了，枝頭有一點點粉紅色。上帝問：你看見什麼？我看見一根杏樹枝。上帝說：對了，我也一直醒著，看著我說過的話，直到它成就
  land('mist', 'snowland', 'still', { hill: 1.2, grass: 120, flowers: 0, trees: ['stump', 'stump'] }); const tree = new Actor('almondtree:0', at(3, 5), -2.6, { scale: fit(0.84, 1.06) }), branch = thing('almondtwig:0', [1.4, 1.8], -0.8, { scale: fit(0.62, 0.78), y: 1.7 }), boy = role('少年耶利米', [-0.7, -1.6], { pose: 'side', scale: 0.9 }); breathe(branch, 0.05); await arrive(CENTRE, '走到一棵光光的樹前面');
  await tell(11, 12, { '你看見甚麼': () => { heaven(branch.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '一根杏樹枝': () => { boy.face('up'); glint(branch.p.x, 3, -0.5, '#ffd0dc', 40); play('star'); }, '你看得不錯': () => { heart(boy, { power: 1 }).beat(); play('heart'); }, '因為我留意': () => { branch.setArt('almondtwig:1'); tree.setArt('almondtree:1'); play('chime'); petals(40, CENTRE, 16, ['#ffd8e4', '#ffffff', '#f8b8cc']); skyTo('morning', 3); }, '使得成就': () => { petals(50, CENTRE, 18, ['#ffd8e4', '#ffffff']); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function theBoilingPot() {
  // 第二次，他看見一個大鍋子，水滾得好厲害，從北邊往這裡歪過來，快要倒出來了。北方的山上，揚起了灰塵
  land('dust', 'ridge', 'war', { hill: 1.4, grass: 160, flowers: 0, trees: ['stump', 'olive'] }); const boy = role('少年耶利米', [-1, -2.4], { pose: 'side', scale: 0.9 }), pot = thing('cauldron', [1.8, 2.8], -1, { scale: fit(0.9, 1.1) }), flames = fire(at(1.8, 2.8), -0.8, 0.8, 1, 1), riders = northRiders(fit(4, 8), { spot: [5, 11] }), steam = { k: 1 }; onUpdate(dt => { if (Math.random() < dt * 6 * steam.k) vapour(pot.p.x + (Math.random() - 0.5) * 0.9, 2.7, -0.7, { count: 3, high: 1, drift: -0.5 }); }); void flames; await arrive(CENTRE, '走到一個大鍋旁邊');
  await tell(13, 14, { '你看見甚麼': 'breath', '燒開的鍋': () => { boy.face('up'); play('crackle'); }, '從北而傾': () => { pot.tip(0.42, 1.6); play('creak'); later(1.2, () => { for (let i = 0; i < 40; i++) later(i * 0.03, () => sparks().emit({ x: pot.p.x - 0.8, y: 1.9, z: -0.5, vx: -1.4 - Math.random(), vy: 0.6, g: 4, life: 1.4, size: 0.1, color: '#ffe0b0', bright: 1.4, floor: 0.8 })); play('splash'); boy.p.x -= 0.2; }); }, '從北方發出': () => { riders.ride(fit(4, 8), 5); riders.dust(5); play('rumble'); } });
  await tell(15, 16, { '我要召北方列國': () => { play('horn'); quake(0.18, 2); }, '城門口': 'drum', '周圍攻擊城牆': () => { riders.ride(fit(3, 5), 4); play('clang'); }, '離棄我': () => { play('low'); boy.face('glum'); }, '自己手所造的': () => { const idol = thing('idol', [0.4, 0.4], -1.4, { scale: 0.6, hidden: true }); idol.show(0.8, 'thud'); later(2.4, () => idol.tip(1.4, 0.4)); } }, { endHold: 2.8 }); await close();
}

async function likeAPillarOfIron() {
  // 他把腰帶繫緊，走進耶路撒冷。王、大官、祭司，好多人皺著眉頭看他。可是上帝說：我使你像堅固的城，像鐵的柱子，像銅的牆，他們勝不過你
  land('morning', 'salem', 'hold', { hill: 1, grass: 320, flowers: 0.2, trees: ['olive', 'olive'] }); const tower = thing('strongtower', [0, -0.6], -3.4, { scale: fit(0.7, 0.86), hidden: true }), gates = thing('bronzegate:0', [-2.4, -5.4], -3.8, { scale: fit(0.6, 0.76), hidden: true }), pillar = thing('bronzepillar', [1.6, 2], -3.6, { scale: fit(0.66, 0.8), hidden: true }), prophet = role('少年耶利米', [0, -0.6], { pose: 'down', scale: 0.96 }), foes = folk(['prince', [2.2, 3.6], -0.8, 'purple'], ['judge', [3, 5], -1, 'crimson'], ['priest', [3.8, 6.4], -0.8, 'linen'], ['man', [4.6, 7.8], -1, 'ochre']); foes.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進耶路撒冷');
  await tell(17, 18, { '你當束腰': () => { prophet.garb = 'wool'; prophet.face('side'); play('pop'); }, '不要因他們驚惶': 'breath', '成為堅城': () => { tower.show(1.2, 'rise'); }, '鐵柱': () => { pillar.show(1, 'clang'); gates.show(1, 'clang'); }, '與全地': () => { foes.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x - fit(0.6, 1), person.p.z, true)); }); play('drum'); } });
  await tell(19, 19, { '他們要攻擊你': () => { words(foes[0], prophet, 'harsh', { count: 18 }); play('low'); }, '卻不能勝你': () => { [tower, pillar, gates].forEach(item => glint(item.p.x, 3, -3, '#ffe2a0', 30)); foes.forEach(person => { bg(walkTo(person, person.p.x + fit(0.7, 1.4), person.p.z)); }); play('clang'); }, '我與你同在': () => { heaven(prophet.p.x, { rest: 0.6 }).pulse(6); heart(prophet, { power: 1.4 }).beat(); play('harp'); scrollLine(1); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theBoyFromAnathoth, iAmOnlyYoung, heTouchedMyMouth, anAlmondBranch, theBoilingPot, likeAPillarOfIron];
