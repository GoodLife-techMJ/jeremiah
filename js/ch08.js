// 耶利米書第八章：星月之下；天上的候鳥；假的筆；沒有果子；夏令已完；基列的乳香
import { Actor, Beast, bg, glint, later, petals, play, setMood, wind } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { exiles } from './isaiahlands.js';
import { perfumeAt } from './garden.js';
import { seasonTree } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { moonByNight, stirDust } from './psalmland.js';
import { birdFlight, nightRoom, skyTo } from './psalmthings.js';
import { glide } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { grainField } from './land.js';
import { quake } from './battle.js';

async function beneathTheMoonAndStars() {
  // 夜裡，山邊的石洞門被打開了，裡面空空的。月亮、星星靜靜地照著。從前他們拜月亮、拜星星；現在月亮和星星，一句話也沒有說
  land('deepnight', 'ridge', 'grief', { hill: 2, grass: 120, flowers: 0, trees: ['stump', 'olive'], stars: 2 }); moonByNight(-0.1, 0.24); [[1.4, 1.8], [3.8, 6.6]].forEach(([phone, wide], index) => new Actor('opentomb', at(phone, wide), -2.4 - index * 0.4, { scale: fit(0.72, 0.9) - index * 0.08 })); const prophet = role('耶利米', [-0.6, -1.6], { pose: 'glum' }); await arrive(CENTRE, '走到山邊的石洞前');
  await tell(1, 3, { '從墳墓中取出來': () => { quake(0.12); play('rumble'); stirDust(at(1.6, 2.2), 30, 5); }, '拋散在日頭': () => { prophet.face('up'); play('breath'); }, '天上眾星': () => { glint(CENTRE, fit(9, 6.4), -5, '#cfe0ff', 50); play('star'); }, '不再收殮': 'low', '寧可揀死': () => { prophet.face('bow'); weep(prophet, 5); play('flute'); } }, { endHold: 3 }); await close();
}

async function theStorkKnowsHerTime() {
  // 鸛鳥知道什麼時候該回家，斑鳩、燕子、白鶴也都知道。天一涼，就一群一群飛走，時候到了又飛回來。可是我的百姓，卻不知道要回來
  land('gold', 'lakes', 'still', { hill: 1.2, grass: 520, flowers: 0.4, trees: ['willow', 'fig'] }); const people3 = folk(['man', [1.4, 2.2], -0.6, 'ochre'], ['woman', [2.3, 3.8], -0.8, 'plum']), prophet = role('耶利米', [-0.4, -1], { pose: 'side' }), horse = new Beast('horse', at(8, 14), -3, { flip: true, s: 0.8 }); people3.forEach(person => person.face('side')); await arrive(CENTRE, '走到湖邊的草地');
  await tell(4, 5, { '人跌倒': () => { people3[0].face('bow'); play('thud'); later(1.4, () => people3[0].face('side')); }, '不再轉來嗎': () => { play('breath'); }, '不肯回頭': 'low' });
  await tell(6, 7, { '我留心聽': () => { setMood('silent'); heaven(CENTRE, { rest: 0.4 }).pulse(5); }, '如馬直闖': () => { horse.sp = 6; horse.rest = true; bg(horse.go(at(-10, -17), -3)); play('rumble'); }, '空中的鸛鳥': () => { setMood('strings'); for (let i = 0; i < 9; i++) later(i * 0.24, () => birdFlight([at(-8, -14) - (i % 3), 6 + (i % 4) * 0.7, -6 - i % 3], [at(9, 16), 9 + (i % 4) * 0.7, -9], { kind: 'stork', seconds: 9, scale: 0.8 })); play('bird'); }, '斑鳩燕子': () => { prophet.face('up'); people3.forEach(person => person.face('up')); [0, 1, 2, 3].forEach(index => later(index * 0.4, () => glide('swallow', [at(9, 15), 4 + index * 0.6, -3], [at(-9, -15), 6 + index * 0.4, -4], { seconds: 6, scale: 0.4 }))); }, '卻不知道': () => { people3.forEach(person => person.face('side')); prophet.face('glum'); play('flute'); } }, { endHold: 3.2 }); await close();
}

async function theLyingPen() {
  // 一個人坐在桌子前面寫字，寫得好漂亮，寫的卻都是假的。另一個人對受傷的人說：平安了，平安了！其實傷口一直在流血
  nightRoom(CENTRE, { mood: 'hold', bed: 40, lamp: at(3.2, 6) - CENTRE, dim: 1, extras: false }); thing('writingtable', [1.6, 2.4], -1.2, { scale: fit(0.7, 0.84) }); const scribe = folk(['scribe', [1.6, 2.4], -1.7, 'plum'])[0], page = thing('openletter', [1.6, 2.4], -0.8, { scale: 0.5, y: 2.6, hidden: true }), wise = folk(['elder', [2.9, 4.6], -1.2, 'wool'])[0], hurt = folk(['youth', [-0.6, -1.6], -0.6, 'dim'])[0]; scribe.face('dig'); wise.face('side', true); hurt.face('sit'); await arrive(CENTRE, '走進文士的屋子');
  await tell(8, 9, { '我們有智慧': () => { wise.face('down'); play('chime'); }, '文士的假筆': () => { page.show(0.8, 'scribble'); later(1.8, () => { page.mat.color.set('#8c88a8'); play('low'); }); }, '驚惶': () => { scribe.face('glum'); wise.face('glum'); }, '還有甚麼智慧': () => { page.hide(0.8); play('breath'); } });
  await tell(10, 12, { '一味地貪婪': 'clang', '輕輕忽忽': () => { wise.sp = 1.6; bg(walkTo(wise, at(0.4, 0.2), -0.7, true)); play('step'); }, '平安了': () => { words(wise, hurt, 'false', { count: 16 }); play('flute'); }, '其實沒有平安': () => { hurt.face('glum'); weep(hurt, 6); play('low'); }, '必致跌倒': 'thud' }, { endHold: 2.8 }); await close();
}

