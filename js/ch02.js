// 耶利米書第二章：跟隨的曠野；耶和華在哪裡；換了他的神；破裂的池子；野地的枝子；向木頭說；忘記美衣
import { Beast, bg, glint, later, petals, play, presence, setMood, wind } from './kit.js';
import { prowler, scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, sparks, thing, words } from './proverbstage.js';
import { way } from './psalmland.js';
import { birdFlight, gush, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { spreadOut } from './land.js';
import { rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { harbour } from './temple.js';
import { quake } from './battle.js';

async function youFollowedMe() {
  // 很久以前，他們剛剛離開埃及，走在什麼都沒有的沙漠裡，像一個新娘子，牽著手，跟著走，一點也不怕。上帝說：那時候的事，我都記得
  land('gold', 'paran', 'strings', { hill: 1, grass: 60, flowers: 0, trees: ['acacia', 'stump'] }); const path = way((t, bend) => [at(-9, -16) + t * fit(18, 32), 0.4 + Math.sin(t * 5) * 0.3 * bend], { wide: 1.4 }), travellers = folk(['father', [0.4, 0.2], -0.6, 'wool'], ['bride', [1.2, 1.6], -0.7, 'linen'], ['elder', [2.1, 3.2], -0.6, 'ochre'], ['mother', [3, 4.8], -0.8, 'teal'], ['boy', [3.7, 6.2], -0.6, 'sky', 0.72]), cloud = presence(at(6, 10), -3.4, 0.8, 10); travellers.forEach(person => person.face('side')); bg(cloud.to(0.9, 1.6)); await arrive(CENTRE, '走進從前的曠野');
  await tell(1, 3, { '你幼年的恩愛': () => { heart(travellers[1], { power: 1.2 }).beat(); play('heart'); }, '跟隨我': () => { bg(path.lit(1, 3)); travellers.forEach(person => { person.sp = 0.8; bg(walkTo(person, person.p.x + fit(1, 2.4), person.p.z)); }); play('step'); }, '我都記得': () => { bg(cloud.to(1.6, 1)); play('light'); }, '初熟的果子': () => { spreadOut([['sheaf', at(-0.8, -2), -1, 0.6], ['figs', at(-1.6, -3.6), -0.8, 0.5]], 0.3); play('harp'); }, '災禍必臨到': 'low' }, { endHold: 2.6 }); await close();
}

async function whereIsTheLord() {
  // 上帝問：你們的祖先，看見我哪裡不好嗎？我帶你們走過很深的坑、很乾的地，走到這麼美的地方。可是現在，沒有一個人問：耶和華在哪裡
  land('morning', 'goodland', 'life', { hill: 1.4, grass: 520, flowers: 0.6, trees: ['fig', 'pomegranate', 'olive'] }); const prophet = role('耶利米', [-1.2, -2.8], { pose: 'side' }), elders = [role('祭司', [1, 1.2], { pose: 'down', z: -0.9 }), ...folk(['scribe', [1.9, 2.8], -1, 'plum'], ['prince', [2.8, 4.4], -0.9, 'purple'], ['prophetb', [3.6, 6], -1, 'ochre'])], idol = thing('baal', [2.4, 3.6], -2.4, { scale: fit(0.7, 0.84), hidden: true }); await arrive(CENTRE, '走進肥美的地方');
  await tell(4, 5, { '當聽': () => { prophet.named(2.4); play('horn'); }, '有甚麼不義': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '虛無的神': 'wind' });
  await tell(6, 7, { '領我們': 'step', '有深坑之地': () => { skyTo('scorch', 1.6); play('low'); wind(40, 18); }, '在哪裡呢': () => { setMood('silent'); play('breath'); }, '進入肥美之地': () => { skyTo('morning', 2); setMood('life'); petals(40, CENTRE, 18); play('harp'); }, '玷污我的地': () => { idol.show(1, 'thud'); play('low'); } });
  await tell(8, 8, { '祭司都不說': () => { elders[0].face('glum'); }, '不認識我': () => { elders[1].face('side'); }, '官長違背': () => { elders[2].face('side'); play('drum'); }, '藉巴力說預言': () => { elders[3].face('pray'); words(elders[3], elders[2], 'false', { count: 18 }); play('low'); } }, { endHold: 2.6 }); await close();
}

async function hasANationChangedItsGods() {
  // 坐船到西邊很遠的海島去看看，騎駱駝到東邊的沙漠去問問：有哪一國的人，把自己的神換掉的？天聽見了，都嚇了一跳
  harbour({ ...SKY.noon }, { mood: 'sea', ship: at(3.4, 7), near: 1.8 }); const crew = folk(['sailor', [0.4, 0.4], -0.7, 'teal'], ['merchant', [1.4, 2.2], -0.8, 'plum']), prophet = role('耶利米', [-1, -2.6], { pose: 'side' }); crew.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到海邊');
  await tell(9, 10, { '與你們爭辯': 'drum', '基提海島': () => { crew[0].face('side'); [0, 1, 2].forEach(index => later(index * 0.4, () => birdFlight([at(-6, -11), 5 + index * 0.6, -4], [at(9, 16), 7 + index * 0.5, -8], { kind: 'dove', seconds: 6, scale: 0.6 }))); play('splash'); }, '往基達': () => { const camel = new Beast('camel', at(-8, -14), -1.8, { s: 0.8 }); camel.sp = 2.2; bg(camel.go(at(11, 18), -1.8)); play('step'); }, '有這樣的事沒有': () => { crew.forEach(person => person.face('down')); play('breath'); } });
  await tell(11, 12, { '換了他的神': () => { prophet.face('up'); play('low'); }, '其實這不是神': 'thud', '將他們的榮耀': () => { const crown = thing('goldcrown', [0.2, 0], -0.4, { scale: 0.7, y: 3 }); glint(crown.p.x, 3.4, 0, '#fff0a0', 40); play('light'); later(1.8, () => { crown.hide(0.6); thing('idol', [0.2, 0], -0.4, { scale: 0.5, y: 2.4, hidden: true }).show(0.6, 'thud'); }); }, '要因此驚奇': () => { skyTo('storm', 1.4); play('thunder'); bolt(at(3, 6)); }, '甚為淒涼': () => { setMood('grief'); play('wind'); } }, { endHold: 2.8 }); await close();
}

async function brokenCisterns() {
  // 山邊有一口泉，水一直流，又甜又涼。他們偏偏不要，自己在旁邊挖了一個池子。池子裂開了，水一下子就漏光
  land('scorch', 'judea', 'dust', { hill: 1.2, grass: 200, flowers: 0, trees: ['olive', 'acacia'] }); const spring = thing('wellspring', [-1.4, -3.6], -1.8, { scale: fit(0.8, 1) }), water = gush(spring.p.x, -1.2, { y: 1.8 }), pool = thing('crackedcistern:0', [2, 3.2], -0.9, { scale: fit(0.7, 0.92), hidden: true }), diggers = folk(['man', [0.8, 1], -0.7, 'ochre'], ['youth', [3.2, 5.2], -0.8, 'moss']); water.k = 1; diggers[0].face('dig'); diggers[1].face('dig', true); await arrive(CENTRE, '走到泉水旁邊');
  await tell(13, 13, { '離棄我這': () => { glint(spring.p.x, 2.4, -1, '#c8f0ff', 40); play('splash'); }, '鑿出池子': () => { pool.show(1.2, 'dig'); }, '破裂': () => { pool.setArt('crackedcistern:1'); play('crack'); diggers.forEach(person => person.face('down')); }, '不能存水': () => { later(0.6, () => { pool.setArt('crackedcistern:2'); play('breath'); }); diggers.forEach(person => person.face('glum')); } }, { endHold: 2 });
  await tell(14, 16, { '是僕人嗎': 'low', '少壯獅子': () => { prowler('lion', [7, 13], [4, 6.6], { z: -2.2 }); quake(0.18); }, '無人居住': 'wind', '挪弗人和答比匿人': 'drum' });
  await tell(17, 19, { '自招的嗎': () => { diggers[0].face('sit'); play('breath'); }, '在埃及路上': () => { skyTo('dusk', 3); play('step'); }, '喝大河的水': 'splash', '你自己的惡': 'low', '為苦事': () => { weep(diggers[0], 5); play('flute'); }, '萬軍之耶和華說': () => { heaven(spring.p.x, { rest: 0.4 }).pulse(5); play('light'); } }, { endHold: 2.8 }); await close();
}

async function aWildVine() {
  // 園主種下的是最好的葡萄，長出來的枝子卻歪歪扭扭，結了又小又黑的果子。用再多的肥皂洗，衣服上的那塊髒，還在那裡
  land('noon', 'vineland', 'land', { hill: 1, grass: 420, flowers: 0.1, trees: ['olive', 'fig'] }); const vine = thing('wildgrapes:1', [2, 3], -1.6, { scale: fit(0.8, 1), hidden: true }), yoke = thing('woodyoke:0', [0.9, 1], -0.7, { scale: 0.8 }), washer = folk(['woman', [-0.7, -1.8], -0.7, 'plum'])[0], cloth = thing('woolcloth:red', [3.4, 5.6], -1.2, { scale: fit(0.62, 0.76) }), tub = thing('stonepool', [-0.1, -0.9], -0.2, { scale: 0.34 }); void tub; washer.face('dig'); await arrive(CENTRE, '走進葡萄園');
  await tell(20, 20, { '折斷你的軛': () => { yoke.setArt('woodyoke:1'); play('crack'); glint(yoke.p.x, 1.6, -0.4, '#ffe2a0', 30); }, '解開你的繩索': 'pop', '必不事奉': 'low', '青翠樹下': 'wind' });
  await tell(21, 22, { '我栽你': () => { vine.show(1.4, 'rise'); play('harp'); }, '壞枝子': () => { vine.setArt('wildgrapes:0'); play('low'); washer.face('side'); }, '多用肥皂': () => { for (let i = 0; i < 18; i++) later(i * 0.08, () => sparks().emit({ x: washer.p.x + 0.6 + Math.random() * 0.8, y: 1.4, z: 0, vx: (Math.random() - 0.5) * 0.4, vy: 0.6 + Math.random() * 0.5, life: 2, size: 0.12, color: '#ffffff', bright: 1.1 })); washer.face('dig'); play('splash'); }, '仍然在我面前顯出': () => { glint(cloth.p.x, 2.4, -0.8, '#ff8070', 20); washer.face('glum'); play('breath'); } });
  await tell(23, 25, { '快行的獨峰駝': () => { const camel = new Beast('camel', at(-8, -14), -2.8, { s: 0.8 }); camel.sp = 5; bg(camel.go(at(11, 19), -2.8)); play('step'); }, '你是野驢': () => { const ass = new Beast('donkey', at(9, 16), -2.4, { s: 0.8, flip: true }); ass.sp = 5; ass.rest = true; bg(ass.go(at(-10, -17), -2.4)); play('step'); wind(30, 16); }, '腳上無鞋': 'breath', '我喜愛別神': 'low' }, { endHold: 2.6 }); await close();
}

async function theySaidToWood() {
  // 他對一塊木頭說：你是我的爸爸。對一塊石頭說：是你生了我。平常背對著上帝；大雨來了，才轉過頭來喊：救救我們
  land('dusk', 'ephraimhills', 'hold', { hill: 1.6, grass: 380, flowers: 0, trees: ['oak', 'oak'] }); const wood = thing('woodidol:2', [1.6, 2.4], -1.4, { scale: fit(0.72, 0.86) }), stone = thing('templepillar', [2.8, 4.6], -1.6, { scale: fit(0.6, 0.72) }), men = folk(['prince', [0.4, 0.4], -0.7, 'purple'], ['priest', [-0.4, -1.2], -0.9, 'linen'], ['man', [3.8, 6.4], -0.8, 'ochre']); men[0].face('bow'); men[1].face('pray'); men[2].face('side', true); await arrive(CENTRE, '走到山岡的大樹下');
  await tell(26, 27, { '賊被捉拿': () => { men[2].face('glum'); play('low'); }, '你是我的父': () => { glint(wood.p.x, 2.4, -1, '#ffe2a0', 10); play('breath'); }, '你是生我的': 'thud', '以背向我': () => { men.forEach(person => person.face('up')); play('wind'); }, '起來拯救我們': () => { const shower = rainfall(); shower.fall(0.7, 1); skyTo('storm', 1); play('thunder'); men.forEach(person => person.face('pray')); } });
  await tell(28, 30, { '在哪裡呢': () => { setMood('silent'); play('rain'); }, '與你城的數目相等': () => { [0, 1, 2, 3].forEach(index => later(index * 0.2, () => thing('idol', [-2.6 + index * 1.9, -6.4 + index * 4.4], -2.6, { scale: 0.46, hidden: true }).show(0.5, 'thud'))); }, '你們都違背了我': 'thunder', '不受懲治': () => { men[0].face('glum'); play('low'); }, '殘害的獅子': 'roar' }, { endHold: 2.8 }); await close();
}

async function aBrideForgetsNot() {
  // 新娘子怎麼會忘記自己的婚紗呢？可是我的百姓，把我忘記了，忘了好多好多天，數也數不清
  land('dawn', 'salem', 'strings', { hill: 1, grass: 420, flowers: 0.5, trees: ['fig', 'olive'] }); const bride = folk(['bride', [1.4, 2], -0.7, 'linen'])[0], dress = thing('garment', [2.6, 4.2], -1.2, { scale: fit(0.7, 0.84) }), jewels = thing('jewelbag', [0.6, 0.6], -0.5, { scale: 0.6 }), wanderer = folk(['man', [-0.8, -2.2], -0.7, 'crimson'])[0]; void jewels; bride.face('side'); await arrive(CENTRE, '走到新娘子的門前');
  await tell(31, 32, { '作曠野呢': 'breath', '再不歸向你了': () => { wanderer.face('side', true); play('low'); }, '她的妝飾': () => { glint(bride.p.x, 2, 0, '#fff0c0', 30); play('chime'); }, '她的美衣': () => { glint(dress.p.x, 2.4, -0.8, '#ffffff', 40); heart(bride, { power: 1 }).beat(); play('harp'); }, '我無數的日子': () => { setMood('grief'); skyTo('dusk', 4); petals(40, CENTRE, 18, ['#c8b8a0', '#e8dcc8']); play('flute'); } });
  await tell(33, 35, { '修飾你的道路': 'low', '無辜窮人的血': () => { glint(wanderer.p.x, 1.2, 0, '#c03030', 12); wanderer.face('down'); play('thud'); }, '我無辜': () => { wanderer.face('up'); play('breath'); }, '我必審問你': 'thunder' });
  await tell(36, 37, { '東跑西奔': () => { wanderer.sp = 3; bg((async () => { await walkTo(wanderer, at(0.4, 0.4)); await walkTo(wanderer, at(-1, -2.8), wanderer.p.z, true); await walkTo(wanderer, at(0, -0.6)); wanderer.face('glum'); })()); play('step'); }, '兩手抱頭': () => { wanderer.garb = 'dim'; wanderer.face('pray'); play('flute'); }, '棄絕你所倚靠': () => { skyTo('night', 3, { stars: 1.4 }); play('low'); scrollLine(2); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [youFollowedMe, whereIsTheLord, hasANationChangedItsGods, brokenCisterns, aWildVine, theySaidToWood, aBrideForgetsNot];
