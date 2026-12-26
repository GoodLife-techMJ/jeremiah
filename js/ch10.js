// 耶利米書第十章：林中的木頭；永遠的王；鋪張穹蒼；帳棚毀壞；行路的腳步
import { Actor, bg, glint, later, play, setMood, tween, wind } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { mistBank } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { skyCurtain } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { harbour } from './temple.js';
import { grazing } from './ashheap.js';
import { quake } from './battle.js';

async function aTreeFromTheForest() {
  // 工人在樹林裡砍下一棵樹，刻一刻，貼上金子銀子，再用釘子釘牢，不然它會倒。它不會說話，不會走路，還要人抬著走。你們不要怕它
  land('morning', 'cedars', 'land', { hill: 1.4, grass: 420, flowers: 0.1, trees: ['cedar', 'cedar', 'pine'] }); const log = thing('woodidol:0', [2, 3], -1.1, { scale: fit(0.84, 1) }), cutter = folk(['cutter', [0.8, 0.9], -0.8, 'moss'], ['mason', [3.2, 5.2], -0.9, 'ash']); cutter[0].face('smith'); cutter[1].face('side', true); await arrive(CENTRE, '走進樹林裡');
  await tell(1, 3, { '不要效法列國': () => { heaven(CENTRE, { rest: 0.4 }).pulse(4); play('light'); }, '為天象驚惶': 'star', '用斧子砍伐': () => { for (let i = 0; i < 4; i++) later(i * 0.4, () => { play('crack'); glint(at(1.4, 2), 1.8, -0.8, '#ecc48c', 8); }); }, '造成偶像': () => { log.setArt('woodidol:1'); play('chime'); } });
  await tell(4, 5, { '用金銀妝飾': () => { log.setArt('woodidol:2'); glint(log.p.x, 2.6, -0.8, '#ffd860', 40); play('clang'); }, '釘子和錘子': () => { cutter[1].face('smith', true); for (let i = 0; i < 4; i++) later(i * 0.35, () => play('thud')); }, '不能說話': () => { cutter.forEach(person => person.face('down')); setMood('silent'); play('breath'); }, '有人抬著': () => { cutter[0].sp = 1; cutter[1].sp = 1; bg(walkTo(cutter[0], at(1.4, 2.1), -0.9)); bg(walkTo(cutter[1], at(2.6, 3.9), -1, true)); bg(tween(1.4, t => { log.p.y = log.p.y * (1 - t) + 1.4 * t; })); play('creak'); }, '不要怕它': () => { log.tip(1.3, 0.7); play('crash'); } }, { endHold: 2.8 }); await close();
}

async function theEverlastingKing() {
  // 有人從很遠的地方運來銀子、金子，做漂亮的衣服給木頭穿。可是只有耶和華是真的、活的神。祂一生氣，連大地都會抖
  harbour({ ...SKY.gold }, { mood: 'city', ship: at(3.6, 7.4), near: 1.6 }); const smiths = folk(['merchant', [1.2, 1.8], -0.7, 'plum'], ['mason', [2.2, 3.4], -0.8, 'teal']), silver = thing('ingots', [0.4, 0.2], -0.4, { scale: 0.7 }), robe = thing('colourrobe', [1.7, 2.6], -1.6, { scale: 0.7 }), prophet = role('耶利米', [-0.8, -2], { pose: 'side' }); void silver; void robe; smiths.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到卸貨的海邊');
  await tell(6, 8, { '沒有能比你的': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('harp'); }, '萬國的王': 'horn', '不過是木頭': () => { thing('woodidol:2', [2.8, 4.6], -0.9, { scale: 0.6, hidden: true }).show(0.7, 'thud'); } });
  await tell(9, 10, { '從他施帶來': () => { glint(at(0.4, 0.2), 1.4, -0.2, '#e8f0ff', 30); play('clang'); }, '藍色紫色': 'pop', '是活　神': () => { heaven(CENTRE, { rest: 0.7 }).pulse(9); setMood('hold'); play('light'); }, '大地震動': () => { quake(0.34, 3); play('thunder'); smiths.forEach(person => person.face('bow')); prophet.face('pray'); } }, { endHold: 3 }); await close();
}