async function noFigsOnTheTree() {
  // 葡萄樹上沒有葡萄，無花果樹上沒有果子，葉子一片一片掉下來。大家躲進城裡，坐著不說話。北邊的馬在噴氣，連地都在抖
  land('dusk', 'drycanaan', 'grief', { hill: 1, grass: 200, flowers: 0, trees: ['stump', 'olive'] }); const tree = seasonTree(at(2.6, 4.4), -1.8, { stage: 2 }), sitters = folk(['father', [0.2, -0.2], -0.6, 'dim'], ['mother', [1.1, 1.2], -0.7, 'dim'], ['boy', [-0.6, -1.6], -0.5, 'dim', 0.74]); sitters.forEach(person => person.face('sit')); await arrive(CENTRE, '走到沒有果子的樹下');
  await tell(13, 15, { '必沒有葡萄': 'wind', '葉子也必枯乾': () => { tree.turn(3); petals(60, CENTRE, 18, ['#c87830', '#e0a040', '#a05828']); play('wind'); }, '靜坐不動': () => { setMood('silent'); }, '苦膽水': () => { const cup = thing('handbowl', [0.6, 0.4], -0.2, { scale: 0.4, y: 1.3 }); cup.tip(0.4, 0.6); play('splash'); }, '指望平安': () => { sitters[1].face('up'); play('breath'); }, '受了驚惶': 'low' });
  await tell(16, 17, { '馬噴鼻氣': () => { northRiders(fit(4, 8), { spot: [5, 11], z: -8 }).ride(fit(4, 7), 5); quake(0.24, 3); }, '吞滅這城': 'drum', '毒蛇': () => { const snake = thing('snake:coil', [3.4, 5.8], -0.5, { scale: 0.7, hidden: true }); snake.show(0.8, 'low'); sitters.forEach(person => person.face('glum')); } }, { endHold: 2.8 }); await close();
}

async function theSummerIsEnded() {
  // 麥子收完了，夏天也過完了。我們還是沒有得救。很遠、很遠的地方傳來哭聲：上帝不在錫安了嗎？耶利米聽見了，心都快要碎了
  grainField({ ...SKY.dusk }, { start: CENTRE - 14, wheat: [[at(-9, -18), at(-7, -14)]], mood: 'strings' }); [[1.2, 1.8], [2.6, 4.4], [3.8, 7]].forEach(([phone, wide], index) => new Actor('stubble', at(phone, wide), -1.6 - index * 0.6, { scale: 0.8 })); const prophet = role('耶利米', [0, -0.6], { pose: 'glum' }), sheaf = thing('sheaf', [2, 3.2], -0.8, { scale: 0.7 }); void sheaf; await arrive(CENTRE, '走進收割完的麥田');
  await tell(18, 19, { '我有憂愁': () => { prophet.named(2.2); heart(prophet, { power: 1.2 }).beat(); play('heart'); }, '極遠之地': () => { exiles([[3.4, 6.4], [4.2, 7.8], [5, 9.2]], { z: -4.6 }); play('flute'); }, '不在錫安嗎': () => { prophet.face('up'); play('breath'); }, '惹我發怒': 'thunder' });
  await tell(20, 20, { '麥秋已過': () => { skyTo('ember', 3); wind(40, 16); play('wind'); }, '夏令已完': () => { skyTo('night', 4, { stars: 1 }); }, '還未得救': () => { setMood('silent'); prophet.face('sit'); play('flute'); } }, { endHold: 3.2 }); await close();
}

async function balmOfGilead() {
  // 他們受傷了，耶利米也跟著痛。基列那裡，樹上會流出香香的藥，那裡也有醫生呀。為什麼我的百姓，還沒有好起來呢
  land('mist', 'gilead', 'grief', { hill: 1.8, grass: 420, flowers: 0.1, trees: ['oak', 'olive'] }); const tree = new Actor('veg:oak', at(3, 5), -2.2, { scale: fit(0.8, 1) }), jar = thing('perfumejar:good', [1.8, 2.8], -0.6, { scale: 0.8 }), healer = folk(['sage', [2.6, 4], -0.8, 'wool'])[0], hurt = folk(['youth', [0.2, -0.4], -0.6, 'dim'], ['maid', [-0.7, -2], -0.7, 'dim']), prophet = role('耶利米', [1, 1], { pose: 'side', left: true, z: -0.8 }); void tree; hurt.forEach(person => person.face('sit')); healer.face('side', true); await arrive(CENTRE, '走到基列的樹下');
  await tell(21, 22, { '我也受了損傷': () => { prophet.face('bow'); heart(prophet, { power: 1.3 }).beat(); weep(prophet, 8); play('heart'); }, '豈沒有乳香': () => { perfumeAt([1.8, 2.8], -0.5, { kind: 'myrrh' }); glint(jar.p.x, 1.8, -0.3, '#ffe2a0', 40); play('chime'); }, '豈沒有醫生': () => { healer.face('down'); play('breath'); }, '不得痊癒呢': () => { prophet.face('up'); setMood('silent'); play('flute'); skyTo('dusk', 4); scrollLine(8); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [beneathTheMoonAndStars, theStorkKnowsHerTime, theLyingPen, noFigsOnTheTree, theSummerIsEnded, balmOfGilead];
