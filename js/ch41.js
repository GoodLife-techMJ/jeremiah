// 耶利米書第四十一章：一起吃飯；八十個人；田間的糧食；基遍的大水旁；金罕寓
import { Actor, bg, fade, fire, later, play, setMood, vanish, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { perfumeAt } from './garden.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { way } from './psalmland.js';
import { nightRoom, shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cheer } from './kingdom.js';
import { davidsGate } from './citadel.js';

async function theMealAtMizpah() {
  // 桌上有餅，有葡萄，燈點得亮亮的。基大利請以實瑪利和十個人吃飯。飯還沒有吃完，燈就熄了。桌子空空的，有一個杯子倒在地上
  nightRoom(CENTRE, { mood: 'rest', bed: 40, lamp: at(-2.6, -5.6) - CENTRE, dim: 1, extras: false }); const table = thing('longtable', [1.6, 2.4], 0.1, { scale: fit(0.42, 0.52) }), governor = role('基大利', [0.8, 0.8], { pose: 'side', z: -0.7 }), guests = shades([['officer', at(1.8, 2.6), -0.8], ['soldier', at(2.6, 4), -0.9], ['soldier', at(3.4, 5.4), -0.8]]), dishes = [['bread', 1.1, 1.5], ['cup', 1.8, 2.6], ['bread', 2.4, 3.6]].map(([art, phone, wide]) => thing(art, [phone, wide], 0.2, { scale: 0.36, y: fit(1.5, 1.7) })); void table; guests.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進亮著燈的屋子');
  await tell(1, 1, { '以實瑪利帶著十個人': 'step', '一同吃飯': () => { governor.named(2.2); governor.face('down'); play('harp'); } });
  await tell(2, 3, { '起來': () => { setMood('silent'); bg(fade(1, 1)); play('breath'); later(1, () => { governor.leave(0.1); guests.forEach(person => person.leave(0.1)); dishes[0].hide(0.1); dishes[2].hide(0.1); dishes[1].p.set(at(0.6, 0.4), 0.9, 0.3); dishes[1].mesh.rotation.z = 1.4; }); later(3, () => bg(fade(0.2, 2))); }, '為全地省長的': 'low', '迦勒底兵丁': 'breath' }, { endHold: 3.4 }); await close();
}

async function eightyPilgrims() {
  // 第二天，八十個人從北方走來，拿著素祭和香，要去已經燒掉的聖殿禮拜。以實瑪利一邊走一邊假哭：來見基大利吧！他們跟著進城去了，城門關上，再也沒有出來
  davidsGate({ ...SKY.mist, place: 'mizpah' }, { mood: 'still', centre: at(4.4, 8) }); const deceiver = shades([['officer', at(3, 5), -1]])[0]; await arrive(CENTRE, '走到米斯巴的城門外');
  await tell(4, 5, { '無人知道': 'breath', '八十人': () => { passAcross([['father', 'sack'], ['elder', 'sack'], ['youth', 'sack'], ['man', 'sack'], ['father', 'dim'], ['elder', 'dim']], { from: fit(-7, -13), to: fit(2, 3), speed: 1.8, gap: fit(0.8, 1.2), z: -0.6 }); play('step'); }, '素祭和乳香': () => { perfumeAt([0, -1], -0.5, { kind: 'spice', y: 1.4 }); play('flute'); } });
  await tell(6, 7, { '隨走隨哭': () => { deceiver.sp = 1.2; bg(walkTo(deceiver, at(1.8, 2.8), -1, true)); play('low'); }, '你們可以來見': () => { words(deceiver, { p: { x: at(0, -1), y: 1, z: -0.6 } }, 'false', { count: 20 }); }, '到了城中': 'creak', '拋在坑中': () => { setMood('silent'); play('thud'); skyTo('ash', 3); bg(fade(0.7, 1.6)); later(2.4, () => bg(fade(0, 2))); } }, { endHold: 3.4 }); await close();
}

async function storesHiddenInTheField() {
  // 有十個人說：不要殺我們，我們有麥子、油和蜜，藏在田裡。以實瑪利就住手了。剩下的人，連小孩子和公主，都被他帶走，往亞捫去
  land('ash', 'judea', 'grief', { hill: 1.2, grass: 160, flowers: 0, trees: ['stump', 'stump'] }); const pit = thing('well', [3, 5], -1.6, { scale: 0.8 }), men = folk(['father', [0.6, 0.6], -0.6, 'sack'], ['elder', [1.4, 1.8], -0.8, 'sack']), jars = [['sack:1', -0.4], ['oiljar', 0.1], ['jarrow', 0.6]]; void pit; men.forEach(person => person.face('bow')); await arrive(CENTRE, '走到田邊的一口坑旁');
  await tell(8, 9, { '不要殺我們': () => { men.forEach(person => person.face('pray')); play('heart'); }, '藏在田間': () => { jars.forEach(([art, offset], index) => later(index * 0.3, () => thing(art, [offset - 0.8, offset * 2 - 2.4], -0.3, { scale: 0.36, hidden: true }).show(0.5, 'pop'))); }, '他住了手': () => { men.forEach(person => person.face('glum')); play('breath'); }, '填滿了坑': () => { setMood('silent'); play('low'); wind(30, 12); } });
  await tell(10, 10, { '眾公主': () => { men.forEach(person => bg(vanish(person, 0.8))); passAcross([['princess', 'dim'], ['maid', 'dim'], ['girl', 'dim'], ['mother', 'sack'], ['elder', 'dim'], ['boy', 'dim']], { from: fit(-7, -13), to: fit(7, 13), speed: 1.1, gap: fit(0.9, 1.3), z: -0.7 }); play('flute'); }, '往亞捫人那裡去': 'step' }, { endHold: 4 }); await close();
}

async function theGreatPoolAtGibeon() {
  // 約哈難聽見了，帶著人追到基遍的大水池旁邊。被抓走的人遠遠看見他，高興得跳起來，全部轉過身，跑回來了
  land('noon', 'upland', 'war', { hill: 1.6, grass: 320, flowers: 0, trees: ['olive', 'oak'] }); thing('stonepool', [2.2, 3.6], -2.2, { scale: fit(0.6, 0.8) }); const captives = folk(['princess', [2, 3], -0.7, 'rose'], ['mother', [2.8, 4.4], -0.9, 'dim'], ['girl', [3.5, 5.6], -0.6, 'dim', 0.66]), captain = role('約哈難', [-6, -12], { pose: 'side' }), bandits = shades([['officer', at(4.6, 7.6), -1.2], ['soldier', at(5.2, 9), -1.4]]); captives.forEach(person => person.face('glum')); await arrive(CENTRE, '走到大水池旁邊');
  await tell(11, 12, { '所行的一切惡': 'low', '帶領眾人前往': () => { captain.sp = 3.4; bg(walkTo(captain, at(-0.6, -1.6), captain.p.z)); play('step'); later(1.8, () => captain.named(2.4)); }, '基遍的大水旁': 'horn' });
  await tell(13, 15, { '就都歡喜': () => { cheer(captives, at(2.6, 4.2), { flowers: 30 }); play('harp'); }, '都轉身歸': () => { captives.forEach((person, index) => { person.sp = 3; later(index * 0.2, () => bg(walkTo(person, at(0.4 + index * 0.8, 0.2 + index * 1.3), person.p.z, true))); }); play('step'); }, '逃往亞捫人': () => { bandits.forEach(person => { person.sp = 3.4; bg(walkTo(person, at(11, 19), person.p.z)); }); play('wind'); } }, { endHold: 3.2 }); await close();
}

async function afraidOfTheChaldeans() {
  // 大家得救了，可是心裡又開始害怕：省長被殺了，巴比倫王一定會來報仇！他們停在伯利恆旁邊的客店，看著南邊的路，那條路，通到埃及
  land('dusk', 'bethlehem', 'hold', { hill: 1.2, grass: 280, flowers: 0, trees: ['olive', 'fig'] }); new Actor('house:2', at(-3, -7), -3.4, { scale: fit(0.6, 0.76) }); const captain = role('約哈難', [0.4, 0.4], { pose: 'side' }), group = folk(['mother', [-0.6, -1.4], -0.8, 'dim'], ['boy', [-1.2, -2.6], -0.5, 'sun', 0.66], ['elder', [1.6, 2.2], -0.9, 'wool']); fire(at(1, 1.2), -0.4, 1, 0.5, 1); group.forEach(person => person.face('sit')); const road = way((t, bend) => [at(1, 1.4) + t * fit(8, 15), 0.6 + Math.sin(t * 4) * 0.3 * bend], { wide: 1 }); await arrive(CENTRE, '走到客店外面的火堆');
  await tell(16, 18, { '都奪回來': () => { group.forEach(person => heart(person, { power: 0.9 }).beat()); play('chime'); }, '金罕寓': 'step', '要進入埃及去': () => { captain.face('side'); road.lit(1, 3); play('wind'); }, '懼怕迦勒底人': () => { captain.named(2.2); captain.face('glum'); skyTo('night', 3, { stars: 1 }); setMood('silent'); play('low'); scrollLine(41); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [theMealAtMizpah, eightyPilgrims, storesHiddenInTheField, theGreatPoolAtGibeon, afraidOfTheChaldeans];
