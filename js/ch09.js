// 耶利米書第九章：淚的泉源；舌頭像弓；為山嶺哭泣；唱哀歌的婦女；誇口的
import { Actor, Beast, bg, fire, glint, later, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { desolateCity, wander } from './isaiahlands.js';
import { hoard, passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { daysGoBy, moonByNight } from './psalmland.js';
import { birdFlight, gush, skyTo, tears, tune, volley } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';

async function aFountainOfTears() {
  // 要是我的頭是水，我的眼睛是一口泉，我就要白天哭、晚上也哭，為我的百姓哭。他好想走得遠遠的，住在沙漠裡的小客棧
  land('night', 'wadi', 'grief', { hill: 1.4, grass: 160, flowers: 0, trees: ['acacia', 'stump'], stars: 1.6 }); moonByNight(0.12, 0.26); const spring = thing('stonepool', [1.8, 2.8], -1.4, { scale: fit(0.6, 0.76) }), prophet = role('耶利米', [0.4, 0.2], { pose: 'sit' }), inn = new Actor('house:1', at(4.4, 9), -6.4, { scale: 0.56 }); void inn; await arrive(CENTRE, '走到夜裡的泉水邊');
  await tell(1, 2, { '我的頭為水': () => { prophet.named(2.2); play('splash'); }, '淚的泉源': () => { tears(prophet, 14, 16); gush(spring.p.x, -1.2, { y: 1.3, strength: 0.5 }).k = 1; play('flute'); }, '晝夜哭泣': () => { bg(daysGoBy([SKY.dawn, SKY.dusk, SKY.night], 1.6)); }, '在曠野有行路人': () => { lampOn([4, 8.2], -5.6, { lit: true, main: false }); prophet.face('side'); play('breath'); }, '行詭詐的一黨': 'low' }, { endHold: 3 }); await close();
}

async function tonguesLikeBows() {
  // 他們的舌頭彎彎的，像一把弓，射出來的都是謊話。嘴巴對你笑，心裡卻在挖洞。連兄弟都不能相信了
  land('dust', 'salem', 'hold', { hill: 0.9, grass: 260, flowers: 0, trees: ['olive', 'olive'] }); const pair = folk(['man', [0.2, 0], -0.6, 'ochre'], ['neighbour', [2.2, 3.4], -0.7, 'plum']), bowSign = thing('bow', [2.2, 3.4], -0.3, { scale: 0.8, y: 2.9, hidden: true }), lurk = folk(['scoundrel', [3.8, 6.4], -1.4, 'ash'])[0]; pair[0].face('side'); pair[1].face('side', true); lurk.face('side', true); await arrive(CENTRE, '走到兩個說話的人旁邊');
  await tell(3, 5, { '像弓一樣': () => { bowSign.show(0.8, 'creak'); }, '要說謊話': () => { volley([at(2, 3), 2.8, -0.3], [at(0.4, 0.4), 1.6, -0.4], 4, { gap: 0.3 }); words(pair[1], pair[0], 'false', { count: 20 }); play('wind'); }, '惡上加惡': 'low', '謹防鄰舍': () => { pair[0].face('down'); play('breath'); }, '學習說謊': () => { words(lurk, pair[1], 'false', { count: 14 }); } });
  await tell(6, 9, { '不肯認識我': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '鎔化熬煉': () => { const pan = fire(at(1.2, 1.7), -1.2, 0.9, 0.9, 1); void pan; play('fire'); }, '舌頭是毒箭': () => { bowSign.tip(-0.3, 0.4); play('clang'); }, '說和平話': () => { pair[1].face('side', true); play('chime'); }, '心卻謀害他': () => { skyTo('ash', 2); lurk.sp = 1.4; bg(walkTo(lurk, at(2.9, 4.6), -1.2, true)); play('low'); }, '討他們的罪': 'thunder' }, { endHold: 2.8 }); await close();
}

async function weepingForTheMountains() {
  // 山上的草都枯了，聽不見羊叫，也看不見小鳥。整座城變成一堆石頭，只有野狗跑來跑去。有誰知道這是為什麼呢
  desolateCity('dust', 'drycanaan', { mood: 'grief', grass: 90, seed: 4 }); const prophet = role('耶利米', [0, -0.6], { pose: 'glum' }), dogs = [new Beast('wolf', at(2.4, 4), -1.2, { s: 0.7 }), new Beast('fox', at(3.8, 7), -1.8, { s: 0.7 })]; wander(dogs, { reach: 1.2, speed: 0.6 }); await arrive(CENTRE, '走上乾枯的山');
  await tell(10, 12, { '為山嶺哭泣': () => { prophet.face('bow'); weep(prophet, 8); play('flute'); }, '聽不見牲畜': () => { setMood('silent'); play('wind'); }, '都已逃去': () => { [0, 1, 2].forEach(index => later(index * 0.2, () => birdFlight([at(2 + index, 3 + index), 4, -3], [at(-8, -14), 10, -9], { seconds: 4, scale: 0.7 }))); play('bird'); }, '野狗的住處': 'low', '誰是智慧人': () => { setMood('grief'); prophet.face('up'); play('breath'); } });
  await tell(13, 16, { '離棄我': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '將茵蔯': () => { thing('greens', [1.2, 1.4], -0.4, { scale: 0.6, hidden: true }).show(0.7, 'pop'); play('low'); }, '散在列邦中': () => { passAcross([['father', 'dim'], ['mother', 'dim'], ['boy', 'dim'], ['elder', 'dim'], ['maid', 'dim']], { speed: 1.8, gap: 0.9, shade: true }); play('step'); }, '追殺他們': 'drum' }, { endHold: 2.8 }); await close();
}

async function theMourningWomen() {
  // 請唱哀歌的婦女來吧，快一點。她們一開口，所有人的眼淚都掉下來了。媽媽教女兒唱，鄰居教鄰居唱。窗戶開著，屋裡是空的
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.6 }); const singers = folk(['widow', [0.4, 0.2], -0.6, 'sack'], ['woman', [1.3, 1.6], -0.8, 'sack'], ['mother', [2.2, 3], -0.6, 'sack'], ['girl', [3, 4.4], -0.7, 'sack', 0.72]), openWindow = thing('window', [3.8, 6.6], -2.6, { scale: fit(0.6, 0.74), y: 3 }); void openWindow; singers.forEach(person => person.face('down')); await arrive(CENTRE, '走到唱哀歌的婦女旁邊');
  await tell(17, 19, { '善唱哀歌': () => { singers[0].face('up'); tune([7, 5, 3, 2, 0], 0.6); play('flute'); }, '速速為我們舉哀': () => { singers.forEach((person, index) => later(index * 0.3, () => person.face('pray'))); }, '眼淚汪汪': () => { singers.forEach(person => weep(person, 8)); play('harp'); }, '我們怎樣敗落': 'low', '撇下地土': 'step' });
  await tell(20, 22, { '教導你們的兒女': () => { singers[2].face('side'); words(singers[2], singers[3], 'kind', { count: 18 }); singers[3].face('side', true); play('flute'); }, '進了我們的窗戶': () => { setMood('silent'); wind(50, 16); play('wind'); skyTo('night', 3, { stars: 0.8 }); }, '從街上剪除': 'breath', '遺落的一把禾稼': () => { const sheaf = thing('sheaf', [-0.8, -2.2], -0.4, { scale: 0.6, hidden: true }); sheaf.show(0.8, 'thud'); sheaf.tip(1.3, 0.5); singers.forEach(person => person.face('glum')); } }, { endHold: 3.2 }); await close();
}

