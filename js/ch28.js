// 耶利米書第二十八章：二年之內；阿們；折斷的軛；鐵的軛
import { bg, glint, later, petals, play, setMood, tally, vanish } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, folk, heart, land, role, thing } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { onHead } from './land.js';
import { cheer } from './kingdom.js';
import { templeCourt } from './temple.js';
import { quake } from './battle.js';

const wearYoke = person => onHead(person, 'woodyoke:0', { scale: 0.5, dy: 1.28 });

async function withinTwoYears() {
  // 哈拿尼雅也是先知，衣服比較漂亮，聲音比較大。他說：好消息！兩年，只要兩年，全部的東西和人就都會回來！大家都拍手了
  templeCourt(SKY.gold, { stage: 4, centre: at(4, 7), pillars: true, mood: 'city' }); const rival = role('哈拿尼雅', [2, 3], { pose: 'down', z: -0.8 }), prophet = role('耶利米', [-0.6, -1.6], { pose: 'side' }), crowd = folk(['father', [3.2, 5.2], -0.6, 'clay'], ['mother', [4, 6.6], -0.8, 'teal'], ['priest', [0.8, 1], -1.1, 'linen']); wearYoke(prophet); crowd.forEach((person, index) => person.face('side', index < 2)); await arrive(CENTRE, '走到聖殿前的人群');
  await tell(1, 2, { '哈拿尼雅': () => { rival.named(2.6); play('horn'); }, '已經折斷': () => { rival.face('up'); play('crack'); } });
  await tell(3, 4, { '二年之內': () => { bg(tally('只要', 0, 2, '年', 1.4)); play('chime'); }, '都帶回此地': () => { cheer(crowd, at(2.6, 4), { flowers: 40 }); play('cymbal'); }, '耶哥尼雅': 'flute', '巴比倫王的軛': () => { tune([0, 4, 7, 9, 12], 0.22); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function amenMayItBeSo() {
  // 耶利米說：阿們！我也好希望是這樣。他的眼睛裡有一點光。然後他慢慢地說：可是，說平安的先知，要等平安真的來了，才知道是不是真的
  templeCourt(SKY.gold, { stage: 4, centre: at(4, 7), pillars: true, mood: 'still' }); const rival = role('哈拿尼雅', [2.4, 3.8], { pose: 'side', left: true, z: -0.8 }), prophet = role('耶利米', [0.4, 0.4], { pose: 'side' }), crowd = folk(['elder', [-0.8, -2.2], -0.8, 'wool'], ['mother', [3.6, 6], -0.9, 'teal']); wearYoke(prophet); crowd[0].face('side'); crowd[1].face('side', true); await arrive(CENTRE, '走到兩位先知中間');
  await tell(5, 6, { '先知耶利米當著': () => { prophet.named(2.2); play('breath'); }, '阿們': () => { prophet.face('up'); heart(prophet, { power: 1.3 }).beat(); play('harp'); }, '帶回此地': () => { weep(prophet, 4); play('flute'); } });
  await tell(7, 9, { '你應當聽': () => { prophet.face('side'); play('horn'); }, '從古以來': () => { crowd[0].face('down'); play('low'); }, '到話語成就': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '耶和華所差來的': () => { rival.face('glum'); play('chime'); } }, { endHold: 3 }); await close();
}

async function heBrokeTheYoke() {
  // 哈拿尼雅走過來，把耶利米脖子上的軛拿下來，啪的一聲折斷了，丟在地上。大家又歡呼起來。耶利米沒有說話，他轉過身，自己走了
  templeCourt(SKY.dusk, { stage: 4, centre: at(4, 7), pillars: true, mood: 'hold' }); const rival = role('哈拿尼雅', [2, 3], { pose: 'side', left: true, z: -0.8 }), prophet = role('耶利米', [0.4, 0.4], { pose: 'side' }), yoke = wearYoke(prophet), crowd = folk(['father', [3.2, 5.2], -0.6, 'clay'], ['youth', [4, 6.6], -0.8, 'moss']); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到人群中間');
  await tell(10, 11, { '取下來': () => { bg(walkTo(rival, at(1.3, 1.6), -0.8, true)); later(0.8, () => { yoke.drop(); const pieces = thing('woodyoke:0', [1, 1], -0.2, { scale: 0.6, y: 2.4 }); later(0.7, () => { pieces.setArt('woodyoke:1'); play('crack'); quake(0.2); glint(pieces.p.x, 2.6, 0, '#ecc48c', 24); later(0.4, () => bg(pieces.to(pieces.p.x, 0.78, 0.4).then(() => play('thud')))); }); }); play('step'); }, '二年之內': () => { cheer(crowd, at(3.4, 5.6), { flowers: 20 }); play('cymbal'); }, '尼布甲尼撒的軛': 'horn', '耶利米就走了': () => { setMood('silent'); prophet.sp = 1.1; bg(walkTo(prophet, at(-7, -14), prophet.p.z, true)); play('step'); } }, { endHold: 4 }); await close();
}

async function aYokeOfIron() {
  // 過了幾天，上帝叫耶利米回去說：你折斷了木頭的軛，換來的是鐵的。哈拿尼雅，上帝沒有差你來，你讓大家相信了謊話。那一年的秋天，哈拿尼雅就過世了
  land('ash', 'salem', 'hold', { hill: 0.9, grass: 200, flowers: 0, trees: ['olive', 'stump'] }); const rival = role('哈拿尼雅', [2.2, 3.4], { pose: 'side', left: true, z: -0.8 }), prophet = role('耶利米', [0, -0.8], { pose: 'side' }), iron = thing('ironyoke', [1.1, 1.3], -0.4, { scale: 0.8, y: 3, hidden: true }); thing('woodyoke:1', [1.2, 1.6], -0.2, { scale: 0.5 }); await arrive(CENTRE, '走到折斷的軛旁邊');
  await tell(12, 14, { '臨到耶利米': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '折斷木軛': 'crack', '換了鐵軛': () => { iron.show(0.8, 'clang'); later(0.8, () => bg(iron.to(iron.p.x, 0.9, 0.5).then(() => { play('clang'); quake(0.24); }))); rival.face('glum'); }, '總要服事他': 'drum' });
  await tell(15, 17, { '並沒有差遣你': () => { rival.named(2.2); rival.face('down'); play('thunder'); }, '倚靠謊言': 'low', '叫你去世': () => { setMood('silent'); play('breath'); }, '當年七月間': () => { skyTo('dusk', 3); petals(40, CENTRE, 18, ['#c87830', '#a05828', '#e0a040']); bg(vanish(rival, 2.4)); }, '就死了': () => { prophet.face('glum'); play('flute'); scrollLine(28); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [withinTwoYears, amenMayItBeSo, heBrokeTheYoke, aYokeOfIron];
