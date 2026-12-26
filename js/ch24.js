// 耶利米書第二十四章：兩筐無花果；好無花果；壞無花果
import { bg, glint, later, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, role, thing } from './proverbstage.js';
import { way } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { templeCourt } from './temple.js';

async function twoBasketsOfFigs() {
  // 王和工匠都被帶到巴比倫去了，城裡安靜了好多。聖殿門口放著兩個籃子：一籃無花果又香又甜，一籃爛得不能吃
  templeCourt(SKY.morning, { stage: 4, centre: at(4, 7), pillars: true, mood: 'still' }); const prophet = role('耶利米', [-0.4, -1.4], { pose: 'side' }), good = thing('figbasket:0', [0.9, 1.1], -0.5, { scale: fit(0.62, 0.76) }), bad = thing('figbasket:1', [2.5, 3.8], -0.5, { scale: fit(0.62, 0.76) }); await arrive(CENTRE, '走到聖殿的門口');
  await tell(1, 1, { '耶哥尼雅': () => { const king = role('約雅斤', [-7, -13], { pose: 'side', garb: 'dim', z: 0.3 }), smiths = folk(['mason', [-8, -14.6], 0.2, 'dim'], ['cutter', [-9, -16], 0.4, 'dim']); king.named(4); [king, ...smiths].forEach(person => { person.sp = 2.4; bg(walkTo(person, at(11, 19), person.p.z)); }); play('step'); }, '兩筐無花果': () => { glint(good.p.x, 1.8, -0.3, '#ffe2a0', 20); glint(bad.p.x, 1.8, -0.3, '#a8a088', 12); play('chime'); } });
  await tell(2, 3, { '極好的無花果': () => { glint(good.p.x, 2, -0.2, '#e8b8ff', 30); play('harp'); }, '極壞的無花果': () => { bad.tip(0.06, 0.3); play('low'); }, '你看見甚麼': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '好的極好': () => { prophet.named(2); prophet.face('up'); play('pop'); } }, { endHold: 3 }); await close();
}

async function theGoodFigs() {
  // 大家以為，被帶走的人最可憐。上帝說：他們像好的無花果，我會看著他們，帶他們回來，給他們一顆認識我的心。他們會用全部的心，回到我身邊
  babylonCanal(SKY.dawn, { mood: 'strings' }); const people3 = exiles([[-0.4, -1.2], [0.5, 0.4], [1.3, 1.8], [2.1, 3.2], [2.9, 4.6]]), basket = thing('figbasket:0', [3.8, 6.4], -0.6, { scale: fit(0.5, 0.64) }); void basket; await arrive(CENTRE, '走到巴比倫的河邊');
  await tell(4, 6, { '如這好無花果': () => { glint(at(3.8, 6.4), 1.8, -0.4, '#e8b8ff', 30); play('chime'); }, '眷顧他們': () => { heaven(at(1.3, 1.8), { rest: 0.5 }).pulse(7); play('light'); }, '領他們歸回': () => { way((t, bend) => [at(5, 10) - t * fit(14, 26), 0.8 + Math.sin(t * 5) * 0.2 * bend], { wide: 1 }).lit(1, 3); play('harp'); }, '栽植他們': 'rise' });
  await tell(7, 7, { '認識我的心': () => { people3.forEach((person, index) => later(index * 0.3, () => { heart(person, { power: 1.3 }).beat(); play('heart'); })); }, '作我的子民': () => { people3.comfort('up'); play('harp'); }, '一心歸向我': () => { lightsRise([1.3, 1.8], { count: 50, wide: 4 }); tune([0, 4, 7, 9, 12], 0.3); } }, { endHold: 3.4 }); await close();
}

async function theBadFigs() {
  // 留在城裡的人，還有逃到埃及的人，以為自己運氣好。上帝說：他們像那籃爛掉的無花果，會在各國被丟過來、丟過去
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.8 }); const king = role('西底家王', [1.6, 2.6], { pose: 'side', left: true }), nobles = folk(['prince', [2.6, 4.2], -0.8, 'crimson'], ['wealthy', [3.5, 5.8], -0.7, 'plum']), basket = thing('figbasket:1', [0.4, 0.3], -0.4, { scale: fit(0.56, 0.7) }); nobles.forEach(person => person.face('side', true)); await arrive(CENTRE, '回到耶路撒冷的街上');
  await tell(8, 10, { '猶大王西底家': () => { king.named(2.4); play('horn'); }, '在埃及地': 'step', '壞得不可吃': () => { basket.tip(1.1, 0.8); play('thud'); }, '拋來拋去': () => { wind(120, 24); play('wind'); king.face('glum'); nobles.forEach(person => person.face('glum')); }, '凌辱、笑談': 'low', '刀劍、饑荒': () => { skyTo('ash', 4); play('drum'); }, '之地滅絕': () => { setMood('silent'); play('breath'); scrollLine(24); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [twoBasketsOfFigs, theGoodFigs, theBadFigs];
