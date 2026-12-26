// 耶利米書第三十章：都寫在書上；雅各遭難；不要懼怕；沒有良藥；醫好你的傷痕；歡樂的聲音
import { Actor, bg, glint, later, petals, play, setMood } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { way } from './psalmland.js';
import { nightRoom, skyTo, tune } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, village } from './town.js';
import { onHead } from './land.js';
import { cheer } from './kingdom.js';
import { bolt } from './citadel.js';
import { whirlwind } from './prophets.js';
import { quake } from './battle.js';

async function writeItAllInABook() {
  // 上帝說：把我對你說過的話，全部寫在書上。因為有一天，我會帶大家回家，要讓他們記得，這是我早就答應過的
  nightRoom(CENTRE, { mood: 'strings', bed: 40, lamp: at(3, 5.2) - CENTRE, dim: 1, extras: false }); thing('writingtable', [1.6, 2.4], -1.1, { scale: fit(0.64, 0.78) }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'side', z: -0.8 }), scroll = thing('openscroll', [1.6, 2.4], -0.6, { scale: 0.46, y: 2.2 }); await arrive(CENTRE, '走進夜裡的小屋');
  await tell(1, 3, { '臨到耶利米': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.4 }).pulse(6); play('light'); }, '都寫在書上': () => { prophet.face('dig'); for (let i = 0; i < 4; i++) later(i * 0.7, () => play('scribble')); glint(scroll.p.x, 2.8, -0.4, '#ffe2a0', 30); }, '被擄的人歸回': () => { heart(prophet, { power: 1.2 }).beat(); play('harp'); }, '得這地為業': 'chime' }, { endHold: 3 }); await close();
}

async function jacobsTrouble() {
  // 遠遠地，傳來發抖的聲音。連最勇敢的男人，臉都白了，用手撐著腰。那是很可怕的一天。可是最後一句說：他必被救出來
  land('deepnight', 'moabhills', 'war', { hill: 1.8, grass: 120, flowers: 0, trees: ['stump', 'stump'], stars: 0.6 }); const men = folk(['man', [0, -0.8], -0.6, 'dim'], ['father', [0.9, 0.8], -0.8, 'clay'], ['youth', [1.8, 2.4], -0.6, 'moss'], ['soldier', [2.7, 4], -0.9, 'iron']); men.forEach(person => person.face('side')); await arrive(CENTRE, '走進黑漆漆的夜裡');
  await tell(4, 7, { '聽見聲音': () => { play('low'); quake(0.12, 3); men.forEach(person => person.face('glum')); }, '用手掐腰': () => { men.forEach((person, index) => later(index * 0.3, () => person.face('bow'))); play('drum'); }, '無日可比': () => { bolt(at(3.4, 6.4)); play('thunder'); }, '必被救出來': () => { setMood('silent'); heaven(at(1.4, 1.6), { rest: 0.7 }).pulse(8); men.forEach(person => person.face('up')); play('light'); } }, { endHold: 3.4 }); await close();
}

async function doNotFearMyServantJacob() {
  // 上帝把他們脖子上的軛折斷，把繩子解開。祂說：雅各啊，不要怕。我從很遠的地方來救你，我跟你在一起
  land('dawn', 'steppe', 'hold', { hill: 1, grass: 360, flowers: 0.2, trees: ['acacia', 'olive'] }); const captives = folk(['father', [0.2, -0.2], -0.6, 'dim'], ['mother', [1.3, 1.8], -0.8, 'dim'], ['elder', [2.4, 3.8], -0.6, 'dim']); const yokes = captives.map(person => { person.face('glum'); return onHead(person, 'woodyoke:0', { scale: 0.42, dy: 1.28 }); }); await arrive(CENTRE, '走到戴著軛的人旁邊');
  await tell(8, 9, { '折斷仇敵的軛': () => { captives.forEach((person, index) => later(index * 0.5, () => { yokes[index].remove(); const piece = thing('woodyoke:1', person.p.x - CENTRE, -0.1, { scale: 0.42, y: 1.8 }); bg(piece.to(piece.p.x, 0.78, 0.5)); play('crack'); person.face('up'); })); quake(0.18); }, '扭開他的繩索': 'chime', '王大衛': () => { play('horn'); } });
  await tell(10, 11, { '不要懼怕': () => { heaven(CENTRE + 1, { rest: 0.5 }).pulse(8); play('light'); }, '從遠方拯救你': () => { way((t, bend) => [at(5, 10) - t * fit(10, 20), 0.9 + Math.sin(t * 5) * 0.2 * bend], { wide: 1.1 }).lit(1, 3); play('harp'); }, '平靖安逸': () => { petals(30, CENTRE, 18); captives.forEach(person => heart(person, { power: 1 }).beat()); }, '我與你同在': () => { play('heart'); }, '從寬懲治': 'low' }, { endHold: 3 }); await close();
}

