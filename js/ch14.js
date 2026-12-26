// 耶利米書第十四章：空的器皿；求你不要離開；長久的平安；眼淚汪汪；仍要等候你
import { Actor, Beast, bg, glint, later, petals, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { daysGoBy, stirDust } from './psalmland.js';
import { skyTo, tears } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { onHead } from './land.js';
import { rainfall } from './kingdom.js';
import { quake } from './battle.js';

async function theyFoundNoWater() {
  // 好久好久沒有下雨了。有錢人叫小僕人去提水，水池卻乾得裂開。他們抱著空空的瓶子回來，用衣服蓋住臉。連最疼孩子的母鹿，也找不到一根草
  land('scorch', 'drycanaan', 'dust', { hill: 0.8, grass: 40, flowers: 0, trees: ['stump', 'stump'] }); thing('crackedcistern:2', [1.8, 2.8], -1.2, { scale: fit(0.8, 1.04) }); const servants = folk(['youth', [-6, -11], -0.6, 'moss'], ['maid', [-7, -12.6], -0.7, 'rose']), noble = folk(['wealthy', [0, -0.6], -0.8, 'purple'])[0], doe = new Beast('doe', at(4.4, 8), -2.2, { s: 0.8, flip: true }); servants.forEach(person => onHead(person, 'waterjug', { scale: 0.44 })); noble.face('side'); void doe; await arrive(CENTRE, '走到乾掉的水池旁');
  await tell(1, 3, { '城門衰敗': 'low', '坐在地上': () => { noble.face('sit'); stirDust(noble.p.x, 16, 2); play('breath'); }, '打發家僮': () => { servants.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(0.9 - index * 0.8, 1.2 - index * 1.4), person.p.z)); }); play('step'); }, '見沒有水': () => { setMood('silent'); servants.forEach(person => person.face('down')); play('wind'); }, '抱頭而回': () => { servants.forEach((person, index) => { person.sp = 1.2; later(index * 0.3, () => bg(walkTo(person, at(-7, -13), person.p.z, true))); }); play('flute'); } });
  await tell(4, 6, { '地都乾裂': () => { quake(0.1); play('crack'); }, '田野的母鹿': () => { doe.sp = 0.9; doe.rest = true; bg(doe.go(at(3, 5.4), -2.2)); setMood('grief'); play('flute'); }, '野驢站在': () => { const ass = new Beast('donkey', at(-3.6, -8.6), -5, { s: 0.7 }); void ass; play('low'); }, '眼目失明': 'breath' }, { endHold: 2.8 }); await close();
}

async function doNotLeaveUs() {
  // 上帝啊，祢怎麼像一個過路的客人，只住一個晚上就要走呢？祢明明就在我們中間，求祢不要離開
  land('night', 'upland', 'grief', { hill: 1.2, grass: 200, flowers: 0, trees: ['olive', 'stump'], stars: 1.4 }); const hut = new Actor('house:1', at(2.8, 4.8), -2.6, { scale: fit(0.7, 0.84) }), lamp = lampOn([1.6, 2.6], -1.4, { lit: true, main: false }), prophet = role('耶利米', [0.2, -0.4], { pose: 'pray' }), light = heaven(at(3.8, 7), { rest: 0.7 }); void hut; void lamp; await arrive(CENTRE, '走到夜裡的客棧門口');
  await tell(7, 8, { '為你名的緣故': () => { prophet.named(2.2); play('harp'); }, '得罪了你': 'low', '像寄居的': () => { bg(light.to(0.3, 2)); play('breath'); }, '只住一宵': () => { prophet.face('side'); play('wind'); } });
  await tell(9, 9, { '像受驚的人': 'breath', '仍在我們中間': () => { light.pulse(6); play('light'); }, '求你不要離開': () => { prophet.face('pray'); heart(prophet, { power: 1.3 }).beat(); weep(prophet, 6); play('flute'); } }, { endHold: 3.2 }); await close();
}

