// 耶利米書第四十九章：亞捫人的山谷；孤兒和寡婦；高高的鷹巢；大馬士革；無門無閂；以攔的弓
import { Actor, Beast, bg, fire, glint, later, petals, play, setMood, tween, wind } from './kit.js';
import { greatEagle, prowler, scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, thing } from './proverbstage.js';
import { breathe, way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { whirlwind } from './prophets.js';
import { quake } from './battle.js';

async function theFlowingValleyOfAmmon() {
  // 亞捫人的山谷有水，有綠樹，他們說：誰能來到我們這裡呢？打仗的喊聲響起來，大家在籬笆中間跑來跑去。可是後來，上帝說，他們也會回家
  land('morning', 'gilead', 'land', { hill: 1.8, grass: 480, flowers: 0.3, trees: ['oak', 'willow'] }); const brook = way((t, bend) => [at(-6, -15) + t * fit(12, 30), -2.6 + Math.sin(t * 6) * 0.4 * bend], { wide: 1, colour: '#3c7ca0', gold: '#b8e4f4' }), proud = folk(['ammonite', [0.8, 0.8], -0.6, 'plum'], ['princess', [1.8, 2.6], -0.8, 'rose']), fence = thing('palisade', [3.6, 6], -1.8, { scale: fit(0.6, 0.8) }); void brook; void fence; await arrive(CENTRE, '走進有水的山谷');
  await tell(1, 3, { '沒有後嗣嗎': 'chime', '打仗的喊聲': () => { play('horn'); play('drum'); quake(0.18, 2); proud.forEach(person => person.face('glum')); }, '跑來跑去': () => { proud.forEach((person, index) => { person.sp = 3.4; bg((async () => { for (let i = 0; i < 3; i++) await walkTo(person, at(0.6 + index + (i % 2) * 1.6, 0.6 + index * 1.6 + (i % 2) * 2.6), person.p.z, i % 2 > 0); })()); }); play('step'); } });
  await tell(4, 6, { '誰能來到': () => { proud[0].face('up'); play('horn'); }, '必被趕出': () => { skyTo('storm', 2.4); proud.forEach(person => { person.sp = 3; bg(walkTo(person, at(9, 16), person.p.z)); }); play('wind'); }, '亞捫人歸回': () => { skyTo('dawn', 3); setMood('hold'); proud.forEach((person, index) => { person.sp = 3; bg(walkTo(person, at(0.8 + index, 0.8 + index * 1.8), person.p.z, true)); }); heaven(at(1.4, 1.8), { rest: 0.4 }).pulse(7); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function orphansAndWidows() {
  // 說以東的話也很重。可是中間，有一句話小小的，像一盞燈：把你的孤兒留下來，我來照顧；你的寡婦，可以靠著我
  land('dusk', 'seir', 'grief', { hill: 2, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); const widow = folk(['widow', [0.8, 0.8], -0.6, 'sack'])[0], children = folk(['boy', [1.6, 2.2], -0.4, 'dim', 0.64], ['girl', [2.2, 3.2], -0.5, 'dim', 0.58]), wise = shades([['elder', at(3.4, 5.6), -2], ['judge', at(4.2, 7), -2.2]]); widow.face('glum'); children.forEach(child => child.face('glum')); await arrive(CENTRE, '走進以東的紅色山谷');
  await tell(7, 9, { '再沒有智慧嗎': () => { wise.forEach(person => person.face('glum')); play('low'); }, '要轉身逃跑': () => { wise.forEach(person => { person.sp = 2.6; bg(walkTo(person, at(10, 18), person.p.z)); }); play('step'); }, '剩下些葡萄': 'chime' });
  await tell(10, 11, { '歸於無有': 'wind', '撇下孤兒': () => { setMood('strings'); children.forEach(child => { child.face('up'); heart(child, { power: 1.2 }).beat(); }); heaven(at(1.4, 1.9), { rest: 0.6 }).pulse(9); play('light'); }, '可以倚靠我': () => { widow.face('up'); heart(widow, { power: 1.4 }).beat(); lightsAround(widow, { count: 6 }); play('harp'); } });
  await tell(12, 13, { '一定要喝': () => { const cup = thing('wrathcup', [3.4, 5.6], -0.8, { scale: 0.5, hidden: true, y: 1.6 }); cup.show(0.8, 'clang'); }, '波斯拉': 'thunder', '永遠的荒場': 'wind' }, { endHold: 3 }); await close();
}

async function nestLikeTheEagle() {
  // 以東人住在好高好高的山洞裡，像大鷹把窩搭在山頂。他們想：這麼高，誰抓得到我？大鷹飛起來了，獅子從河邊走上來了，地在搖
  land('gold', 'seir', 'hold', { hill: 2.4, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); const cliff = new Actor('highrock', at(3, 5.4), -2.8, { scale: fit(1.1, 1.4) }), nest = thing('nest', [3, 5.4], -2.6, { scale: 0.6, y: fit(4.8, 5.6) }), herald = folk(['messenger', [-6, -12], -0.6, 'ochre'])[0]; void cliff; await arrive(CENTRE, '走到高高的山崖下');
  await tell(14, 15, { '使者被差往': () => { herald.sp = 3.6; bg(walkTo(herald, at(0.4, 0), herald.p.z)); play('step'); }, '起來爭戰': 'horn', '在列國中為最小': 'low' });
  await tell(16, 18, { '高高搭窩': () => { glint(nest.p.x, nest.p.y + 0.6, -2.4, '#ffe2a0', 24); play('bird'); herald.face('up'); }, '拉下你來': () => { bg(nest.to(nest.p.x - 0.6, 0.9, 1.4).then(() => { play('thud'); quake(0.18); })); play('wind'); }, '所多瑪、蛾摩拉': 'low' });
  await tell(19, 22, { '像獅子從約旦河': () => { prowler('lion', [-5, -12], [-1.6, -4], { z: -1.8, seconds: 4 }); }, '地就震動': () => { quake(0.4, 3); play('rumble'); }, '如大鷹飛起': () => { greatEagle([5, 12], [-5, -12], { seconds: 4.4 }); herald.face('bow'); } }, { endHold: 3.2 }); await close();
}

async function damascusTheCityOfJoy() {
  // 大馬士革，好漂亮、好多花園的城。壞消息來了，城裡的人像海浪一樣，心一直翻，靜不下來。街上的燈，一盞一盞滅了
  village({ ...SKY.gold, place: 'aram' }, { start: CENTRE - 14, well: null, mood: 'city', spacing: 5.4 }); const lamps = [[-1.4, -3.6], [2.4, 4.2], [4, 7.6]].map(([phone, wide], index) => lampOn([phone, wide], -1.8, { lit: true, main: index === 1 })), folks = folk(['naaman', [0.6, 0.6], -0.7, 'azure'], ['maid', [1.5, 2.1], -0.8, 'rose'], ['aramean', [3.2, 5.6], -0.7, 'plum']); await arrive(CENTRE, '走進大馬士革');
  await tell(23, 25, { '凶惡的信息': () => { play('horn'); folks.forEach(person => person.face('glum')); }, '不得平靜': () => { quake(0.12, 3); play('whale'); }, '轉身逃跑': () => { folks.forEach((person, index) => { person.sp = 3; later(index * 0.3, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); }, '被撇棄了呢': 'flute' });
  await tell(26, 27, { '默默無聲': () => { setMood('silent'); lamps.forEach((lamp, index) => later(index * 0.6, () => { lamp.out(); play('breath'); })); skyTo('dusk', 3); }, '使火著起': () => { fire(at(3, 5.4), -4.6, 1.6, 0.9, 1); skyTo('ember', 3); play('fire'); } }, { endHold: 3 }); await close();
}

async function noGatesAndNoBars() {
  // 曠野裡的人住在帳棚裡，沒有城門，也不鎖門，養著好多駱駝和羊。他們以為不會有事。夜裡，四面八方都有人喊叫，帳棚倒了，駱駝被牽走了
  land('dusk', 'arabia', 'still', { hill: 1, grass: 60, flowers: 0, trees: ['palm', 'palm'] }); const tents = [[-2.8, -6.6], [2.4, 4], [4.2, 7.8]].map(([phone, wide], index) => new Actor('broadtent', at(phone, wide), -3.4 - index % 2, { scale: fit(0.44, 0.56) })), camels = [[0.2, -0.6], [1.6, 2]].map(([phone, wide], index) => new Beast('camel', at(phone, wide), -1.4 - index * 0.4, { s: 0.8 })), sheep = [[0.9, 0.8], [3.2, 5.4]].map(([phone, wide]) => new Beast('sheep', at(phone, wide), -0.8, { s: 0.54 })); await arrive(CENTRE, '走到沒有門的帳棚中間');
  await tell(28, 30, { '上基達去': 'horn', '並駱駝為自己掠去': () => { camels.forEach(camel => { camel.sp = 2; camel.rest = true; bg(camel.go(at(9, 17), camel.p.z)); }); play('step'); }, '四圍都有驚嚇': () => { quake(0.2, 2); play('drum'); skyTo('night', 3, { stars: 1.4 }); }, '逃奔遠方': 'wind' });
  await tell(31, 33, { '無門無閂': () => { play('breath'); }, '必成為擄物': () => { sheep.forEach(one => { one.sp = 1.8; one.rest = true; bg(one.go(at(9, 17), one.p.z)); }); play('sheep'); }, '野狗的住處': () => { tents.forEach((tent, index) => later(index * 0.4, () => { bg(tween(0.8, t => { tent.mesh.scale.y = 1 - t * 0.6; })); play('thud'); })); later(1.4, () => prowler('fox', [-5, -11], [0.6, 0.6], { z: -1.4, s: 0.6, seconds: 4, sound: 'low' })); setMood('silent'); } }, { endHold: 3.4 }); await close();
}

async function theBowOfElam() {
  // 以攔人最會射箭。啪，那把弓斷了。天的四邊吹來四陣風，把他們吹到每一個國家去。可是最後又是那一句：到末後，我要讓他們回家
  land('storm', 'shinar', 'war', { hill: 1.6, grass: 140, flowers: 0, trees: ['palm', 'stump'] }); const bow = thing('elambow:0', [1.6, 2.2], -0.4, { scale: fit(0.7, 0.8), y: fit(2.8, 2.4), glow: 0.14 }), archers = folk(['raider', [0.2, -0.4], -0.8, 'saffron'], ['raider', [3, 4.8], -0.8, 'crimson'], ['officer', [3.8, 6.4], -1, 'plum']); breathe(bow, 0.06); await arrive(CENTRE, '走到遠遠的以攔');
  await tell(34, 36, { '論以攔的話': 'horn', '折斷以攔人的弓': () => { bow.setArt('elambow:1'); play('crack'); quake(0.24); glint(bow.p.x, 4, 0, '#ecc48c', 30); archers.forEach(person => person.face('glum')); }, '使四風': () => { wind(160, 30); [-1, 1, -1, 1].forEach((side, index) => later(index * 0.4, () => { const gust = whirlwind(at(side * 3.4, side * 7), { z: -3 - index * 0.4 }); gust.to(0.34, 1); later(7, () => gust.to(0, 1.4)); })); play('wind'); }, '沒有一國不到': () => { archers.forEach((person, index) => { person.sp = 3; bg(walkTo(person, index % 2 ? at(9, 17) : at(-8, -15), person.p.z, index % 2 === 0)); }); } });
  await tell(37, 39, { '烈怒臨到': 'thunder', '設立我的寶座': () => { heaven(at(1.6, 2.2), { rest: 0.6 }).pulse(9); bow.hide(0.8); play('light'); }, '以攔人歸回': () => { skyTo('dawn', 4); setMood('hold'); archers.forEach((person, index) => { person.sp = 3; person.face('side'); bg(walkTo(person, at(0.8 + index * 0.9, 0.8 + index * 1.5), person.p.z, index % 2 > 0)); }); petals(30, CENTRE, 18); play('harp'); scrollLine(49); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [theFlowingValleyOfAmmon, orphansAndWidows, nestLikeTheEagle, damascusTheCityOfJoy, noGatesAndNoBars, theBowOfElam];