async function noMedicineForYou() {
  // 有一個人受了很重的傷，沒有人來看他，沒有人幫他包起來，也沒有藥。以前說愛他的朋友，一個一個都把他忘了
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.6 }); const hurt = folk(['man', [0.8, 0.8], -0.6, 'dim'])[0], friends = folk(['prince', [2.2, 3.4], -0.8, 'purple'], ['merchant', [3, 4.8], -0.9, 'azure']), jar = thing('perfumejar', [0.1, -0.4], -0.3, { scale: 0.4 }); hurt.face('bow'); friends.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到受傷的人身邊');
  await tell(12, 13, { '無法醫治': () => { play('low'); heart(hurt, { colour: 'rose', power: 0.6 }).beat(); }, '纏裹': () => { play('breath'); }, '沒有醫治的良藥': () => { bg(jar.hide(1)); play('thud'); } });
  await tell(14, 15, { '都忘記你': () => { friends.forEach((person, index) => { person.sp = 1.4; later(index * 0.4, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); }, '罪孽甚大': 'low', '因損傷哀號': () => { skyTo('night', 3, { stars: 1 }); weep(hurt, 6); play('flute'); } }, { endHold: 3 }); await close();
}

async function iWillHealYourWounds() {
  // 上帝說：別人不管你，我管。大家都說你是沒有人要的錫安，我要醫好你。一道光照在那個人身上，他慢慢坐起來，站起來了
  village({ ...SKY.night, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.6 }); const hurt = folk(['man', [0.8, 0.8], -0.6, 'dim'])[0], light = heaven(at(0.8, 0.8), { rest: 0.2 }); hurt.face('bow'); await arrive(CENTRE, '走回受傷的人身邊');
  await tell(16, 17, { '必被吞吃': 'thunder', '成為掠物': 'low', '必使你痊癒': () => { light.pulse(9); setMood('strings'); play('light'); lightsAround(hurt, { count: 7 }); }, '醫好你的傷痕': () => { hurt.face('sit'); later(1.2, () => { hurt.wake?.('up'); hurt.face('up'); }); heart(hurt, { power: 1.4 }).beat(); play('harp'); }, '無人來探問': () => { skyTo('dawn', 4); petals(36, CENTRE, 18); play('chime'); } }, { endHold: 3.4 }); await close();
}

async function songsFromTheRebuiltCity() {
  // 帳棚又搭起來了，城又蓋起來了，裡面傳出唱歌、感謝的聲音。最後，暴風吹向做壞事的人；上帝要做的事，一件都不會少
  land('gold', 'salem', 'pipe', { hill: 1.1, grass: 460, flowers: 0.5, trees: ['olive', 'fig'] }); const city = farTown(at(2.8, 5), -8, { scale: fit(0.62, 0.84), wings: 2, seed: 30 }), tents = [[-3, -6.6], [3.8, 8]].map(([phone, wide]) => new Actor('broadtent', at(phone, wide), -3, { scale: fit(0.44, 0.56), birth: 0.001 })), singers = folk(['dancer', [0.2, 0], -0.6, 'sun'], ['mother', [1.2, 1.6], -0.8, 'teal'], ['girl', [1.8, 2.8], -0.5, 'plum', 0.66], ['father', [2.6, 4.2], -0.8, 'clay']); void city; await arrive(CENTRE, '走到新蓋好的城外');
  await tell(18, 20, { '帳棚歸回': () => { tents.forEach((tent, index) => later(index * 0.5, () => bg(tent.birth(1.4)))); play('rise'); }, '感謝和歡樂': () => { cheer(singers, at(1.4, 2), { flowers: 40 }); tune([0, 4, 7, 9, 12, 9, 12], 0.22); play('cymbal'); }, '他們的兒女': 'pop' });
  await tell(21, 24, { '他們的君王': 'horn', '就近我': () => { singers.forEach(person => person.face('pray')); heaven(at(1.4, 2), { rest: 0.5 }).pulse(6); play('light'); }, '作你們的': 'harp', '好像暴風': () => { skyTo('storm', 2.4); whirlwind(at(4, 8), { z: -3.4 }).to(1, 1.6); play('wind'); }, '必不轉消': 'thunder', '你們要明白': () => { skyTo('dawn', 4); singers.forEach(person => person.face('up')); play('chime'); scrollLine(30); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [writeItAllInABook, jacobsTrouble, doNotFearMyServantJacob, noMedicineForYou, iWillHealYourWounds, songsFromTheRebuiltCity];