async function peaceTheyPromised() {
  // 別的先知笑嘻嘻地說：不會有戰爭，不會餓肚子，會一直一直平安喔。上帝說：我沒有派他們去，也沒有對他們說過話，那是他們自己心裡編出來的
  land('dust', 'salem', 'hold', { hill: 0.9, grass: 160, flowers: 0, trees: ['olive', 'stump'] }); const liars = [role('假先知', [1.4, 2.2], { pose: 'down', z: -0.9 }), ...folk(['prophetc', [2.6, 4.2], -1, 'saffron'])], listeners = folk(['man', [3.6, 6], -0.6, 'dim'], ['mother', [4.4, 7.4], -0.8, 'dim']), prophet = role('耶利米', [-0.8, -2.2], { pose: 'side' }); listeners.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到說好話的先知那裡');
  await tell(10, 12, { '不禁止腳步': 'step', '不要為這百姓祈禱': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '不聽他們的呼求': 'low' });
  await tell(13, 14, { '唉': () => { prophet.face('up'); play('breath'); }, '必不看見刀劍': () => { words(liars[0], listeners[0], 'false', { count: 26 }); play('flute'); }, '長久的平安': () => { liars.forEach(person => person.face('pray')); petals(20, at(2, 3.2), 5); play('chime'); }, '沒有打發他們': () => { play('thunder'); quake(0.14); }, '本心的詭詐': () => { liars.forEach(person => glint(person.p.x, 1.5, 0, '#786c94', 14)); play('low'); } });
  await tell(15, 16, { '必被刀劍饑荒': () => { skyTo('ash', 3); play('drum'); liars.forEach(person => person.face('glum')); }, '無人葬埋': () => { setMood('silent'); wind(40, 16); play('wind'); } }, { endHold: 2.8 }); await close();
}

async function nightAndDayMyTears() {
  // 眼淚一直流，白天流，晚上也流，停不下來。走到田裡，看見受傷的人；走進城裡，看見餓壞的人
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.6 }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'sit' }), weak = folk(['widow', [2.2, 3.4], -0.8, 'dim'], ['orphan', [2.9, 4.6], -0.6, 'dim']); weak.forEach(person => person.face('sit')); await arrive(CENTRE, '走到耶利米坐著的地方');
  await tell(17, 18, { '眼淚汪汪': () => { prophet.named(2.2); tears(prophet, 16, 16); weep(prophet, 14); play('flute'); }, '晝夜不息': () => { bg(daysGoBy([SKY.night, SKY.dawn, SKY.dusk], 1.5)); }, '出往田間': () => { prophet.face('side'); play('step'); }, '因饑荒患病': () => { prophet.face('side'); const loaf = thing('bread', [1.2, 1.6], -0.4, { scale: 0.34, y: 1.1, hidden: true }); loaf.show(0.6, 'pop'); loaf.to(at(2.2, 3.4), 1.1, 1.4); play('heart'); }, '毫無知識': 'low' }, { endHold: 3 }); await close();
}

async function yetWeWaitForYou() {
  // 哪一個假神會下雨呢？天自己會下雨嗎？不會呀。耶利米跪在裂開的地上說：只有祢能，所以，我們還是要等祢。風裡，好像有一點點濕濕的味道
  land('dust', 'drycanaan', 'still', { hill: 1, grass: 50, flowers: 0, trees: ['stump', 'stump'] }); const prophet = role('耶利米', [0.6, 0.4], { pose: 'glum' }), idols = [[2.4, 4], [3.4, 5.8]].map((spot, index) => thing(['baal', 'idol'][index], spot, -1.8, { scale: [0.5, 0.6][index] })); await arrive(CENTRE, '走到跪著的人旁邊');
  await tell(19, 21, { '全然棄掉猶大嗎': 'low', '無法醫治呢': () => { weep(prophet, 5); play('flute'); }, '承認自己的罪惡': () => { prophet.face('bow'); play('breath'); }, '榮耀的寶座': 'chime', '所立的約': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(5); play('light'); } });
  await tell(22, 22, { '有能降雨的嗎': () => { idols.forEach(idol => glint(idol.p.x, 1.6, -1.6, '#8c8c9c', 6)); setMood('silent'); play('wind'); }, '天能自降甘霖': () => { prophet.face('up'); play('breath'); }, '不是你嗎': () => { skyTo('storm', 4); setMood('hold'); play('thunder'); }, '仍要等候你': () => { heart(prophet, { power: 1.4 }).beat(); play('harp'); later(1.4, () => { rainfall().fall(0.14, 3); play('rain'); }); scrollLine(14); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [theyFoundNoWater, doNotLeaveUs, peaceTheyPromised, nightAndDayMyTears, yetWeWaitForYou];
