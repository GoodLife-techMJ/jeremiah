// 耶利米書第七章：站在殿門口；賊窩；往示羅去；獻給天后；向後不向前；欣嫩子谷
import { Actor, bg, fire, glint, later, petals, play, setMood, tween, vanish, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { hoard, passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { daysGoBy } from './psalmland.js';
import { birdFlight, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { onHead } from './land.js';
import { cheer } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { templeCourt } from './temple.js';
import { quake, smokeColumn } from './battle.js';

async function standInTheGate() {
  // 過節的時候，好多人走進聖殿。耶利米站在門口大聲說：不要一直念「這是耶和華的殿」，就以為沒事了。你要對鄰居公平，不要欺負孤兒和寡婦
  templeCourt(SKY.morning, { stage: 4, centre: at(3.6, 6), pillars: true, mood: 'city' }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'down', z: -0.9 }), worshippers = folk(['father', [-1, -2.6], -0.5, 'clay'], ['mother', [-1.8, -4], -0.7, 'teal'], ['man', [1.6, 2.4], -0.5, 'ochre'], ['elder', [2.5, 4], -0.6, 'wool']), orphan = folk(['orphan', [3.4, 5.8], -0.8, 'dim'], ['widow', [4.1, 7], -0.9, 'dim']); worshippers.forEach((person, index) => person.face('side', index > 1)); await arrive(CENTRE, '走到聖殿的門口');
  await tell(1, 4, { '殿的門口': () => { prophet.named(2.6); play('horn'); }, '改正行動作為': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '這些是耶和華的殿': () => { worshippers.forEach(person => person.face('pray')); tune([0, 0, 0, 2, 2, 0], 0.34); } });
  await tell(5, 7, { '施行公平': () => { play('chime'); worshippers.forEach(person => person.face('side', false)); }, '孤兒寡婦': () => { orphan.forEach(person => heart(person, { power: 1 }).beat()); worshippers[3].face('side'); play('heart'); }, '直到永遠': 'harp' }, { endHold: 2.8 }); await close();
}

async function aDenOfRobbers() {
  // 平常偷東西、騙人、拜偶像，然後走進殿裡說：沒事了，我們安全了！上帝說：你們把我的家，當成強盜躲起來的山洞嗎？我都看見了
  insideTheCave({ mouth: at(-3, -7), warm: at(1.6, 2.6), mood: 'hold' }); const robbers = folk(['scoundrel', [0.6, 0.6], -0.8, 'ash'], ['scoundrel', [2.6, 4.4], -0.9, 'dim'], ['man', [3.6, 6.2], -0.8, 'plum']); robbers.forEach((person, index) => person.face('side', index > 0)); hoard([1.6, 2.6], -0.5, { stage: 2 }); await arrive(CENTRE, '走進一個山洞');
  await tell(8, 10, { '虛謊無益': 'low', '偷盜': () => { play('clang'); thing('goldchest', [2.2, 3.4], -0.4, { scale: 0.5, hidden: true }).show(0.6, 'clang'); }, '起假誓': 'breath', '我們可以自由了': () => { cheer(robbers, at(2.4, 4), { flowers: 0 }); play('flute'); } });
  await tell(11, 11, { '看為賊窩嗎': () => { play('thunder'); quake(0.2); robbers.forEach(person => person.face('up')); }, '我都看見了': () => { heaven(at(1.6, 2.6), { rest: 0.7 }).pulse(8); setMood('silent'); play('light'); robbers.forEach(person => person.face('glum')); } }, { endHold: 3.2 }); await close();
}

async function goToShiloh() {
  // 去示羅看看吧。從前，撒母耳小時候，就在那裡聽見上帝叫他。現在，那裡只剩下幾塊石頭和很高的草
  land('mist', 'ephraimhills', 'grief', { hill: 1.6, grass: 560, flowers: 0.1, trees: ['oak', 'olive'] }); [[0.8, 0.8], [2.4, 4], [3.8, 6.8]].forEach(([phone, wide], index) => new Actor(['ruin:1', 'brokenpillar', 'ruin:3'][index], at(phone, wide), -2.2 - index * 0.5, { scale: fit(0.5, 0.66) })); const prophet = role('耶利米', [-0.6, -1.4], { pose: 'side' }); await arrive(CENTRE, '走到示羅的廢墟');
  await tell(12, 13, { '往示羅去': () => { prophet.face('side'); play('step'); }, '立為我名的居所': () => { const memory = new Actor('tabernacle', at(2.4, 4.2), -3.4, { scale: fit(0.5, 0.64), birth: 0.001 }); bg(memory.birth(1.6)); memory.u.uLit.value = 0.3; play('harp'); later(4.4, () => { bg(tween(1.6, t => { memory.u.uBirth.value = Math.max(0.001, 1 - t); })); play('wind'); }); }, '從早起來警戒': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '卻不答應': () => { setMood('silent'); play('breath'); } });
  await tell(14, 15, { '所倚靠的殿': 'low', '向示羅所行': () => { wind(50, 18); play('wind'); prophet.face('glum'); }, '趕出': () => { passAcross([['father', 'dim'], ['mother', 'dim'], ['boy', 'dim'], ['elder', 'dim']], { speed: 2, gap: 0.8, shade: true }); play('step'); }, '以法蓮的一切後裔': 'flute' }, { endHold: 2.8 }); await close();
}

async function cakesForTheQueenOfHeaven() {
  // 一家人忙得很開心：孩子撿柴，爸爸生火，媽媽揉麵做餅，餅上印著星星，要送給一個叫「天后」的假神。上帝說：真正受傷的，是他們自己啊
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'rest', spacing: 5.8 }); const hearth = thing('hearth', [1.4, 1.8], -0.9, { scale: 0.86 }), flame = fire(at(1.4, 1.8), -0.8, 0.9, 0.8, 0.2), father = folk(['father', [2.4, 3.4], -0.8, 'clay'])[0], child = folk(['boy', [-1.6, -4], -0.5, 'sky', 0.74])[0], mother = folk(['mother', [0.3, 0], -0.8, 'teal'])[0], tray = thing('starcakes', [3.6, 5.8], -0.7, { scale: fit(0.62, 0.74), hidden: true }), statue = thing('asherah', [4.4, 7.6], -2, { scale: fit(0.56, 0.7) }); void hearth; void statue; father.face('side', true); mother.face('dig'); child.face('dig'); await arrive(CENTRE, '走到一家人的門前');
  await tell(16, 18, { '不要為這百姓祈禱': () => { heaven(CENTRE, { rest: 0.4 }).pulse(4); play('low'); }, '孩子撿柴': () => { const sticks = onHead(child, 'sticks', { scale: 0.5, dy: 1.1 }); void sticks; child.sp = 1.6; bg(walkTo(child, at(0.8, 0.9), -0.4)); play('crack'); }, '父親燒火': () => { flame.k = 1; play('fire'); }, '摶麵做餅': () => { tray.show(0.9, 'pop'); }, '獻給天后': () => { skyTo('night', 2, { stars: 1.6 }); glint(tray.p.x, 1.8, -0.4, '#ffe48c', 24); play('chime'); } });
  await tell(19, 20, { '自己惹禍': () => { [father, mother, child].forEach(person => person.face('glum')); play('breath'); }, '田野的樹木': 'low', '如火著起': () => { flame.k = 1.5; skyTo('ember', 2, { stars: 0.3 }); play('fire'); } }, { endHold: 2.8 }); await close();
}

