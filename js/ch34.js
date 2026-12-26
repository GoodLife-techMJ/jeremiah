// 耶利米書第三十四章：兩座堅固城；宣告自由；反悔；守不住的約
import { bg, fire, glint, later, play, setMood, tally, tween, wind } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, land, role, thing, words } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { farTown, village } from './town.js';
import { cheer } from './kingdom.js';
import { quake } from './battle.js';

async function onlyTwoStrongholdsLeft() {
  // 猶大的城，一座一座地倒了，夜裡只剩兩座城還點著火：拉吉和亞西加。耶利米去告訴王：你逃不掉，可是你不會死在刀下
  land('night', 'shephelah', 'war', { hill: 1.8, grass: 160, flowers: 0, trees: ['stump', 'oak'], stars: 0.8 }); const prophet = role('耶利米', [0.2, -0.4], { pose: 'side' }), king = role('西底家王', [1.8, 2.6], { pose: 'side', left: true }), beacons = [[-3.4, -8], [-1.4, -3.4], [2.2, 4.4], [4.4, 9.4]].map(([phone, wide], index) => fire(at(phone, wide), -8 - index % 2, 3.2, 0.5, 1)); await arrive(CENTRE, '走到夜裡的山頭上');
  await tell(1, 3, { '率領他的全軍': () => { play('drum'); quake(0.14, 3); }, '用火焚燒': 'fire', '必不能逃脫': () => { king.named(2.4); king.face('glum'); play('low'); }, '巴比倫王的眼': 'breath' });
  await tell(4, 5, { '還要聽耶和華的話': () => { prophet.named(2.2); prophet.face('up'); play('chime'); }, '平安而死': () => { heaven(king.p.x, { rest: 0.4 }).pulse(5); king.face('side'); play('light'); }, '必為你舉哀': 'flute' });
  await tell(6, 7, { '拉吉和亞西加': () => { [0, 3].forEach((index, turn) => later(turn * 0.6, () => bg(tween(1.2, t => { beacons[index].k = 1 - t; })))); play('horn'); }, '只剩下這兩座': () => { king.face('glum'); setMood('silent'); play('wind'); } }, { endHold: 3 }); await close();
}

async function libertyIsProclaimed() {
  // 王和大家說好了：把僕人都放回家吧！門打開了，僕人們放下水罐和磨子，跑出來，抱在一起。有人好久沒有看見自己的爸爸媽媽了
  village({ ...SKY.dawn, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.6 }); const king = role('西底家王', [-0.4, -1.4], { pose: 'side' }), servants = folk(['maid', [1.2, 1.5], -0.6, 'sack'], ['youth', [2.1, 3], -0.8, 'sack'], ['servant', [3, 4.6], -0.6, 'sack']); servants.forEach(person => person.face('bow')); thing('grindmill', [3.9, 6.4], -1.2, { scale: 0.6 }); await arrive(CENTRE, '走到王和僕人們面前');
  await tell(8, 10, { '宣告自由': () => { king.named(2.2); play('horn'); }, '自由出去': () => { servants.forEach((person, index) => later(index * 0.4, () => { person.face('up'); person.wear?.(['sun', 'moss', 'ochre'][index]); glint(person.p.x, 1.6, 0, '#ffe2a0', 24); })); play('harp'); }, '所有立約的首領': 'chime', '誰也不再叫他們': () => { cheer(servants, at(2.1, 3), { flowers: 40 }); tune([0, 4, 7, 9, 12], 0.24); }, '將他們釋放了': () => { servants.forEach((person, index) => { person.sp = 2.6; later(1 + index * 0.4, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); } }, { endHold: 4 }); await close();
}

async function theyChangedTheirMinds() {
  // 可是，敵人暫時走開了，大家就後悔了，把僕人又抓回來。剛剛打開的門，又關上了。上帝記得，祂以前就是這樣，把以色列人從當奴隸的地方帶出來的
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.6 }); const servants = folk(['maid', [1.6, 2.2], -0.6, 'sun'], ['youth', [2.5, 3.7], -0.8, 'moss'], ['servant', [3.4, 5.3], -0.6, 'ochre']), owners = folk(['prince', [0.2, -0.2], -0.8, 'purple'], ['merchant', [-0.6, -1.8], -0.9, 'azure']); owners.forEach(person => person.face('side')); await arrive(CENTRE, '走到被攔住的僕人旁');
  await tell(11, 11, { '反悔': () => { words(owners[0], servants[0], 'harsh', { count: 24 }); play('low'); }, '勉強他們': () => { servants.forEach((person, index) => later(index * 0.4, () => { person.wear?.('sack'); person.face('bow'); play('clang'); })); } });
  await tell(12, 14, { '從埃及地為奴之家': () => { pictureRow(['pyramid'], CENTRE, fit(5.8, 5), { size: fit(1.8, 2.2), colour: '#ffe2a0' }); play('harp'); }, '到第七年': () => { bg(tally('服事', 0, 7, '年', 2.4)); play('chime'); }, '不聽從我': 'low' });
  await tell(15, 16, { '看為正的事': () => { heaven(CENTRE + 1, { rest: 0.4 }).pulse(5); play('light'); }, '褻瀆我的名': () => { play('thunder'); owners.forEach(person => person.face('glum')); }, '仍為僕婢': () => { servants.forEach(person => weep(person, 4)); setMood('silent'); play('flute'); } }, { endHold: 3 }); await close();
}

async function aCovenantNotKept() {
  // 上帝說：你們不肯放人自由，那麼我也不再替你們擋住敵人了。走開的軍隊，會再回來。城門外，黑黑的一排人影，又轉過身來了
  land('dust', 'salem', 'hold', { hill: 1, grass: 160, flowers: 0, trees: ['stump', 'stump'] }); farTown(at(-1.6, -4), -8, { scale: fit(0.56, 0.76), wings: 1, seed: 34 }); const riders = northRiders(fit(4, 8), { spot: [2, 4], z: -6.4 }); void riders; const chiefs = folk(['prince', [0.4, 0.2], -0.7, 'purple'], ['priest', [1.3, 1.6], -0.9, 'linen']); await arrive(CENTRE, '走到城外的路上');
  await tell(17, 19, { '你們沒有聽從我': 'thunder', '自由於': () => { wind(80, 22); skyTo('storm', 3); play('wind'); }, '從其中經過': () => { play('low'); chiefs.forEach(person => person.face('glum')); }, '違背我的約': () => { quake(0.18); play('crack'); } });
  await tell(20, 22, { '仇敵和尋索': () => { chiefs.forEach(person => person.face('bow')); play('drum'); }, '暫離你們而去': () => { riders.ride?.(fit(4, 7), 5); riders.dust?.(4); }, '回到這城': () => { play('horn'); quake(0.2, 3); }, '用火焚燒': () => { skyTo('ember', 3); play('fire'); }, '無人居住': () => { setMood('silent'); skyTo('night', 4); play('wind'); scrollLine(34); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [onlyTwoStrongholdsLeft, libertyIsProclaimed, theyChangedTheirMinds, aCovenantNotKept];
