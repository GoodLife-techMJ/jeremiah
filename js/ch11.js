// 耶利米書第十一章：流奶與蜜；街市上宣告；神的數目；青橄欖樹；柔順的羊羔
import { Actor, Beast, bg, fire, glint, later, petals, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, role, thing, words } from './proverbstage.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { village } from './town.js';
import { spreadOut } from './land.js';
import { rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { grazing } from './ashheap.js';
import { quake } from './battle.js';

async function milkAndHoney() {
  // 上帝把他們從埃及的大火爐裡帶出來，跟他們約好：你們聽我的話，我就作你們的上帝。他要給他們一塊有牛奶、有蜂蜜的地方。耶利米大聲說：阿們
  land('morning', 'goodland', 'life', { hill: 1.4, grass: 560, flowers: 0.7, trees: ['fig', 'pomegranate', 'olive'] }); const prophet = role('耶利米', [0, -0.6], { pose: 'side' }), tablets = thing('tablets', [1.4, 2], -1, { scale: 0.86 }), cattle = grazing(['cowfat', 'goat'], [[at(3.2, 5.4), -1.8], [at(4.2, 7.6), -1.2]]); void cattle; await arrive(CENTRE, '走進流奶與蜜的地方');
  await tell(1, 3, { '當聽這約的話': () => { prophet.named(2.2); glint(tablets.p.x, 1.8, -0.7, '#ffe2a0', 30); play('horn'); }, '必受咒詛': 'low' });
  await tell(4, 5, { '脫離鐵爐': () => { const furnace = thing('furnace', [-2.2, -5.6], -2.4, { scale: fit(0.62, 0.8), hidden: true }); furnace.show(1, 'fire'); fire(furnace.p.x, -2.1, 1.1, 0.8, 1); passAcross([['father', 'dim'], ['mother', 'dim'], ['boy', 'dim']], { speed: 2.4, gap: 0.8, z: -2 }); }, '作我的子民': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); play('light'); }, '流奶與蜜': () => { spreadOut([['milkbowl', at(0.7, 0.8), -0.4, 0.6], ['honeycomb', at(2.2, 3.4), -0.4, 0.6]], 0.4); petals(30, CENTRE, 16); play('harp'); }, '阿們': () => { prophet.face('pray'); heart(prophet, { power: 1.3 }).beat(); play('chime'); } }, { endHold: 3 }); await close();
}

async function proclaimInTheStreets() {
  // 他走過一座城又一座城，一條街又一條街，一直說：聽呀，要聽這個約定。大家把耳朵摀起來，低著頭走過去
  market('noon', 'salem', 'city', { stalls: [1, 3, 0, 2] }); const prophet = role('耶利米', [-0.4, -1.2], { pose: 'side' }), folks = folk(['merchant', [1.6, 2.4], -0.7, 'plum'], ['woman', [2.5, 4], -0.6, 'rose'], ['man', [3.4, 5.6], -0.8, 'ochre']); folks.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到熱鬧的街上');
  await tell(6, 8, { '宣告這一切話': () => { words(prophet, folks[0], 'good', { count: 26 }); play('horn'); }, '切切誥誡': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '不側耳而聽': () => { folks.forEach((person, index) => { person.sp = 1.4; later(index * 0.3, () => bg(walkTo(person, person.p.x + fit(1.4, 2.6), person.p.z))); }); play('step'); }, '咒詛的話臨到': 'low' });
  await tell(9, 10, { '有同謀背叛': () => { folks[0].face('side', true); folks[1].face('side'); skyTo('dusk', 3); play('low'); }, '效法他們的先祖': 'breath', '背了我': () => { prophet.face('glum'); play('flute'); } }, { endHold: 2.8 }); await close();
}

