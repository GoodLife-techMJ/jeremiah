// 耶利米書第二十一章：西底家派人來；翻轉的兵器；兩條路；每早晨的公平
import { Actor, bg, later, lerp, play, setMood, tween, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role } from './proverbstage.js';
import { torchHost, way } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven, holding } from './actors.js';
import { farTown, home } from './town.js';
import { bolt, cedarPorch } from './citadel.js';
import { blaze, quake, smokeColumn } from './battle.js';

async function theKingSendsToAsk() {
  // 巴比倫的軍隊把城圍起來了。西底家王害怕了，派兩個人來找耶利米：請你幫我們問問上帝，會不會像從前一樣，有奇妙的事發生，讓敵人走開
  home({ hemiI: 0.86, keyI: 0.74 }, { centre: CENTRE, table: false, family: false, mood: 'hold', door: 24, lamps: [at(-2.8, -6), at(3.6, 7)] }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'side', z: -0.8 }), envoys = [role('巴施戶珥', [8, 14], { pose: 'side', left: true, garb: 'teal' }), role('祭司', [9, 15.6], { pose: 'side', left: true })]; prophet.face('sit'); await arrive(CENTRE, '走進耶利米的屋子');
  await tell(1, 2, { '西底家王打發': () => { envoys.forEach((person, index) => { person.sp = 2.6; bg(walkTo(person, at(1.9 + index * 0.9, 3 + index * 1.6), person.p.z, true)); }); play('step'); }, '巴施戶珥': () => envoys[0].named(2.4), '西番雅': () => { callOut(envoys[1], '西番雅', 2.4); }, '尼布甲尼撒來攻擊': () => { play('drum'); quake(0.16, 2); }, '奇妙的作為': () => { prophet.face('up'); play('chime'); }, '離開我們上去': () => { envoys.forEach(person => person.face('pray')); play('breath'); } }, { endHold: 3 }); await close();
}

async function theWeaponsTurnBack() {
  // 答案很難聽。上帝說：你們手裡的刀和槍，會轉過來對著你們自己。城牆外面全是帳棚，晚上，火把一圈一圈地靠近
  land('dusk', 'salem', 'war', { hill: 0.8, grass: 160, flowers: 0, trees: ['stump', 'stump'] }); for (let i = -1; i < 3; i++) new Actor('courtwall', i * 11.94 + 2, -4.6, { y: 0.7, sink: 0, shadow: false }); const defenders = folk(['soldier', [0.6, 0.6], -0.8, 'iron'], ['soldier', [1.6, 2.4], -1, 'iron'], ['soldier', [2.6, 4.2], -0.8, 'iron']), spears = defenders.map(person => holding(person, 'spear', { dx: 0.4, dy: 0.2, scale: 0.8 })), prophet = role('耶利米', [-0.8, -2.2], { pose: 'side' }); defenders.forEach(person => person.face('side')); await arrive(CENTRE, '走到城牆裡面');
  await tell(3, 5, { '對西底家這樣說': () => { prophet.named(2.2); play('horn'); }, '翻轉過來': () => { defenders.forEach(person => person.face('side', true)); spears.forEach(spear => bg(tween(0.8, t => { spear.mesh.rotation.z = t * 2.6; }))); play('clang'); quake(0.16); }, '親自攻擊你們': () => { play('thunder'); bolt(at(3, 6)); } });
  await tell(6, 7, { '大瘟疫': () => { defenders.forEach(person => person.face('glum')); setMood('silent'); play('wind'); }, '都交在巴比倫王': () => { skyTo('night', 3, { stars: 0.6 }); torchHost({ count: fit(100, 200), inner: fit(5, 9), outer: fit(12, 24), size: 0.34 }).gather(1, 3); play('drum'); }, '不憐憫': 'low' }, { endHold: 2.8 }); await close();
}

async function twoWays() {
  // 眼前有兩條路。一條留在城裡，走進黑暗；一條走出城門，把手舉起來投降，可以活下去。上帝說：你們自己選吧
  land('storm', 'judea', 'hold', { hill: 1.2, grass: 200, flowers: 0, trees: ['olive', 'stump'] }); const dark = way((t, bend) => [lerp(at(-0.4, -1.2), at(-4.6, -10), t), lerp(0.4, -7, t) + Math.sin(t * 6) * 0.3 * bend], { wide: 1.1, colour: '#5c5058' }), life = way((t, bend) => [lerp(at(-0.4, -1.2), at(4.6, 9), t), lerp(0.4, -7, t) + Math.sin(t * 6) * 0.3 * bend], { wide: 1.1 }), family = folk(['father', [0.5, 0.6], -0.5, 'clay'], ['mother', [1.3, 1.9], -0.6, 'teal'], ['boy', [2, 3], -0.4, 'sky', 0.72]), city = farTown(at(-3.8, -9), -8.4, { scale: fit(0.4, 0.5), seed: 21 }); void dark; void city; family.forEach(person => person.face('up')); await arrive(CENTRE, '走到兩條路的路口');
  await tell(8, 8, { '生命的路': () => { bg(life.lit(1, 3)); heaven(at(3.6, 6.6), { rest: 0.5 }).pulse(6); play('light'); }, '死亡的路': () => { wind(40, 16); play('low'); } });
  await tell(9, 10, { '住在這城裡': () => { smokeColumn(at(-3.8, -9), -8, { y: 1.8, rate: 16, strength: 0.7 }); play('drum'); }, '必得存活': () => { family.forEach((person, index) => { person.sp = 1.4; later(index * 0.2, () => bg(walkTo(person, at(3 + index * 0.6, 5 + index), -3 - index * 0.3))); }); play('step'); play('harp'); }, '降禍不降福': 'thunder', '用火焚燒': () => { skyTo('ember', 3); play('fire'); } }, { endHold: 3 }); await close();
}

async function justiceEveryMorning() {
  // 大衛家的王啊，上帝要你們每天早上做一件事：公平。把被搶的人，從欺負他的人手裡救出來。他們卻說：我們住在大石頭上，誰能進來
  cedarPorch(SKY.dawn, { mood: 'strings', centre: CENTRE, throne: at(3.4, 6) }); const king = role('西底家王', [3.4, 6], { pose: 'sit', z: -1.4 }), poor = folk(['widow', [0.8, 0.9], -0.6, 'dim'], ['orphan', [0.1, -0.3], -0.5, 'dim']), bully = folk(['wealthy', [2, 3.2], -0.8, 'crimson'])[0]; poor.forEach(person => person.face('pray')); bully.face('side', true); await arrive(CENTRE, '走上清晨的王宮');
  await tell(11, 12, { '猶大王的家': () => { king.named(2.4); play('horn'); }, '每早晨要施行公平': () => { heaven(CENTRE, { rest: 0.5 }).pulse(6); play('light'); }, '拯救被搶奪的': () => { bully.sp = 1.4; bg(walkTo(bully, at(9, 16), bully.p.z)); poor.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('harp'); }, '如火著起': () => { skyTo('ember', 3); play('fire'); } });
  await tell(13, 14, { '誰能下來': () => { king.face('down'); play('low'); }, '與你們為敵': 'thunder', '林中著起': () => { bg(blaze([[at(-4, -9), -7, 1.6, 1], [at(4.8, 11), -7, 1.6, 1]]).to(0.9, 2)); play('fire'); }, '盡行燒滅': () => { king.face('glum'); play('breath'); scrollLine(21); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theKingSendsToAsk, theWeaponsTurnBack, twoWays, justiceEveryMorning];
