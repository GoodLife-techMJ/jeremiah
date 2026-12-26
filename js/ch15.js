// 耶利米書第十五章：往哪裡去；用簸箕簸了；遍地相爭的人；當食物吃了；堅固的銅牆
import { bg, later, lerp, play, setMood, wind } from './kit.js';
import { prowler, scrollLine } from './jeremiahstage.js';
import { arcOfLight, lightsRise } from './isaiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, role, thing, words } from './proverbstage.js';
import { backAway, chaffWind, toss, way } from './psalmland.js';
import { birdFlight, nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { cityGate } from './town.js';
import { quake } from './battle.js';

async function whereShallWeGo() {
  // 就算摩西、撒母耳都站在這裡求情，也來不及了。人們問：那我們要往哪裡去呢？四條路，每一條都是黑的
  land('ash', 'steppe', 'grief', { hill: 1, grass: 120, flowers: 0, trees: ['stump', 'stump'] }); [[-5, -11, -6], [-1.4, -3.6, -8], [3, 6, -8], [6, 13, -5]].forEach(([phone, wide, z]) => way((t, bend) => [lerp(at(0.6, 0.8), at(phone, wide), t) + Math.sin(t * 6) * 0.3 * bend, lerp(0.2, z, t)], { wide: 0.9, colour: '#6c6058' })); const elders = folk(['elder', [-2.4, -5.8], -4, 'wool'], ['samuelold', [2.6, 5], -4, 'wool']), group = folk(['father', [0.4, 0.4], -0.5, 'dim'], ['mother', [1.2, 1.8], -0.6, 'dim'], ['boy', [1.9, 3], -0.5, 'dim', 0.72]); elders.forEach(person => { person.a.mat.color.set('#c8d0e8'); person.face('pray'); }); group.forEach(person => person.face('side')); await arrive(CENTRE, '走到四條路的路口');
  await tell(1, 2, { '摩西和撒母耳': () => { callOut(elders[0], '摩西', 2.4); callOut(elders[1], '撒母耳', 2.4); play('horn'); }, '也不顧惜': () => { elders.forEach(person => person.face('glum')); play('low'); }, '往哪裡去呢': () => { group.forEach((person, index) => person.face('side', index % 2 === 0)); play('breath'); }, '定為擄掠': 'drum' });
  await tell(3, 4, { '四樣害他們': () => { skyTo('storm', 2); play('thunder'); }, '狗類': () => prowler('wolf', [7, 13], [4.2, 7.4], { z: -2.6, sound: 'low' }), '空中的飛鳥': () => { [0, 1, 2].forEach(index => later(index * 0.3, () => birdFlight([at(8, 14), 7 + index * 0.6, -6], [at(-7, -13), 8 + index * 0.4, -8], { seconds: 6, scale: 0.9 }))); play('wind'); }, '拋來拋去': () => { wind(60, 20); }, '瑪拿西': () => { const king = role('瑪拿西', [4, 7], { pose: 'side', left: true, z: -3, hidden: true }); king.appear(1); king.named(2.4); play('low'); later(4, () => king.leave(1)); } }, { endHold: 2.8 }); await close();
}

async function winnowedAtTheGates() {
  // 城門口，有人用簸箕把麥子拋起來，空殼都被風吹走了。耶路撒冷啊，誰會可憐妳？誰會停下來，問一句：妳還好嗎
  cityGate({ ...SKY.dust, place: 'salem' }, { centre: CENTRE + fit(2.4, 4), mood: 'hold', elders: 0, extras: false }); const winnower = folk(['reaper', [0.4, 0.4], -0.6, 'moss'])[0], lady = folk(['mother', [-1, -2.8], -0.6, 'dim'])[0]; lady.face('sit'); winnower.face('up'); await arrive(CENTRE, '走到城門口');
  await tell(5, 7, { '誰可憐你呢': () => { setMood('grief'); play('flute'); }, '誰轉身問你': () => { passAcross([['man', 'ochre'], ['merchant', 'plum']], { speed: 2.4, gap: 1.2, z: 0.4 }); play('step'); }, '轉身退後': 'low', '用簸箕簸了': () => { winnower.face('up'); for (let i = 0; i < 3; i++) later(i * 1.1, () => { toss(at(0.8, 1.2), 1.5, -0.3); play('wind'); }); } });
  await tell(8, 9, { '比海沙更多': () => { chaffWind(CENTRE, { seconds: 4 }); }, '日頭忽落': () => { setMood('silent'); skyTo('deepnight', 1.6, { stars: 0.3 }); play('low'); }, '抱愧蒙羞': () => { lady.face('bow'); weep(lady, 6); play('flute'); } }, { endHold: 3 }); await close();
}

async function aManOfStrife() {
  // 媽媽，妳為什麼要生下我呢？我沒有欠誰錢，也沒有借誰錢，大家卻都罵我。上帝說：我會使你堅固，壞日子來的時候，連敵人都要來求你
  market('dusk', 'salem', 'hold', { stalls: [1, 2, 0] }); const prophet = role('耶利米', [0, -0.8], { pose: 'side' }), crowd = folk(['man', [1.6, 2.4], -0.6, 'ochre'], ['woman', [2.4, 3.8], -0.8, 'plum'], ['youth', [3.2, 5.2], -0.6, 'moss']); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到被罵的人旁邊');
  await tell(10, 10, { '我的母親哪': () => { prophet.named(2.2); prophet.face('glum'); play('flute'); }, '相爭相競': 'low', '咒罵我': () => { words(crowd[0], prophet, 'harsh', { count: 22 }); words(crowd[2], prophet, 'harsh', { count: 16 }); play('drum'); } });
  await tell(11, 14, { '堅固你': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); heart(prophet, { power: 1.3 }).beat(); play('light'); }, '仇敵央求你': () => { crowd.forEach(person => person.face('bow')); play('breath'); }, '北方的鐵': 'clang', '白白地交給': () => { crowd.forEach((person, index) => { person.sp = 1.4; later(index * 0.2, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); }, '要將你們焚燒': () => { skyTo('ember', 3); play('fire'); } }, { endHold: 2.8 }); await close();
}

async function iAteYourWords() {
  // 我找到祢的話，就把它當成飯吃下去，好甜、好香，心裡好快樂。別人在開宴會，他一個人坐在燈下。可是，傷口為什麼一直不會好呢
  nightRoom(CENTRE, { mood: 'strings', bed: 40, lamp: at(2.8, 4.8) - CENTRE, dim: 1, extras: false }); thing('writingtable', [1.4, 2.2], -1.1, { scale: fit(0.62, 0.76) }); const prophet = role('耶利米', [0.4, 0.3], { pose: 'sit', z: -0.8 }), book = thing('openscroll', [1.4, 2.2], -0.6, { scale: 0.5, y: 2.2 }); book.u.uLit.value = 0.2; await arrive(CENTRE, '走進只有一盞燈的屋子');
  await tell(15, 16, { '記念我': () => { prophet.face('pray'); play('breath'); }, '受了凌辱': 'low', '就當食物吃了': () => { prophet.face('side'); const crumbs = [0, 1, 2, 3, 4]; crumbs.forEach(index => later(index * 0.3, () => arcOfLight([book.p.x, 2.5, -0.4], [prophet.p.x + 0.1, 1.7, -0.4], { high: 0.6, seconds: 1 }))); play('chime'); }, '歡喜快樂': () => { prophet.face('up'); heart(prophet, { power: 1.4 }).beat(); tune([0, 4, 7, 12], 0.3); play('harp'); } });
  await tell(17, 18, { '宴樂人的會中': () => { tune([0, 4, 5, 7, 5, 4], 0.2); play('flute'); }, '獨自靜坐': () => { setMood('silent'); prophet.face('sit'); play('breath'); }, '長久不止呢': () => { setMood('grief'); weep(prophet, 7); play('flute'); }, '流乾的河道': 'wind' }, { endHold: 3 }); await close();
}

async function aWallOfBronze() {
  // 上帝說：回來吧，再站到我面前。把寶貴的話，和沒有用的話，分開來，你就可以作我的嘴巴。我使你像一道堅固的銅牆，我一直跟你在一起
  land('dawn', 'highland', 'hold', { hill: 1.8, grass: 380, flowers: 0.2, trees: ['olive', 'pine'] }); const walls = [[-0.6, -1.4], [2.6, 5]].map(spot => thing('bronzegate:0', spot, -3.4, { scale: fit(0.56, 0.74), hidden: true })), prophet = role('耶利米', [0.8, 1], { pose: 'glum' }), foes = shades([['man', at(3.4, 6), -0.8], ['youth', at(4.2, 7.4), -1]]); foes.forEach(person => person.face('side', true)); await arrive(CENTRE, '走上天亮的山坡');
  await tell(19, 19, { '你若歸回': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); prophet.face('up'); play('light'); }, '站在我面前': () => { prophet.face('down'); play('step'); }, '寶貴的和下賤的': () => { const gem = thing('gemstone', [0, -0.4], -0.3, { scale: 0.5, hidden: true }), stone = thing('potsherd', [1.7, 2.6], -0.3, { scale: 0.6, hidden: true }); gem.show(0.6, 'chime'); later(0.6, () => stone.show(0.6, 'thud')); }, '當作我的口': () => { arcOfLight([prophet.p.x + 1.4, 6.6, -0.6], [prophet.p.x + 0.1, 1.9, -0.3], { high: 0.5 }); play('star'); } });
  await tell(20, 21, { '堅固的銅牆': () => { walls.forEach(wall => wall.show(1.2, 'clang')); quake(0.1); }, '卻不能勝你': () => { backAway(foes, prophet.p.x, 3); play('clang'); }, '與你同在': () => { heart(prophet, { power: 1.4 }).beat(); lightsRise([0.8, 1], { count: 30, wide: 1.6 }); play('harp'); }, '強暴人的手': () => { foes.forEach(person => person.leave(1.2)); scrollLine(15); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [whereShallWeGo, winnowedAtTheGates, aManOfStrife, iAteYourWords, aWallOfBronze];