async function backwardNotForward() {
  // 上帝說：我從來只要一件事，就是聽我的話。每天一大早，我就差一個人去敲他們的門，敲了好多好多年。他們一直往後走，不肯往前
  land('dawn', 'salem', 'still', { hill: 1, grass: 420, flowers: 0.2, trees: ['olive', 'fig'] }); const door = new Actor('house:3', at(3, 5), -2.8, { scale: fit(0.76, 0.9) }), crowd = folk(['man', [1.2, 1.6], -0.7, 'crimson'], ['youth', [2, 3], -0.9, 'moss'], ['woman', [2.9, 4.6], -0.7, 'plum']); void door; crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到清晨的街上');
  await tell(21, 23, { '吃肉吧': 'low', '沒有吩咐': 'breath', '當聽從我的話': () => { heaven(CENTRE, { rest: 0.5 }).pulse(6); play('light'); }, '作我的子民': () => { crowd.forEach(person => heart(person, { power: 0.8 }).beat()); play('harp'); }, '就可以得福': 'chime' });
  await tell(24, 26, { '向後不向前': () => { crowd.forEach(person => { person.sp = 0.8; bg(person.go(person.p.x + fit(1, 1.8), person.p.z)); person.rest = ['side', true]; }); play('step'); }, '我的僕人眾先知': () => { ['神人', '少年先知', '米該雅', '以利沙'].forEach((name, index) => later(index * 1.2, () => { const herald = role(name, [-6, -12], { pose: 'side', z: -0.4 }); herald.sp = 3; bg(walkTo(herald, at(0.2, 0)).then(() => { play('thud'); later(0.6, () => herald.leave(0.8)); })); })); play('horn'); }, '每日從早起來': () => { bg(daysGoBy([SKY.noon, SKY.dusk, SKY.dawn, SKY.noon, SKY.dawn], 0.8)); }, '硬著頸項': 'thud' });
  const prophet = role('耶利米', [-1.2, -2.8], { pose: 'side', hidden: true });
  await tell(27, 28, { '你要將這一切的話': () => { prophet.appear(0.8); prophet.named(2.2); play('horn'); }, '他們卻不聽從': 'low', '誠實滅絕': () => { crowd.forEach(person => person.face('up')); setMood('silent'); play('breath'); } }, { endHold: 2.8 }); await close();
}

