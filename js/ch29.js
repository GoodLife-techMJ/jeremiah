// 耶利米書第二十九章：一封信；蓋造房屋；末後有指望；不肯聽的人；兩個假先知；示瑪雅的信
import { Actor, bg, glint, later, petals, play, setMood, tally, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { breathe, daysGoBy, way } from './psalmland.js';
import { nightRoom, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { farTown, home, village } from './town.js';
import { mounted } from './battle.js';

async function aLetterToTheExiles() {
  // 耶利米在燈下寫一封信，寫給很遠很遠的巴比倫，那裡住著被帶走的人。兩個使者把信收好，騎上駱駝，走了好幾個月
  nightRoom(CENTRE, { mood: 'strings', bed: 40, lamp: at(3, 5.2) - CENTRE, dim: 1, extras: false }); thing('writingtable', [1.6, 2.4], -1.1, { scale: fit(0.64, 0.78) }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'dig', z: -0.8 }), letter = thing('openletter', [1.6, 2.4], -0.6, { scale: 0.44, y: 2.2 }); await arrive(CENTRE, '走進耶利米的屋子');
  await tell(1, 2, { '寄信與被擄的': () => { prophet.named(2.2); glint(letter.p.x, 2.6, -0.4, '#ffe2a0', 24); play('scribble'); }, '工匠、鐵匠': () => { prophet.face('up'); heart(prophet, { power: 1 }).beat(); play('breath'); } }, { endHold: 0.6 });
  const road = await changeScene(() => { land('gold', 'aramdry', 'land', { hill: 0.8, grass: 160, flowers: 0, trees: ['acacia', 'palm'] }); const riders = [mounted('recorder', 'azure', at(-5, -10), -1, { beast: 'camel', sp: 1.4 }), mounted('messenger', 'ochre', at(-7, -13), -1.4, { beast: 'camel', sp: 1.4 })]; riders.forEach(camel => bg(camel.go(at(8, 14), camel.p.z))); standBy(CENTRE); return riders; }); void road;
  await tell(3, 3, { '以利亞薩': 'horn', '基瑪利的手寄去': () => { bg(daysGoBy([SKY.dusk, SKY.night, SKY.dawn, SKY.noon], 0.9)); play('step'); }, '見尼布甲尼撒王': () => { const tower = new Actor('ziggurat', at(4.6, 11), -15, { y: 0.4, scale: fit(0.6, 0.8), sink: 0, shadow: false, birth: 0.001 }); bg(tower.birth(2)); play('drum'); } }, { endHold: 3 }); await close();
}

async function buildHousesAndPlantGardens() {
  // 信上寫著：在那裡蓋房子吧，種菜吧，結婚、生小孩吧。也要為那座城禱告，那座城平安，你們也會平安。大家放下行李，開始挖土、種樹
  babylonCanal(SKY.morning, { mood: 'land' }); const people3 = exiles([[-0.6, -1.6], [0.3, 0], [1.2, 1.6], [2.1, 3.2], [3, 4.8]]), house = new Actor('house:2', at(3.4, 6.4), -3, { scale: fit(0.62, 0.76), birth: 0.001 }), saplings = [[-1.6, -3.8], [1.8, 2.4]].map(([phone, wide]) => new Actor('tree:fig:1', at(phone, wide), -1.6, { scale: fit(0.4, 0.5), birth: 0.001 })); await arrive(CENTRE, '走到讀信的人群旁');
  await tell(4, 6, { '蓋造房屋': () => { bg(house.birth(1.8)); play('rise'); people3[3].face('smith'); for (let i = 0; i < 4; i++) later(i * 0.4, () => play('thud')); }, '栽種田園': () => { saplings.forEach((tree, index) => later(index * 0.5, () => bg(tree.birth(1.4)))); people3[0].face('dig'); play('dig'); }, '娶妻生兒女': () => { people3.comfort('down', 0.4); const child = folk(['girl', [0.8, 0.8], -0.2, 'sun', 0.62])[0]; child.face('down'); play('harp'); }, '不致減少': 'chime' });
  await tell(7, 9, { '為那城求平安': () => { people3.forEach(person => person.face('pray')); heaven(CENTRE, { rest: 0.5 }).pulse(6); play('light'); }, '也隨著得平安': () => { petals(40, CENTRE, 18); people3.forEach(person => heart(person, { power: 0.9 }).beat()); play('harp'); }, '不要被你們中間': 'low', '並沒有差遣他們': 'thud' }, { endHold: 3 }); await close();
}

async function aFutureAndAHope() {
  // 七十年以後，我要帶你們回家。上帝說：我對你們想的，都是平安，不是災禍，要讓你們最後有盼望。你們來找我，用全部的心來找我，就一定找得到
  babylonCanal(SKY.night, { mood: 'strings' }); const readers = exiles([[0, -0.6], [0.9, 1], [1.8, 2.6], [2.6, 4]]), letter = thing('openletter', [0.9, 1], -0.2, { scale: 0.6, y: 2.7, glow: 0.3 }), light = heaven(at(1.2, 1.8), { rest: 0.4 }); breathe(letter, 0.06); readers.forEach(person => person.face('up')); await arrive(CENTRE, '走到夜裡的河邊');
  await tell(10, 11, { '七十年滿了': () => { bg(tally('七十年', 0, 70, '年', 2.4)); play('star'); }, '成就我的恩言': 'chime', '賜平安的意念': () => { light.pulse(8); play('light'); readers.comfort('up', 0.4); }, '末後有指望': () => { skyTo('dawn', 6); lightsRise([1.2, 1.8], { count: 60, wide: 4 }); play('harp'); } });
  await tell(12, 14, { '呼求我': () => { readers.forEach(person => person.face('pray')); play('breath'); }, '專心尋求我': () => { readers.forEach(person => heart(person, { power: 1.3 }).beat()); play('heart'); }, '必被你們尋見': () => { light.pulse(9); tune([0, 4, 7, 9, 12], 0.3); }, '被擄的人歸回': () => { way((t, bend) => [at(5, 10) - t * fit(14, 26), 0.8 + Math.sin(t * 5) * 0.2 * bend], { wide: 1.1 }).lit(1, 4); play('horn'); } }, { endHold: 3.4 }); await close();
}

async function thoseWhoWouldNotListen() {
  // 有人說：巴比倫也有先知，他們說很快就能回家。上帝說：留在耶路撒冷的那些人，不聽我的話，他們會遇到很難的事
  land('dust', 'salem', 'war', { hill: 0.9, grass: 120, flowers: 0, trees: ['stump', 'olive'] }); const city = farTown(at(2.8, 5), -8, { scale: fit(0.62, 0.84), wings: 2, seed: 29 }), group = folk(['man', [0.2, -0.2], -0.6, 'ochre'], ['woman', [1, 1.2], -0.8, 'plum'], ['youth', [1.8, 2.6], -0.6, 'moss']); void city; group.forEach(person => person.face('side')); await arrive(CENTRE, '回到耶路撒冷城外');
  await tell(15, 17, { '興起先知': 'low', '坐大衛寶座的王': 'horn', '極壞的無花果': () => { const basket = thing('figbasket:1', [-1.2, -3], -0.4, { scale: fit(0.5, 0.64), hidden: true }); basket.show(0.8, 'thud'); } });
  await tell(18, 20, { '拋來拋去': () => { wind(120, 24); play('wind'); group.forEach(person => person.face('glum')); }, '從早起來差遣': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '無奈他們不聽': () => { setMood('silent'); play('breath'); }, '當聽耶和華的話': 'horn' }, { endHold: 2.8 }); await close();
}

async function twoWhoLied() {
  // 有兩個人，一個叫亞哈，一個叫西底家，假裝是先知，還做了很壞的事，以為沒有人知道。上帝說：我知道，我就是證人
  village({ ...SKY.dusk, place: 'urland' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 6 }); const liars = folk(['prophetb', [1.4, 2.2], -0.7, 'saffron'], ['prophetc', [2.4, 3.8], -0.8, 'plum']), listeners = folk(['mother', [-0.6, -1.6], -0.7, 'dim'], ['elder', [-1.4, -3], -0.8, 'dim']); listeners.forEach(person => person.face('side')); liars.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到巴比倫的小巷');
  await tell(21, 21, { '亞哈': () => { callOut(liars[0], '亞哈', 2.4); callOut(liars[1], '西底家', 2.4); play('low'); }, '說假預言': () => { words(liars[0], listeners[0], 'false', { count: 20 }); play('flute'); }, '尼布甲尼撒的手': 'drum' });
  await tell(22, 23, { '必藉這二人': () => { skyTo('ember', 3); play('fire'); liars.forEach(person => person.face('glum')); }, '行了醜事': 'low', '知道的是我': () => { heaven(at(1.8, 3), { rest: 0.7 }).pulse(9); setMood('silent'); play('light'); liars.forEach(person => person.face('bow')); } }, { endHold: 3.2 }); await close();
}

async function shemaiahsLetter() {
  // 示瑪雅很生氣，也寫了一封信回來：你們為什麼不把耶利米關起來？祭司把信念給耶利米聽。他聽完，又拿起筆，寫了一封回信
  home({ hemiI: 0.86, keyI: 0.76 }, { centre: CENTRE, table: false, family: false, mood: 'hold', door: 24, lamps: [at(-3, -6.4), at(3.8, 7.4)] }); const prophet = role('耶利米', [0.2, -0.2], { pose: 'sit', z: -0.8 }), priest = role('祭司', [1.8, 2.8], { pose: 'side', left: true, z: -0.8 }), letter = thing('openletter', [1.2, 1.6], -0.3, { scale: 0.44, y: 2 }); await arrive(CENTRE, '走進耶利米的屋子');
  await tell(24, 26, { '示瑪雅': 'horn', '寄信給耶路撒冷': () => { callOut(priest, '西番雅', 2.6); glint(letter.p.x, 2.3, -0.1, '#e8d8b0', 16); play('scribble'); }, '用枷枷住': () => { play('clang'); prophet.face('down'); } });
  await tell(27, 29, { '沒有責備他': 'low', '被擄的事必長久': () => { prophet.face('side'); play('breath'); }, '念給先知耶利米聽': () => { priest.face('down'); prophet.named(2.2); } });
  await tell(30, 32, { '臨到耶利米': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(6); prophet.face('up'); play('light'); }, '當寄信給一切': () => { prophet.face('dig'); play('scribble'); }, '倚靠謊言': 'low', '不得見我所要賜': () => { setMood('silent'); play('breath'); }, '叛逆的話': () => { play('thunder'); scrollLine(29); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [aLetterToTheExiles, buildHousesAndPlantGardens, aFutureAndAHope, thoseWhoWouldNotListen, twoWhoLied, shemaiahsLetter];