async function heStretchedOutTheHeavens() {
  // 祂用能力造大地，用智慧把天鋪開。祂一出聲，天上就有好多水在滾；祂叫雲升上來，叫閃電跟著雨，叫風從倉庫裡跑出來
  land('night', 'highland', 'sky', { hill: 2, grass: 420, flowers: 0.2, trees: ['pine', 'oak'], stars: 1.4 }); const veil = skyCurtain(CENTRE, { colour: '#5c88d8' }), prophet = role('耶利米', [0, -0.6], { pose: 'up' }), idol = thing('idol', [2.2, 3.4], -0.8, { scale: 0.7 }); await arrive(CENTRE, '走上夜裡的高山');
  await tell(11, 13, { '必從地上': 'low', '創造大地': () => { quake(0.12, 2); play('rise'); }, '鋪張穹蒼': () => { bg(veil.open(1, 3)); play('star'); }, '多水激動': () => { play('bigsplash'); rainfall().fall(0.6, 2); }, '雲霧從地極上騰': () => { skyTo('storm', 3); mistBank([2, 3], -3, { wide: 8, high: 2 }); }, '造電隨雨': () => { bolt(at(3, 6)); play('thunder'); later(0.8, () => bolt(at(-2, -5))); }, '帶出風來': () => { wind(120, 24); play('wind'); } });
  await tell(14, 16, { '並無氣息': () => { glint(idol.p.x, 1.6, -0.6, '#8c8c9c', 8); play('breath'); }, '必被除滅': () => { idol.tip(1.5, 0.4); play('crash'); }, '造作萬有的主': () => { skyTo('dawn', 4); heaven(prophet.p.x, { rest: 0.6 }).pulse(6); heart(prophet, { power: 1.2 }).beat(); play('harp'); } }, { endHold: 3 }); await close();
}

async function myTentIsDestroyed() {
  // 收拾東西吧，要離開家了。帳棚倒了，繩子斷了，孩子走遠了，再也沒有人幫忙把帳棚撐起來。北邊有聲音，敵人來了
  land('dusk', 'pasture', 'grief', { hill: 1.2, grass: 380, flowers: 0, trees: ['acacia', 'olive'] }); const tent = new Actor('tent:1', at(2.6, 4.2), -2.2, { scale: fit(0.84, 1) }), mother = folk(['mother', [1, 1.2], -0.6, 'dim'])[0], children = folk(['boy', [1.8, 2.6], -0.6, 'sky', 0.72], ['girl', [0.2, 0], -0.5, 'sun', 0.7]), bundle = thing('bundle', [0.6, 0.6], -0.3, { scale: 0.6 }), flock = grazing(['sheep', 'goat', 'sheepb'], [[at(-1, -2.6), -1.6], [at(3.8, 6.8), -1], [at(-2, -5), -2]]); void bundle; mother.face('side'); await arrive(CENTRE, '走到一頂帳棚前');
  await tell(17, 19, { '收拾你的財物': () => { mother.face('dig'); play('pop'); }, '用機弦甩出去': () => { wind(90, 22); play('wind'); }, '我受損傷': () => { mother.face('sit'); weep(mother, 6); play('flute'); }, '必須忍受': 'heart' });
  await tell(20, 22, { '我的帳棚毀壞': () => { bg(tween(1.2, t => { tent.mesh.scale.y = 1 - t * 0.84; })); stirDust(tent.p.x, 30, 4); play('crash'); }, '離我出去': () => { children.forEach((person, index) => { person.sp = 1.1; person.garb = 'dim'; later(index * 0.4, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); }, '羊群也都分散': () => { flock.forEach?.((beast, index) => { const animal = beast.go ? beast : null; if (animal) { animal.sp = 2.4; bg(animal.go(at(index % 2 ? 10 : -10, index % 2 ? 17 : -17), animal.p.z - 1)); } }); play('sheep'); }, '敵人來了': () => { northRiders(fit(4, 8), { spot: [6, 12] }).ride(fit(4, 7), 4); play('horn'); } }, { endHold: 2.8 }); await close();
}

async function aManCannotDirectHisSteps() {
  // 耶利米一個人走在路上。他說：上帝啊，我知道，人走路，不是自己就能決定方向的。請祢管教我，但是輕輕地，不要在生氣的時候
  land('gold', 'steppe', 'still', { hill: 1, grass: 380, flowers: 0.2, trees: ['acacia', 'olive'] }); const path = way((t, bend) => [at(-9, -16) + t * fit(18, 32), 0.2 - t * 2 + Math.sin(t * 9) * 0.7 * bend], { wide: 1.2 }), prophet = role('耶利米', [-0.6, -1.8], { pose: 'side', z: -0.3 }); await arrive(CENTRE, '走到彎彎的路上');
  await tell(23, 24, { '不由自己': () => { prophet.named(2.2); prophet.sp = 0.8; bg(walkTo(prophet, at(1, 1.6), -0.6)); play('step'); }, '定自己的腳步': () => { bg(path.lit(1, 4)); heaven(at(1, 1.6), { rest: 0.4 }).pulse(5); play('light'); }, '從寬懲治我': () => { prophet.face('pray'); heart(prophet, { power: 1.1 }).beat(); play('harp'); }, '歸於無有': 'breath' });
  await tell(25, 25, { '不認識你的列國': () => { skyTo('dusk', 4); play('drum'); }, '他們吞了雅各': 'low', '變為荒場': () => { prophet.face('glum'); wind(30, 14); play('wind'); scrollLine(10); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [aTreeFromTheForest, theEverlastingKing, heStretchedOutTheHeavens, myTentIsDestroyed, aManCannotDirectHisSteps];