async function theValleyFallsSilent() {
  // 城外有一個山谷，叫欣嫩子谷，那裡發生過很殘忍的事。上帝說：我從來沒有要過這樣的事，連想都沒有想過。從那天起，街上再也聽不見新郎新娘的歌聲了
  land('ash', 'ridge', 'grief', { hill: 2.2, grass: 80, flowers: 0, trees: ['stump', 'stump'] }); const altar = thing('altar:1', [2.2, 3.4], -1.8, { scale: fit(0.8, 0.94) }), prophet = role('耶利米', [0.2, -0.4], { pose: 'glum', garb: 'sack' }); void altar; smokeColumn(at(2.2, 3.4), -1.6, { y: 1.8, rate: 10, strength: 0.6 }); await arrive(CENTRE, '走進空空的山谷');
  await tell(29, 31, { '剪髮拋棄': () => { prophet.face('bow'); play('flute'); }, '污穢這殿': 'low', '焚燒自己的兒女': () => { setMood('silent'); play('wind'); const cradle = thing('cradle:0', [1.2, 1.4], -0.6, { scale: 0.6, hidden: true }); cradle.show(1, 'breath'); weep(prophet, 9); }, '不是我所吩咐': () => { heaven(CENTRE, { rest: 0.5 }).pulse(7); play('thunder'); } }, { endHold: 1 });
  await tell(32, 33, { '反倒稱為殺戮谷': () => { skyTo('dusk', 3); play('low'); }, '無處可葬': 'breath', '空中的飛鳥': () => { [0, 1, 2].forEach(index => later(index * 0.3, () => birdFlight([at(-6, -12), 7 + index * 0.6, -6], [at(8, 14), 8 + index * 0.5, -8], { seconds: 6, scale: 0.8 }))); play('wind'); } });
  const street = await changeScene(() => { village({ ...SKY.gold, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'strings', spacing: 5.8 }); const couple = [folk(['bride', [1.6, 2.4], -0.6, 'linen'])[0], folk(['youth', [0.8, 1], -0.6, 'azure'])[0]]; couple[0].face('side', true); couple[1].face('side'); petals(50, CENTRE, 18); standBy(CENTRE); return couple; });
  await tell(34, 34, { '歡喜和快樂': () => { tune([0, 4, 7, 9, 12, 9, 7], 0.24); }, '都止息了': () => { setMood('silent'); street.forEach(person => person.leave ? person.leave(1.6) : bg(vanish(person, 1.6))); skyTo('night', 3, { stars: 1.2 }); play('breath'); }, '成為荒場': () => { wind(40, 16); play('wind'); scrollLine(7); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [standInTheGate, aDenOfRobbers, goToShiloh, cakesForTheQueenOfHeaven, backwardNotForward, theValleyFallsSilent];
