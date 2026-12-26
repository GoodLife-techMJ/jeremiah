// 耶利米書第四十六章：迦基米施；像江河翻騰；錯過了時候；肥美的牛犢；不要懼怕
import { Actor, Beast, bg, fire, fly, glint, later, lerp, onUpdate, play, setMood, tween } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { nileRiver, pharaohsHall } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { bolt, riverside } from './citadel.js';
import { quake } from './battle.js';

async function defeatAtCarchemish() {
  // 盾牌拿好！馬套上車！埃及的軍隊好整齊，好威風。可是一轉眼，他們全部轉身逃跑，連頭都不敢回
  riverside({ ...SKY.dust, place: 'aram' }, { mood: 'war', near: 1.4, wide: 8, place: 'aram' }); const cars = [[1.4, 2], [3.4, 6.4]].map(([phone, wide], index) => { const chariot = new Actor('chariot', at(phone, wide), -0.5 - index * 0.6, { scale: 0.7 }), horse = new Beast('horse', at(phone, wide) + 2.2, -0.45 - index * 0.6, { s: 0.8 }); return [chariot, horse]; }), ranks = shades([['soldier', at(-0.4, -1.4), -1], ['soldier', at(-1.1, -2.6), -1.3], ['officer', at(-1.8, -3.8), -1], ['soldier', at(-2.5, -5), -1.3]], { colour: '#4a4458' }); ranks.forEach(person => person.face('side')); await arrive(CENTRE, '走到北邊的大河旁');
  await tell(1, 2, { '法老尼哥': 'horn', '迦基米施': 'splash', '所打敗的': 'low' });
  await tell(3, 6, { '大小盾牌': 'clang', '騎上馬': () => { cars.forEach(([, horse]) => { horse.a.jump = 1; }); play('drum'); }, '驚惶轉身': () => { quake(0.24, 3); play('crash'); ranks.forEach((person, index) => { person.sp = 4; later(index * 0.1, () => bg(walkTo(person, at(-9, -17), person.p.z, true))); }); }, '並不回頭': () => { cars.forEach(([chariot, horse]) => { bg(tween(3, t => { chariot.p.x += 0.05 + t * 0.12; horse.p.x += 0.05 + t * 0.12; })); }); play('rumble'); }, '絆跌仆倒': () => { setMood('silent'); play('splash'); } }, { endHold: 3 }); await close();
}

async function likeARisingRiver() {
  // 埃及說：我要像尼羅河一樣，漲得滿滿的，把整個地都蓋住！河水真的漲起來了，翻來翻去。然後，水又退下去，只剩下爛泥
  const nile = nileRiver(SKY.storm, { mood: 'flood', near: 2 }); const king = role('法老', [1.6, 2.4], { pose: 'up' }), balm = thing('jar', [0.4, 0.2], -0.3, { scale: 0.4, hidden: true }); await arrive(CENTRE, '走到漲水的尼羅河邊');
  await tell(7, 9, { '翻騰的是誰': () => { play('whale'); quake(0.14, 3); for (let i = 0; i < 5; i++) later(i * 0.6, () => { play('splash'); glint(at(-4, -10) + i * fit(2, 5), 1.4, -3, '#d8f0ff', 30); }); }, '遮蓋遍地': () => { callOut(king, '法老', 2.2); play('horn'); }, '勇士，就是': 'drum' });
  await tell(10, 12, { '報仇的日子': () => { bolt(at(3, 6)); play('thunder'); }, '取乳香去': () => { balm.show(0.6, 'chime'); }, '總是徒然': () => { balm.hide(1); nile.dry?.(4); play('breath'); }, '一齊跌倒': () => { king.face('glum'); quake(0.2); play('thud'); } }, { endHold: 3 }); await close();
}

async function theAppointedTimeIsPast() {
  // 大家說：法老啊，他只是聲音很大而已，時候早就過去了。巴比倫王要來了，高得像大山，像海邊的迦密山。埃及人，打包行李吧
  pharaohsHall({}, { mood: 'hold', throne: [3, 5] }); const officers = folk(['officer', [0.4, 0.2], -0.8, 'azure'], ['soldier', [1.3, 1.8], -1, 'iron']); officers.forEach(person => person.face('side')); await arrive(CENTRE, '走進法老的王宮');
  await tell(13, 15, { '宣告在密奪': 'horn', '自作準備': () => { officers.forEach(person => person.face('up')); play('drum'); }, '站立不住': () => { quake(0.2, 2); officers.forEach(person => person.face('bow')); play('thud'); } });
  await tell(16, 17, { '往本民本地去': () => { officers.forEach((person, index) => { person.sp = 2.4; later(index * 0.3, () => bg(walkTo(person, at(-7, -14), person.p.z, true))); }); play('step'); }, '不過是個聲音': () => { setMood('silent'); play('breath'); } }, { endHold: 0.6 });
  const hill = await changeScene(() => { land('dusk', 'carmel', 'hold', { hill: 2, grass: 260, flowers: 0, trees: ['pine', 'oak'] }); const family = folk(['father', [0.6, 0.6], -0.6, 'linen'], ['mother', [1.5, 2], -0.8, 'linen']), bundles = [thing('ragbundle', [1, 1.3], -0.3, { scale: 0.4, hidden: true })], mount = new Actor('highrock', at(4, 8), -7, { scale: fit(1.2, 1.6), sink: 0.2, shadow: false }); mount.mat.color.set('#6c6080'); family.forEach(person => person.face('side')); standBy(CENTRE); return { family, bundles }; });
  await tell(18, 19, { '像他泊在眾山': () => { play('rumble'); quake(0.16, 2); }, '所用的物件': () => { hill.bundles[0].show(0.6, 'pop'); hill.family.forEach(person => person.face('dig')); }, '無人居住': () => { hill.family.forEach(person => { person.sp = 1.4; bg(walkTo(person, at(-7, -14), person.p.z, true)); }); play('step'); } }, { endHold: 3 }); await close();
}

