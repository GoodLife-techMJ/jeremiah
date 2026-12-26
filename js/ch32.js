// 耶利米書第三十二章：護衛兵的院內；十七舍客勒；裝在瓦器裡；沒有難成的事；除掉這城；同心同道；再買田地
import { Actor, bg, glint, later, petals, play, setMood, tally, wind } from './kit.js';
import { guardCourt, scrollLine } from './jeremiahstage.js';
import { arcOfLight } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { backAway, breathe, daysGoBy } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { quake, smokeColumn } from './battle.js';

async function shutUpInTheCourtOfTheGuard() {
  // 敵人把城圍住了，耶利米也被關住了，關在王宮的院子裡。王很生氣地問：你為什麼說，城會被攻破，我會被抓走？
  guardCourt('dusk', { mood: 'hold' }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'sit' }), king = role('西底家王', [2.6, 4.2], { pose: 'side', left: true, z: -1.2 }); await arrive(CENTRE, '走進護衛兵的院子');
  await tell(1, 2, { '尼布甲尼撒十八年': 'horn', '圍困耶路撒冷': () => { play('drum'); quake(0.16, 2); wind(60, 18); }, '囚在護衛兵': () => { prophet.named(2.4); play('creak'); } });
  await tell(3, 5, { '猶大王西底家已將他': () => { king.named(2.4); play('step'); }, '你為甚麼預言': () => { words(king, prophet, 'harsh', { count: 22 }); prophet.face('side'); }, '眼對眼彼此相看': () => { king.face('glum'); setMood('silent'); play('breath'); }, '卻不順利': 'low' }, { endHold: 2.8 }); await close();
}

async function seventeenShekels() {
  // 堂弟哈拿篾來了：我家鄉有一塊地，你買下來好不好？那塊地，現在站著敵人的軍隊呢！耶利米還是拿出銀子，放在天平上，一枚一枚地秤
  guardCourt('gold', { mood: 'still' }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'side' }), cousin = role('哈拿篾', [8, 14], { pose: 'side', left: true, z: -0.8 }), scales = thing('scales', [1.4, 1.7], -0.4, { scale: 0.6, hidden: true }); await arrive(CENTRE, '走到耶利米身邊');
  await tell(6, 7, { '臨到我說': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(6); prophet.face('up'); play('light'); }, '在亞拿突的那塊地': () => { prophet.face('side'); play('chime'); } });
  await tell(8, 9, { '我叔叔的兒子哈拿篾果然': () => { cousin.sp = 3.4; bg(walkTo(cousin, at(2.4, 3.2), cousin.p.z, true)); play('step'); later(1.6, () => cousin.named(2.6)); }, '求你買來': () => { cousin.face('down'); prophet.face('side'); }, '這是耶和華的話': () => { glint(prophet.p.x, 2.4, 0, '#ffe2a0', 30); play('light'); }, '十七舍客勒銀子': () => { scales.show(0.6, 'chime'); bg(tally('銀子', 0, 17, '舍客勒', 3.4)); for (let i = 0; i < 9; i++) later(0.4 + i * 0.34, () => { play('chime'); glint(scales.p.x + (i % 2 ? 0.4 : -0.4), 2.2, 0, '#eef4ff', 8); }); } }, { endHold: 3.6 }); await close();
}

