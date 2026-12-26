// 耶利米書第二十五章：二十三年；推磨的聲音；忿怒的杯；從高天吼叫；靜下來的羊圈
import { bg, later, play, setMood, tally, vanish, wind } from './kit.js';
import { prowler, scrollLine } from './jeremiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, lampOn, land, role, thing, words } from './proverbstage.js';
import { breathe, daysGoBy, stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { village } from './town.js';
import { bolt } from './citadel.js';
import { whirlwind } from './prophets.js';
import { farLights, lightAt, quake } from './battle.js';

async function twentyThreeYears() {
  // 二十三年了。耶利米從一個年輕人，講到頭髮都白了幾根，每天一大早就起來，把上帝的話說給大家聽。沒有人聽
  land('dawn', 'salem', 'still', { hill: 1, grass: 420, flowers: 0.2, trees: ['olive', 'fig'] }); const young = role('少年耶利米', [0.6, 0.6], { pose: 'side', scale: 0.94 }), crowd = folk(['man', [2, 3.2], -0.7, 'ochre'], ['woman', [2.8, 4.6], -0.9, 'plum'], ['elder', [3.6, 6], -0.7, 'wool']); crowd.forEach(person => person.face('side')); await arrive(CENTRE, '走到清晨的街上');
  const grown = role('耶利米', [0.6, 0.6], { pose: 'side', hidden: true });
  await tell(1, 3, { '約雅敬第四年': 'horn', '約西亞十三年': () => { young.named(2.2); play('chime'); }, '這二十三年': () => { bg(tally('二十三年', 1, 23, '年', 3)); bg(daysGoBy([SKY.noon, SKY.dusk, SKY.night, SKY.dawn], 0.8)); later(1.6, () => { young.leave(0.8); grown.appear(0.8); grown.named(2.6); }); play('harp'); }, '從早起來傳說': () => { words(grown, crowd[0], 'kind', { count: 26 }); play('light'); }, '沒有聽從': () => { crowd.forEach(person => person.face('up')); play('low'); } });
  await tell(4, 7, { '僕人眾先知': 'step', '各人當回頭': () => { grown.face('up'); heaven(grown.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '不加害與你們': 'heart', '沒有聽從我': () => { crowd.forEach((person, index) => { person.sp = 1.4; later(index * 0.2, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); }, '陷害自己': () => { grown.face('glum'); play('flute'); } }, { endHold: 2.8 }); await close();
}

async function theSoundOfTheMillstones() {
  // 每天早上，家家戶戶都有推磨的聲音；每天晚上，窗戶裡都有燈。有一天，磨聲停了，燈一盞一盞地熄掉，要等七十年
  village({ ...SKY.night, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'rest', spacing: 5.6 }); const mill = thing('grindmill', [1.2, 1.6], -0.6, { scale: 0.7 }), grinder = folk(['mother', [0.4, 0.4], -0.7, 'teal'])[0], lamps = [[2.6, 4.2], [-1, -2.8], [4, 7]].map(([phone, wide], index) => lampOn([phone, wide], -1.8, { lit: true, main: index === 0 })); void mill; grinder.face('dig'); await arrive(CENTRE, '走到亮著燈的街上');
  await tell(8, 10, { '北方的眾族': () => { play('drum'); quake(0.14, 2); }, '永久荒涼': 'low', '推磨的聲音': () => { grinder.face('down'); setMood('silent'); play('breath'); }, '燈的亮光': () => { lamps.forEach((lamp, index) => later(index * 0.8, () => { lamp.out(); play('breath'); })); } });
  await tell(11, 12, { '七十年': () => { bg(tally('七十年', 0, 70, '年', 4)); bg(daysGoBy([SKY.dawn, SKY.dusk, SKY.night, SKY.dawn, SKY.dusk], 0.9)); grinder.leave?.(1) || bg(vanish(grinder, 1)); play('wind'); }, '滿了以後': () => { play('horn'); heaven(CENTRE, { rest: 0.4 }).pulse(5); }, '巴比倫王和那國民': 'thunder' });
  await tell(13, 14, { '記在這書上': () => { thing('openscroll', [1.2, 1.6], -0.4, { scale: 0.5, y: 2.6, hidden: true }).show(0.8, 'scribble'); }, '作奴僕': 'low', '報應他們': 'drum' }, { endHold: 2.8 }); await close();
}

async function theCupOfWrath() {
  // 上帝交給耶利米一個杯子，裡面的酒，是祂的生氣。耶路撒冷先喝，然後是埃及、非利士、以東、摩押……一個國家，一個國家，都要喝
  land('ash', 'steppe', 'hold', { hill: 1.2, grass: 120, flowers: 0, trees: ['stump', 'stump'] }); const cup = thing('wrathcup', [0.4, 0.4], -0.2, { scale: 0.6, y: 3, glow: 0.24 }), prophet = role('耶利米', [0, -0.6], { pose: 'up' }); breathe(cup, 0.08); await arrive(CENTRE, '走到耶利米身邊');
  const kings = [['西底家王', '耶路撒冷'], ['法老', '埃及'], ['非利士', '非利士'], ['以東王', '以東'], ['米沙', '摩押'], ['希蘭', '泰爾'], ['波斯人', '以攔'], ['巴比倫王', '示沙克']], show = (index, hold = 3.6) => { const [who, label] = kings[index], king = who === '非利士' ? folk(['philistine', [2, 3], -0.8, 'crimson'])[0] : role(who, [2, 3], { pose: 'side', left: true, z: -0.8, hidden: true }); if (king.appear) king.appear(0.7); callOut(king, label, hold - 0.4); cup.to(at(1.4, 2.2), 2.4, 0.9); play('splash'); later(1.4, () => king.face('glum')); later(hold, () => { if (king.leave) king.leave(0.7); else bg(vanish(king, 0.7)); cup.to(at(0.4, 0.4), 3, 0.8); }); };
  await tell(15, 17, { '接這杯': () => { heaven(cup.p.x, { rest: 0.4 }).pulse(6); prophet.named(2.2); play('light'); }, '東倒西歪': () => { play('low'); quake(0.12); }, '接了這杯': () => { cup.to(at(0.3, 0.1), 2.3, 1); prophet.face('side'); play('chime'); } });
  await tell(18, 21, { '耶路撒冷和猶大': () => show(0, 5), '埃及王法老': () => show(1, 4.4), '非利士地': () => show(2, 5), '以東、': () => show(3, 2.6), '亞捫人': () => show(4, 3) });
  await tell(22, 26, { '泰爾的諸王': () => show(5, 4), '曠野雜族': () => { passAcross([['raider', 'camelhair'], ['amalekite', 'dim'], ['raider', 'clay']], { speed: 2.4, gap: 1, z: -2.6, shade: true }); play('step'); }, '以攔的諸王': () => show(6, 4), '天下地上的萬國': () => { const crowd = farLights(80); for (let i = 0; i < 46; i++) lightAt(crowd, at(-5, -14) + i / 45 * fit(11, 30), -9 - i % 6, { size: 1, lift: 0.6 + i % 4 * 0.2, delay: i * 0.03, colour: '#ff9060' }); play('drum'); }, '示沙克': () => show(7, 6) }, { endHold: 3.4 }); await close();
}

async function heRoarsFromOnHigh() {
  // 你們一定要喝！上帝從很高的天上大聲喊，聲音像踩葡萄的人的吶喊，一直傳到地的盡頭。暴風從這個國家，吹到那個國家
  land('storm', 'twomountains', 'war', { hill: 2.4, grass: 160, flowers: 0, trees: ['stump', 'pine'] }); const prophet = role('耶利米', [0, -0.8], { pose: 'up' }), nations = shades([['prince', at(2.2, 3.4), -1.4], ['judge', at(3, 4.8), -1.6], ['officer', at(3.8, 6.2), -1.4], ['merchant', at(4.6, 7.6), -1.6]], { colour: '#3c3850' }); nations.forEach(person => person.face('up')); await arrive(CENTRE, '走到打雷的山谷');
  await tell(27, 29, { '你們要喝': () => { play('horn'); nations.forEach(person => person.face('glum')); }, '不得再起來': 'thud', '你們一定要喝': () => { bolt(at(3, 6)); play('thunder'); }, '能盡免刑罰': 'low' });
  await tell(30, 33, { '從高天吼叫': () => { play('roar'); quake(0.36, 3); skyTo('deepnight', 1.4, { stars: 0 }); nations.forEach(person => person.face('bow')); }, '像踹葡萄': () => { play('drum'); play('step'); }, '達到地極': () => { play('horn'); wind(120, 26); }, '大暴風': () => { whirlwind(at(3.4, 6), { z: -3 }).to(1, 1.4); play('wind'); }, '必無人哀哭': () => { setMood('silent'); prophet.face('glum'); play('breath'); } }, { endHold: 2.8 }); await close();
}

async function thePeacefulFoldsFallSilent() {
  // 牧人在地上打滾、大哭，因為草都沒有了。本來熱熱鬧鬧的羊圈，一點聲音也沒有。只剩一個牧羊的袋子，掛在柵欄上，被風吹著
  land('dusk', 'pasture', 'grief', { hill: 1.2, grass: 200, flowers: 0, trees: ['acacia', 'stump'] }); const fold = thing('palisade', [2.4, 4], -1.8, { scale: fit(0.8, 1) }), herdsmen = folk(['father', [0.4, 0.2], -0.6, 'clay'], ['youth', [1.2, 1.6], -0.7, 'moss']), jar = thing('clayflask:0', [-0.8, -2.2], -0.3, { scale: 0.44 }); void fold; await arrive(CENTRE, '走到安靜的羊圈');
  await tell(34, 36, { '牧人哪': () => { herdsmen.forEach(person => weep(person, 6)); play('flute'); }, '滾在灰中': () => { herdsmen.forEach(person => { person.face('bow'); stirDust(person.p.x, 20, 2); }); }, '好像美器打碎': () => { jar.setArt('clayflask:1'); play('crash'); }, '牧人呼喊': 'horn', '變為荒場': 'wind' });
  await tell(37, 38, { '寂靜無聲': () => { setMood('silent'); herdsmen.forEach(person => person.face('sit')); play('breath'); }, '像獅子一樣': () => { prowler('lion', [7, 13], [4.2, 7.6], { z: -3, seconds: 4 }); }, '成為可驚駭的': () => { skyTo('night', 4, { stars: 1 }); play('low'); scrollLine(25); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [twentyThreeYears, theSoundOfTheMillstones, theCupOfWrath, heRoarsFromOnHigh, thePeacefulFoldsFallSilent];