async function aBeautifulHeifer() {
  // 埃及像一頭漂亮的小母牛，毛亮亮的，吃得胖胖的。北邊飛來一隻牛虻，嗡嗡嗡，又一隻，又一隻……小牛嚇得跑走了
  land('harvest', 'negevfield', 'land', { hill: 0.8, grass: 520, flowers: 0.2, trees: ['palm', 'acacia'] }); const heifer = new Beast('cowfat', at(1.6, 2.4), -1, { s: 0.9, flip: true }), flies = [0, 1, 2, 3, 4].map(index => { const fly = new Actor('hornet:0', at(6, 11) + index * 0.6, 0, { y: 3 + index * 0.3, scale: 0.36, sink: 0, shadow: false, flip: true }); fly.phase = index; return fly; }), swarm = { k: 0 }; onUpdate(dt => { swarm.clock = (swarm.clock || 0) + dt; flies.forEach(fly => { const near = swarm.k, tx = lerp(at(7, 12) + fly.phase, heifer.p.x + Math.sin(swarm.clock * 3 + fly.phase * 1.3) * 1.3, near); fly.p.x = tx; fly.p.y = lerp(3.4, 2 + Math.cos(swarm.clock * 4 + fly.phase) * 0.6, near); fly.setArt('hornet:' + (Math.floor(swarm.clock * 14 + fly.phase) % 2)); }); }); await arrive(CENTRE, '走到吃草的小母牛旁邊');
  await tell(20, 20, { '肥美的母牛犢': () => { play('bird'); glint(heifer.p.x, 1.8, 0, '#ffe2a0', 24); }, '來到了！來到了': () => { bg(tween(2.6, t => { swarm.k = t; })); play('bees'); } });
  await tell(21, 23, { '轉身退後': () => { heifer.sp = 3.6; heifer.rest = true; bg(heifer.go(at(-8, -15), heifer.p.z)); play('step'); }, '好像蛇行': 'low', '拿斧子攻擊': () => { const axe = thing('woodaxe:sharp', [2.6, 4.2], -0.4, { scale: 0.6, y: 2 }); void axe; play('thud'); }, '多於蝗蟲': 'bees' });
  await tell(24, 26, { '必然蒙羞': 'low', '挪的亞捫': () => { skyTo('storm', 3); play('thunder'); }, '必再有人居住': () => { skyTo('dawn', 4); setMood('hold'); heaven(CENTRE, { rest: 0.4 }).pulse(7); flies.forEach(fly => { fly.mesh.visible = false; }); folk(['father', [1.4, 1.8], -0.6, 'linen'], ['girl', [2.2, 3.2], -0.5, 'linen', 0.64]); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function doNotFearJacob() {
  // 說完埃及，上帝轉過頭來，對自己的孩子說：雅各，你不要怕。我從很遠的地方，把你帶回來。你可以好好休息，沒有人會嚇你
  land('night', 'pasture', 'strings', { hill: 1.1, grass: 460, flowers: 0.2, trees: ['fig', 'olive'], stars: 2.4 }); const family = folk(['father', [0.6, 0.6], -0.6, 'clay'], ['mother', [1.5, 2], -0.8, 'teal'], ['boy', [2.1, 3.1], -0.4, 'sun', 0.66]), sheep = [[3.2, 5.2], [3.9, 6.6]].map(([phone, wide]) => new Beast('sheep', at(phone, wide), -1.3, { s: 0.56 })); void sheep; fire(at(1, 1.2), -0.3, 1, 0.5, 1); family.forEach(person => person.face('sit')); await arrive(CENTRE, '走到火堆旁的一家人身邊');
  await tell(27, 28, { '不要懼怕': () => { heaven(CENTRE + 1, { rest: 0.5 }).pulse(8); family.forEach(person => person.face('up')); play('light'); }, '從遠方拯救你': () => { way((t, bend) => [at(5, 10) - t * fit(10, 20), 0.8 + Math.sin(t * 5) * 0.2 * bend], { wide: 1 }).lit(1, 3); play('harp'); }, '平靖安逸': () => { family.forEach(person => { person.face('sit'); heart(person, { power: 1 }).beat(); }); play('sheep'); }, '我與你同在': 'heart', '從寬懲治': () => { play('chime'); scrollLine(46); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [defeatAtCarchemish, likeARisingRiver, theAppointedTimeIsPast, aBeautifulHeifer, doNotFearJacob];