async function sealedInAClayJar() {
  // 契約寫好了，兩張，一張封起來，一張打開。耶利米叫巴錄把它們放進瓦罐裡，要放很久很久。因為有一天，大家還會在這裡買房子、買田地
  guardCourt('dusk', { mood: 'strings', guards: false }); const prophet = role('耶利米', [0, -0.4], { pose: 'side' }), scribe = role('巴錄', [2, 2.6], { pose: 'side', left: true }), jar = thing('deedjar:0', [1, 1.1], -0.3, { scale: 0.6 }), witnesses = folk(['elder', [3, 4.6], -0.9, 'wool'], ['father', [3.8, 6], -1, 'clay']), deeds = [0, 1].map(index => thing(index ? 'openletter' : 'scroll', [0.6 + index * 0.8, 0.6 + index], -0.2, { scale: 0.3, y: 2.7, hidden: true })); witnesses.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到瓦罐旁邊');
  await tell(10, 12, { '在契上畫押': () => { prophet.face('down'); deeds.forEach((deed, index) => later(index * 0.6, () => deed.show(0.6, 'scribble'))); }, '敞著的那一張': () => { deeds.forEach(deed => glint(deed.p.x, 3, 0.1, '#ffe2a0', 16)); play('chime'); }, '交給瑪西雅': () => { scribe.named(2.6); play('horn'); } });
  await tell(13, 15, { '放在瓦器裡': () => { deeds.forEach((deed, index) => later(index * 0.5, () => { bg(deed.to(jar.p.x, 1.8, 0.7).then(() => deed.hide(0.2))); play('pop'); })); later(1.6, () => { jar.setArt('deedjar:1'); play('thud'); glint(jar.p.x, 2, 0.1, '#ffe2a0', 30); }); }, '存留多日': () => { bg(daysGoBy([SKY.night, SKY.dawn, SKY.dusk, SKY.night, SKY.dawn], 0.7)); play('star'); }, '必有人再買房屋': () => { heart(prophet, { power: 1.3 }).beat(); play('harp'); petals(30, CENTRE, 16); } }, { endHold: 3.4 }); await close();
}

async function nothingIsTooHardForYou() {
  // 巴錄走了，耶利米跪下來禱告：天和地都是你造的，沒有一件事你做不到。可是，敵人已經在城外堆土山了，你還叫我買地……他把心裡不懂的事，都告訴上帝
  guardCourt('night', { mood: 'strings', guards: false }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'pray' }), light = heaven(prophet.p.x, { rest: 0.3 }); await arrive(CENTRE, '走到禱告的耶利米旁');
  await tell(16, 19, { '創造天地': () => { bg(daysGoBy([SKY.dawn, SKY.night], 1)); play('star'); }, '沒有難成的事': () => { light.pulse(8); prophet.face('up'); play('light'); }, '千萬人': 'chime', '謀事有大略': 'harp' });
  await tell(20, 22, { '在埃及地顯神蹟': () => { pictureRow(['pyramid'], CENTRE, fit(5.6, 5), { size: fit(1.8, 2.2), colour: '#ffe2a0' }); play('drum'); }, '出了埃及': () => { play('wind'); }, '流奶與蜜之地': () => { heart(prophet, { power: 1.1 }).beat(); play('harp'); } });
  await tell(23, 25, { '卻不聽從你的話': () => { prophet.face('glum'); play('low'); }, '築壘要攻取這城': () => { new Actor('siegeramp', at(4, 8), -5.6, { scale: fit(0.5, 0.66), y: 3, sink: 0, shadow: false, birth: 0.001 }).birth(2); play('dig'); quake(0.14, 2); }, '你也看見了': () => { setMood('silent'); play('breath'); }, '已交在迦勒底人': () => { prophet.face('bow'); play('flute'); } }, { endHold: 3 }); await close();
}

async function theyTurnedTheirBacks() {
  // 上帝回答：難道有我做不到的事嗎？這座城會被火燒掉，因為他們用背對著我。他們還到山谷裡，把自己的孩子獻給假神。那種事，我想都沒有想過
  land('ash', 'salem', 'hold', { hill: 1, grass: 120, flowers: 0, trees: ['stump', 'stump'] }); const people4 = shades([['man', at(1.2, 1.8), -0.8], ['prince', at(2, 3.2), -1], ['priest', at(2.8, 4.6), -0.8], ['woman', at(3.6, 6), -1]]), light = heaven(at(-0.6, -1.6), { rest: 0.5 }); people4.forEach(person => person.face('side')); await arrive(CENTRE, '走到背對著光的人群旁');
  await tell(26, 29, { '難成的事嗎': () => { light.pulse(8); play('light'); }, '必攻取這城': 'drum', '放火焚燒': () => { skyTo('ember', 3); play('fire'); [[-3.4, -8], [4, 9]].forEach(([phone, wide]) => { const smoke = smokeColumn(at(phone, wide), -7, { rate: 14 }); smoke.strength = 0.8; }); }, '向別神澆奠': 'low' });
  await tell(30, 33, { '自從幼年以來': 'breath', '從我面前除掉': 'thunder', '先知，並猶大的眾人': () => { quake(0.12, 2); }, '以背向我': () => { backAway(people4, at(-0.6, -1.6), 3); play('step'); }, '從早起來教訓': () => { light.pulse(6); play('harp'); } });
  await tell(34, 35, { '污穢了這殿': 'low', '在欣嫩子谷': () => { setMood('silent'); skyTo('night', 3, { stars: 0.4 }); thing('clayflask:0', [0.6, 0.6], -0.4, { scale: 0.44 }); play('wind'); }, '不是我所吩咐的': () => { play('thunder'); quake(0.24); }, '所起的意': () => { play('breath'); } }, { endHold: 3.4 }); await close();
}

