// 耶利米書第三十五章：請你們喝酒；我們不喝酒；沒有側耳聽；永不缺人
import { Actor, Beast, bg, fire, glint, glow, later, play, setMood } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { backAway } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { cedarHall } from './citadel.js';
import { templeCourt } from './temple.js';
import { quake } from './battle.js';

const RECHABITES = [['elder', [0.8, 0.8], -0.7, 'camelhair'], ['father', [1.7, 2.3], -0.9, 'clay'], ['mother', [2.6, 3.8], -0.7, 'wool'], ['boy', [3.3, 5], -0.5, 'camelhair', 0.68]];

async function pleaseDrinkWine() {
  // 上帝叫耶利米請利甲族的人來聖殿喝酒。桌子上擺滿了碗和杯子，一大家子人站在旁邊，爺爺、爸爸、媽媽、小孩，都沒有伸手
  cedarHall({ mood: 'still', throne: 60 }); const prophet = role('耶利米', [-0.4, -1.4], { pose: 'side' }), clan = folk(...RECHABITES), table = thing('longtable', [1.6, 2.4], 0.1, { scale: fit(0.4, 0.5) }), cups = [0, 1, 2].map(index => thing(index === 1 ? 'wineskin' : 'cup', [0.9 + index * 0.7, 1.4 + index], 0.2, { scale: 0.36, y: fit(1.5, 1.7), hidden: true })); void table; clan.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進聖殿裡的屋子');
  await tell(1, 2, { '臨到耶利米': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '利甲族的人': () => { callOut(clan[0], '利甲族', 2.6); play('horn'); }, '給他們酒喝': 'pop' });
  await tell(3, 5, { '雅撒尼亞': () => { callOut(clan[0], '雅撒尼亞', 2.6); play('step'); }, '把門的': 'creak', '設擺盛滿酒': () => { cups.forEach((cup, index) => later(index * 0.3, () => cup.show(0.5, 'pop'))); }, '請你們喝酒': () => { prophet.face('down'); clan.forEach(person => person.face('down')); setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function weDoNotDrink() {
  // 我們不喝酒。兩百多年前，祖先約拿達告訴我們：不要喝酒，不要蓋房子，一輩子住在帳棚裡。爸爸教兒子，兒子又教孫子，我們都記得
  land('dusk', 'steppe', 'strings', { hill: 1, grass: 260, flowers: 0, trees: ['acacia', 'acacia'] }); [[-3, -6.8], [3.8, 7.6], [2, 3.4]].forEach(([phone, wide], index) => new Actor('broadtent', at(phone, wide), -3.6 - index % 2, { scale: fit(0.48, 0.62) })); const clan = folk(...RECHABITES), sheep = [[-1.4, -4], [-0.8, -2.8]].map(([phone, wide]) => new Beast('sheep', at(phone, wide), -1.4, { s: 0.56 })); void sheep; fire(at(0, -0.8), -1.4, 1, 0.6, 1); await arrive(CENTRE, '走到他們的帳棚邊');
  await tell(6, 7, { '我們不喝酒': () => { callOut(clan[0], '利甲族', 2.4); clan[0].face('down'); play('chime'); }, '先祖利甲的兒子約拿達': () => { play('harp'); }, '要住帳棚': () => { clan.forEach(person => person.face('up')); play('flute'); } });
  await tell(8, 11, { '我們都聽從了': () => { clan.forEach((person, index) => later(index * 0.4, () => { heart(person, { power: 1.1 }).beat(); play('heart'); })); }, '但住帳棚': 'step', '尼布甲尼撒上此地來': () => { play('drum'); quake(0.12, 2); clan.forEach(person => person.face('side', true)); }, '我們到耶路撒冷去': () => { clan.forEach((person, index) => { person.sp = 1.6; later(index * 0.2, () => bg(walkTo(person, person.p.x + fit(2, 4), person.p.z))); }); play('step'); } }, { endHold: 3 }); await close();
}

async function thesePeopleWillNotListen() {
  // 上帝說：你們看，他們聽一個人的話，聽了兩百多年。我每天一大早起來跟你們說話，你們連耳朵都不肯轉過來
  templeCourt(SKY.gold, { stage: 4, centre: at(4, 7), pillars: true, mood: 'hold' }); const prophet = role('耶利米', [-0.2, -0.8], { pose: 'side' }), clan = folk(['elder', [-1.4, -3.4], -1, 'camelhair'], ['father', [-2.2, -4.8], -1.1, 'clay']), crowd = shades([['man', at(2, 2.8), -0.8], ['woman', at(2.8, 4.3), -1], ['prince', at(3.6, 5.8), -0.8]]); clan.forEach(person => person.face('side')); crowd.forEach(person => person.face('side')); await arrive(CENTRE, '走到聖殿的院子');
  await tell(12, 14, { '對猶大人': 'horn', '不受教訓': () => { words(prophet, crowd[0], 'kind', { count: 24 }); }, '已經遵守': () => { clan.forEach(person => heart(person, { power: 1 }).beat()); play('harp'); }, '卻不聽從我': () => { backAway(crowd, at(-0.2, -0.8), 1.4); play('low'); } });
  await tell(15, 17, { '僕人眾先知': 'step', '各人當回頭': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(6); play('light'); }, '側耳而聽': 'breath', '一切災禍': () => { skyTo('storm', 2.6); play('thunder'); quake(0.18); }, '沒有答應': () => { setMood('silent'); prophet.face('glum'); play('wind'); } }, { endHold: 3.2 }); await close();
}

async function neverWithoutAMan() {
  // 耶利米轉過來，對利甲族的人說：你們記得祖先的話，上帝也記得你們。以後，你們家永遠都會有人，站在上帝面前。小孩子抬起頭，看見很多很多的帳棚，亮著燈
  land('night', 'steppe', 'strings', { hill: 1, grass: 260, flowers: 0.1, trees: ['acacia', 'palm'], stars: 2.4 }); const tents = [[-3, -7], [-1.4, -3.4], [1.6, 2.6], [3.4, 6], [4.8, 9.4]].map(([phone, wide], index) => new Actor('broadtent', at(phone, wide), -4 - index % 2 * 1.4, { scale: fit(0.4, 0.5) })), clan = folk(...RECHABITES), prophet = role('耶利米', [-0.4, -1.2], { pose: 'side' }); clan.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到夜裡的帳棚中間');
  await tell(18, 19, { '因你們聽從': () => { clan.forEach(person => heart(person, { power: 1.1 }).beat()); play('heart'); prophet.named(2.2); }, '謹守他的一切誡命': 'chime', '必永不缺人': () => { tents.forEach((tent, index) => later(index * 0.5, () => { glow(tent.p.x, 1.6, tent.p.z + 0.6, () => 1, { c: '#ffc070', dist: 6, k: 12 }); glint(tent.p.x, 1.8, tent.p.z + 0.4, '#ffd890', 20); play('chime'); })); heaven(clan[1].p.x, { rest: 0.4 }).pulse(8); play('light'); }, '侍立在我面前': () => { clan.forEach(person => person.face('up')); play('harp'); scrollLine(35); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [pleaseDrinkWine, weDoNotDrink, thesePeopleWillNotListen, neverWithoutAMan];
