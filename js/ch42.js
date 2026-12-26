// 耶利米書第四十二章：或好或歹；過了十天；不要去埃及；還是沒有聽
import { Actor, bg, play, setMood, tally, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { daysGoBy, shieldOfLight, way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { quake } from './battle.js';

const CROWD = [['father', [1.8, 2.6], -0.7, 'clay'], ['mother', [2.6, 4], -0.9, 'teal'], ['boy', [3.2, 5.1], -0.5, 'sun', 0.66], ['elder', [3.9, 6.4], -0.8, 'wool']];

async function whetherGoodOrBad() {
  // 大人、小孩，全部都來了：耶利米，請你幫我們問上帝，我們該走哪一條路？他說好也聽，他說不好也聽，我們一定聽！
  land('dawn', 'bethlehem', 'still', { hill: 1.2, grass: 340, flowers: 0.1, trees: ['olive', 'fig'] }); const prophet = role('耶利米', [0, -0.6], { pose: 'side' }), captain = role('約哈難', [1, 1.2], { pose: 'side', left: true }), crowd = folk(...CROWD); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到耶利米和眾人面前');
  await tell(1, 3, { '約哈難，': () => { captain.named(2.2); play('step'); }, '從最小的到至大': () => { crowd.forEach(person => person.face('bow')); play('chime'); }, '剩下的極少': () => { bg(tally('百姓', 100, 6, '分', 2.6)); play('flute'); }, '所當走的路': () => { way((t, bend) => [at(-1, -2) + t * fit(6, 12), 0.6 + Math.sin(t * 5) * 0.3 * bend], { wide: 1 }).lit(1, 3); play('harp'); } });
  await tell(4, 6, { '毫不隱瞞': () => { prophet.named(2.2); prophet.face('up'); play('light'); }, '真實誠信的見證': 'horn', '無論是好是歹': () => { crowd.forEach(person => { person.face('pray'); heart(person, { power: 1 }).beat(); }); play('heart'); } }, { endHold: 3 }); await close();
}

async function afterTenDays() {
  // 一天，兩天，三天……耶利米等了十天，沒有自己亂說。第十天，上帝說話了：留在這裡吧！我會建立你們。不要怕巴比倫王，我與你們同在
  land('dusk', 'bethlehem', 'strings', { hill: 1.2, grass: 340, flowers: 0.1, trees: ['olive', 'fig'] }); const prophet = role('耶利米', [0, -0.6], { pose: 'pray' }), crowd = folk(...CROWD); crowd.forEach(person => person.face('sit')); await arrive(CENTRE, '走到禱告的耶利米旁邊');
  await tell(7, 9, { '過了十天': () => { bg(tally('等候', 0, 10, '天', 3.4)); bg(daysGoBy([SKY.night, SKY.dawn, SKY.dusk, SKY.night, SKY.dawn], 0.8)); play('star'); }, '臨到耶利米': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(8); prophet.face('up'); play('light'); }, '都叫了來': () => { crowd.forEach(person => person.face('side', true)); prophet.face('side'); play('step'); } });
  await tell(10, 12, { '我就建立你們': () => { const house = new Actor('house:2', at(-3, -7), -3, { scale: fit(0.6, 0.76), birth: 0.001 }); bg(house.birth(1.8)); play('rise'); }, '栽植你們': () => { bg(new Actor('tree:fig:2', at(4.6, 9), -2, { scale: fit(0.6, 0.76), birth: 0.001 }).birth(1.6)); play('dig'); }, '不要怕他': () => { shieldOfLight({ p: { x: at(2.6, 4), y: 0.8, z: -0.7 } }, { size: fit(3.4, 4.6) }); play('chime'); }, '憐憫你們': () => { crowd.forEach(person => heart(person, { power: 1.1 }).beat()); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function doNotGoToEgypt() {
  // 如果你們說：不要，我們要去埃及，那裡沒有戰爭，有麵包吃。那麼你們最怕的東西，會一直跟在後面，跟到埃及去
  land('dust', 'negev', 'hold', { hill: 1.2, grass: 90, flowers: 0, trees: ['palm', 'stump'] }); new Actor('pyramid', at(4, 10), -19, { y: 0.4, scale: fit(0.7, 0.9), sink: 0, shadow: false }); const walkers = folk(['father', [0.6, 0.6], -0.6, 'clay'], ['mother', [-0.3, -0.8], -0.8, 'teal'], ['boy', [-1, -2], -0.5, 'sun', 0.66]), followers = shades([['soldier', at(-3.2, -7), -1.6], ['soldier', at(-4, -8.6), -1.8], ['widow', at(-4.8, -10), -1.6]], { hidden: true }); walkers.forEach(person => person.face('side')); await arrive(CENTRE, '走到往埃及的路口');
  await tell(13, 14, { '不住在這地': 'low', '進入埃及地': () => { walkers.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + fit(1.4, 3), person.p.z)); }); play('step'); }, '聽不見角聲': 'breath' });
  await tell(15, 17, { '必追上你們': () => { followers.forEach(person => { person.appear?.(0.8); person.sp = 1.4; bg(walkTo(person, person.p.x + fit(2.4, 5), person.p.z)); }); play('drum'); }, '緊緊地跟隨': () => { walkers.forEach(person => person.face('glum')); wind(60, 18); play('wind'); }, '必死在那裡': () => { setMood('silent'); play('low'); }, '無一人存留': 'thunder' });
  await tell(18, 19, { '照樣將我的忿怒': () => { skyTo('storm', 3); play('thunder'); quake(0.18); }, '不要進入埃及去': () => { heaven(walkers[0].p.x, { rest: 0.4 }).pulse(7); play('light'); walkers.forEach(person => person.face('up')); } }, { endHold: 3 }); await close();
}

async function yetYouHaveNotListened() {
  // 耶利米看著他們的臉，就知道了：你們問以前，就已經決定要去了。他們不是想知道路，是想要上帝點頭。大家都不說話
  land('ash', 'bethlehem', 'grief', { hill: 1.2, grass: 260, flowers: 0, trees: ['stump', 'olive'] }); const prophet = role('耶利米', [0, -0.6], { pose: 'side' }), crowd = folk(...CROWD), bundles = [[2.2, 3.3], [3.5, 5.7]].map(spot => thing('ragbundle', spot, -0.2, { scale: 0.4 })); void bundles; crowd.forEach(person => person.face('down')); await arrive(CENTRE, '走到不說話的眾人面前');
  await tell(20, 22, { '行詭詐自害': () => { prophet.named(2.2); play('low'); }, '我們就必遵行': () => { words(crowd[0], prophet, 'false', { count: 14 }); }, '一樣沒有聽從': () => { crowd.forEach(person => person.face('side')); setMood('silent'); play('breath'); }, '要確實地知道': () => { prophet.face('glum'); skyTo('dusk', 3); play('flute'); scrollLine(42); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [whetherGoodOrBad, afterTenDays, doNotGoToEgypt, yetYouHaveNotListened];