async function oneHeartAndOneWay() {
  // 可是，我還要把他們從每一個國家接回來。給他們同一顆心，走同一條路。上帝說：我會很高興地對他們好，盡心盡意，把他們種在這塊地上
  land('dawn', 'salem', 'strings', { hill: 1.1, grass: 460, flowers: 0.4, trees: ['olive', 'fig'] }); await arrive(CENTRE, '走到天快亮的路上');
  await tell(36, 38, { '將以色列人趕到各國': 'wind', '招聚出來': () => { bg(fromEveryWind(at(1.6, 2.4), fit(6, 10), { speed: 3.4 }).come()); play('horn'); }, '作我的子民': () => { heaven(at(1.4, 2), { rest: 0.4 }).pulse(8); play('light'); } });
  await tell(39, 41, { '同心同道': () => { const shared = thing('hearttablet', [1.6, 2.4], -0.2, { y: fit(3.6, 3.2), scale: 0.62, hidden: true, glow: 0.5 }); shared.show(1, 'heart'); breathe(shared, 0.1); }, '永遠的約': () => { arcOfLight([at(-3, -6), 1, -2.4], [at(5, 10), 1, -2.4], { high: 3, seconds: 2.6 }); play('harp'); }, '栽於此地': () => { [[-2.4, -5.6], [4, 7.6]].forEach(([phone, wide], index) => later(index * 0.5, () => bg(new Actor('tree:olive:2', at(phone, wide), -2.4, { scale: fit(0.6, 0.76), birth: 0.001 }).birth(1.6)))); play('rise'); petals(40, CENTRE, 20); } }, { endHold: 3.4 }); await close();
}

async function fieldsWillBeBoughtAgain() {
  // 你們說，這裡什麼都沒有了。有一天，大家又會在這裡拿銀子買田，寫契約，請人當見證。耶利米瓦罐裡的那一張，就是第一張
  land('harvest', 'judea', 'land', { hill: 1, grass: 420, flowers: 0.4, trees: ['olive', 'fig'] }); furrows(CENTRE + fit(1, 2), { rows: 5, wide: fit(8, 16) }); const jar = thing('deedjar:1', [0.2, -0.2], -0.3, { scale: 0.6 }), buyers = folk(['father', [1.2, 1.5], -0.6, 'clay'], ['neighbour', [2.4, 3.4], -0.7, 'ochre'], ['elder', [3.4, 5.4], -0.9, 'wool']); buyers[0].face('side'); buyers[1].face('side', true); await arrive(CENTRE, '走到春天的田邊');
  await tell(42, 43, { '一切福樂': () => { heaven(CENTRE, { rest: 0.4 }).pulse(6); play('light'); }, '荒涼、無人民': 'wind', '置買田地': () => { buyers.forEach(person => person.face('down')); play('chime'); } });
  await tell(44, 44, { '便雅憫地': 'horn', '用銀子買田地': () => { bg(tally('契', 1, 60, '張', 3)); buyers.forEach(person => heart(person, { power: 1 }).beat()); play('chime'); }, '將契封緘': () => { glint(jar.p.x, 2, 0, '#ffe2a0', 40); play('scribble'); }, '被擄的人歸回': () => { petals(40, CENTRE, 20); play('harp'); scrollLine(32); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [shutUpInTheCourtOfTheGuard, seventeenShekels, sealedInAClayJar, nothingIsTooHardForYou, theyTurnedTheirBacks, oneHeartAndOneWay, fieldsWillBeBoughtAgain];
