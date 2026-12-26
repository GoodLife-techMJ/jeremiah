// 耶利米書第三十七章：他們走了嗎；便雅憫門；私下問他；一個餅
import { bg, later, play, setMood, tally } from './kit.js';
import { guardCourt, northRiders, scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { daysGoBy } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { prisonCell } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { farTown } from './town.js';
import { cheer } from './kingdom.js';
import { cedarHall, davidsGate } from './citadel.js';
import { quake } from './battle.js';

async function haveTheyReallyGone() {
  // 埃及的軍隊來了，圍城的敵人就先走開。城牆上的人高興得歡呼：敵人走了！耶利米說：不要騙自己，他們會再回來
  land('morning', 'salem', 'city', { hill: 1, grass: 300, flowers: 0.1, trees: ['olive', 'stump'] }); farTown(at(-1.8, -4.4), -8, { scale: fit(0.56, 0.76), wings: 1, seed: 37 }); const riders = northRiders(fit(4, 7), { spot: [1.2, 2], z: -6.4 }), prophet = role('耶利米', [0.4, 0.4], { pose: 'side' }), priests = folk(['priest', [1.8, 2.6], -0.7, 'linen'], ['officer', [2.7, 4.1], -0.9, 'azure']); priests.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到城外的耶利米身邊');
  await tell(1, 3, { '代替約雅敬': 'horn', '都不聽從': 'low', '西番雅': () => { callOut(priests[0], '西番雅', 2.4); play('step'); }, '禱告耶和華': () => { priests.forEach(person => person.face('bow')); play('flute'); } });
  await tell(4, 5, { '在民中出入': 'step', '已經從埃及出來': 'horn', '拔營離開': () => { riders.forEach(horse => { horse.sp = 1.6; horse.rest = true; horse.face?.(1); bg(horse.go(horse.p.x + fit(9, 16), horse.p.z)); }); cheer(priests, at(2.2, 3.3), { flowers: 20 }); play('cymbal'); } });
  await tell(6, 10, { '必回埃及本國': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); prophet.face('up'); play('light'); }, '必再來攻打': () => { play('drum'); quake(0.14, 2); priests.forEach(person => person.face('glum')); }, '不要自欺': () => { prophet.named(2.2); prophet.face('side'); play('thunder'); }, '從帳棚裡起來': 'low', '用火焚燒這城': () => { skyTo('dust', 3); setMood('silent'); play('fire'); } }, { endHold: 3 }); await close();
}

async function arrestedAtTheGate() {
  // 耶利米想回家鄉看看自己的地，走到城門口，守門的官抓住他：你要去投靠敵人！耶利米說：沒有這回事。沒有人聽他說，把他打了，關進地下的牢房
  davidsGate({ ...SKY.noon }, { mood: 'war', centre: at(4, 7) }); const prophet = role('耶利米', [-0.4, -1.6], { pose: 'side' }), captain = role('護衛長', [2.2, 3.4], { pose: 'side', left: true, garb: 'iron', label: '伊利雅' }), travellers = folk(['father', [-1.8, -4], -1, 'clay'], ['mother', [-2.6, -5.6], -1.2, 'teal']); travellers.forEach(person => person.face('side')); await arrive(CENTRE, '走到便雅憫門');
  await tell(11, 12, { '拔營離開': 'step', '要往便雅憫地去': () => { prophet.sp = 1.4; bg(walkTo(prophet, at(0.8, 1.2), prophet.p.z)); travellers.forEach((person, index) => { person.sp = 1.4; bg(walkTo(person, at(-0.6 - index * 0.8, -1.4 - index * 1.4), person.p.z)); }); play('step'); } });
  await tell(13, 14, { '伊利雅，是': () => { callOut(captain, '伊利雅', 2.4); play('clang'); }, '投降迦勒底人哪': () => { words(captain, prophet, 'harsh', { count: 24 }); play('drum'); }, '這是謊話': () => { prophet.named(2.2); play('breath'); }, '不聽他的話': () => { captain.sp = 2; bg(walkTo(captain, at(1.7, 2.2), captain.p.z, true)); prophet.face('glum'); play('thud'); } }, { endHold: 0.6 });
  const cell = await changeScene(() => { prisonCell(CENTRE, { mood: 'grief', light: 0.6 }); const captive = role('耶利米', [0.8, 0.8], { pose: 'sit' }); standBy(CENTRE); return captive; });
  await tell(15, 16, { '首領惱怒': 'low', '囚在文士': () => { play('creak'); cell.face('sit'); }, '囚了多日': () => { bg(tally('牢房裡', 0, 40, '日', 3)); setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function askedInSecret() {
  // 有一天晚上，王偷偷派人把耶利米帶進宮裡，小聲地問：上帝有沒有說什麼？耶利米說：有。王不敢看他。耶利米說：那些說敵人不會來的先知，現在在哪裡？
  cedarHall({ dim: true, mood: 'still', throne: at(3.4, 6) }); const king = role('西底家王', [2.2, 3.4], { pose: 'side', left: true, z: -0.9 }), prophet = role('耶利米', [0.4, 0.4], { pose: 'side', z: -0.7 }); prophet.wear?.('sack'); lampOn([1.3, 1.9], -1.2, { lit: true, main: true }); await arrive(CENTRE, '輕輕走進夜裡的王宮');
  await tell(17, 17, { '私下問他': () => { king.named(2.4); play('breath'); }, '臨到沒有': () => { words(king, prophet, 'many', { count: 12 }); }, '「有！」': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(7); prophet.face('up'); play('light'); }, '你必交在': () => { king.face('glum'); play('thunder'); } });
  await tell(18, 19, { '甚麼事上得罪你': () => { prophet.face('side'); play('flute'); }, '現今在哪裡呢': () => { king.face('down'); setMood('silent'); play('low'); } }, { endHold: 3.2 }); await close();
}

async function aLoafEveryDay() {
  // 耶利米求王，不要把他送回地牢。王答應了，讓他住在院子裡，每天給他一個餅。圍城的日子越來越久，餅越來越少，可是每天，都還有一個
  guardCourt('dawn', { mood: 'hold' }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'pray' }), baker = folk(['youth', [8, 14], -0.9, 'ochre'])[0], loaf = thing('bread', [1.3, 1.6], -0.3, { scale: 0.5, y: 1, hidden: true }); await arrive(CENTRE, '走到院子裡');
  await tell(20, 20, { '求你現在垂聽': 'flute', '死在那裡': () => { prophet.face('bow'); play('breath'); } });
  await tell(21, 21, { '西底家王下令': 'horn', '每天從餅舖街': () => { baker.sp = 3; bg(walkTo(baker, at(2.1, 2.9), baker.p.z, true)); play('step'); }, '取一個餅給他': () => { loaf.show(0.6, 'pop'); prophet.face('side'); heart(prophet, { power: 1.1 }).beat(); }, '餅用盡了': () => { bg(daysGoBy([SKY.noon, SKY.dusk, SKY.night, SKY.dawn], 0.8)); later(2, () => loaf.size(0.7, 1)); play('low'); }, '仍在護衛兵': () => { prophet.face('sit'); heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('harp'); scrollLine(37); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [haveTheyReallyGone, arrestedAtTheGate, askedInSecret, aLoafEveryDay];