async function asManyGodsAsCities() {
  // 有多少座城，就有多少個假神；有多少條街，就有多少座壇。可是大風大雨來的時候，沒有一個假神動一下
  land('storm', 'salem', 'hold', { hill: 1, grass: 280, flowers: 0, trees: ['olive', 'olive'] }); const idols = Array.from({ length: fit(6, 11) }, (_, index) => thing(['idol', 'woodidol:2', 'baal', 'idol', 'asherah'][index % 5], [-1.6 + index * 1.1, -4 + index * 1.2], -1.8 - index % 3 * 0.8, { scale: [0.6, 0.5, 0.5, 0.52, 0.42][index % 5] })), beggar = folk(['man', [0.6, 0.4], -0.4, 'dim'])[0]; beggar.face('bow'); await arrive(CENTRE, '走進滿是偶像的街');
  await tell(11, 13, { '災禍臨到': () => { rainfall().fall(0.8, 1.4); play('thunder'); bolt(at(3, 6)); }, '去哀求': () => { beggar.face('pray'); play('breath'); }, '毫不拯救': () => { setMood('silent'); play('rain'); }, '與你城的數目': () => { idols.forEach((idol, index) => later(index * 0.12, () => glint(idol.p.x, 2, idol.p.z + 0.2, '#ffd860', 6))); play('thud'); } });
  await tell(14, 14, { '不要為這百姓祈禱': () => { heaven(beggar.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '必不應允': () => { beggar.face('glum'); idols.slice(0, 4).forEach((idol, index) => later(index * 0.3, () => { idol.tip(1.4, 0.4); play('thud'); })); } }, { endHold: 3 }); await close();
}

async function aGreenOliveTree() {
  // 從前，上帝叫他們「青橄欖樹」：葉子又綠又亮，果子又圓又多。現在，一聲大響，樹枝上著火了
  land('gold', 'upland', 'strings', { hill: 1.2, grass: 420, flowers: 0.2, trees: ['olive', 'fig'] }); const tree = new Actor('tree:olive:2', at(2.2, 3.4), -1.8, { scale: fit(1.1, 1.34), sway: 0.014 }), keeper = folk(['father', [0.4, 0.2], -0.6, 'moss'])[0]; keeper.face('side'); await arrive(CENTRE, '走到一棵橄欖樹下');
  await tell(15, 16, { '我所親愛的': () => { heart(keeper, { power: 1 }).beat(); play('heart'); }, '青橄欖樹': () => { keeper.face('up'); glint(tree.p.x, 3.4, -1.4, '#d8f0a0', 50); play('harp'); }, '結好果子': () => { thing('olives', [1.4, 2.2], -0.6, { scale: 0.7, hidden: true }).show(0.8, 'pop'); }, '點火在其上': () => { skyTo('ember', 2); bolt(tree.p.x); [[-0.7, 2.6], [0.6, 3], [0, 3.6]].forEach(([dx, up], index) => later(index * 0.2, () => { fire(tree.p.x + dx, -1.6, up, 0.7, 1); play('fire'); })); }, '枝子也被折斷': () => { play('crack'); keeper.face('glum'); quake(0.16); } });
  await tell(17, 17, { '原來栽培你的': () => { heaven(tree.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '自作自受': 'low' }, { endHold: 3 }); await close();
}

async function likeAGentleLamb() {
  // 耶利米不知道，家鄉的人在背後商量，要害死他。他像一隻溫柔的小羊，乖乖地跟著走。那些人，是從小看著他長大的叔叔伯伯呀
  village({ ...SKY.dusk, place: 'upland' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 6 }); const prophet = role('耶利米', [0, -0.8], { pose: 'side' }), lamb = new Beast('sheep', at(0.9, 0.7), -0.4, { s: 0.7 }), plotters = shades([['man', at(2.6, 4), -1.6], ['elder', at(3.4, 5.4), -1.8], ['youth', at(4.2, 6.8), -1.6]], { colour: '#2c2440' }); void lamb; plotters.forEach(person => person.face('side', true)); await arrive(CENTRE, '回到亞拿突的村子');
  await tell(18, 19, { '耶和華指示我': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); prophet.face('up'); play('light'); }, '柔順的羊羔': () => { prophet.face('side'); lamb.sp = 0.7; bg(lamb.go(at(1.6, 2.2), -0.4)); play('sheep'); }, '設計謀害我': () => { words(plotters[0], plotters[1], 'false', { count: 16 }); play('low'); }, '連果子都滅了': 'crack', '不再被紀念': 'breath' });
  await tell(20, 21, { '察驗人肺腑': () => { prophet.face('pray'); heart(prophet, { power: 1.3 }).beat(); play('heart'); }, '亞拿突人': () => { callOut(plotters[1], '亞拿突人', 2.4); play('drum'); }, '死在我們手中': () => { words(plotters[2], prophet, 'harsh', { count: 20 }); play('low'); } });
  await tell(22, 23, { '我必刑罰': 'thunder', '饑荒滅亡': () => { wind(40, 16); play('wind'); }, '追討之年': () => { plotters.forEach(person => person.leave(1.6)); prophet.face('glum'); weep(prophet, 6); skyTo('night', 4, { stars: 1.2 }); play('flute'); scrollLine(11); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [milkAndHoney, proclaimInTheStreets, asManyGodsAsCities, aGreenOliveTree, likeAGentleLamb];