async function letHimWhoBoasts() {
  // 聰明的人，不要說自己好聰明；有力氣的人，不要說自己好厲害；有錢的人，不要說自己好富有。要說，就說：我認識上帝，祂喜歡慈愛、公平、公義
  land('dawn', 'highland', 'hold', { hill: 1.6, grass: 460, flowers: 0.5, trees: ['olive', 'pine'] }); const sage = folk(['sage', [0.2, -0.2], -0.7, 'wool'])[0], hero = folk(['soldier', [1.4, 2], -0.8, 'armour'])[0], rich = folk(['wealthy', [2.6, 4.2], -0.7, 'purple'])[0], child = folk(['girl', [3.6, 6.2], -0.5, 'sun', 0.72])[0], light = heaven(at(3.6, 6.2), { rest: 0.4 }); hoard([3.1, 5.1], -1.2, { stage: 2, scale: 0.5 }); await arrive(CENTRE, '走到四個人旁邊');
  await tell(23, 24, { '智慧人不要': () => { sage.face('up'); glint(sage.p.x, 2.2, 0, '#c8d8ff', 20); play('chime'); }, '勇士不要': () => { hero.face('side'); play('clang'); }, '財主不要': () => { rich.face('side'); play('pop'); }, '認識我是耶和華': () => { light.pulse(7); child.face('up'); heart(child, { power: 1.4 }).beat(); play('light'); }, '施行慈愛': () => { [sage, hero, rich].forEach(person => person.face('side')); lightsRise([3.6, 6.2], { count: 40, wide: 2 }); play('harp'); } });
  await tell(25, 26, { '日子將到': () => { play('horn'); skyTo('dusk', 4); }, '埃及、猶大': () => { passAcross([['egypt', 'linen'], ['edomite', 'clay'], ['ammonite', 'plum'], ['raider', 'camelhair']], { speed: 2, gap: 1, z: -3.2, shade: true }); play('drum'); }, '以色列人心中': () => { hero.face('glum'); rich.face('glum'); play('low'); scrollLine(9); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [aFountainOfTears, tonguesLikeBows, weepingForTheMountains, theMourningWomen, letHimWhoBoasts];
