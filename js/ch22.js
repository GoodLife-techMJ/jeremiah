// 耶利米書第二十二章：王宮的門口；離家的沙龍；香柏木的樓房；黎巴嫩的窩；摘下的戒指
import { Actor, bg, fire, glint, later, petals, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { hoard, passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { farTown } from './town.js';
import { cedarPorch } from './citadel.js';
import { lebanon } from './temple.js';
import { mounted, quake } from './battle.js';

async function goDownToThePalace() {
  // 耶利米走到王宮門口，對王說：要公平，不要欺負外地人、孤兒和寡婦。你肯做，這個門就會有君王騎著馬進進出出；你不肯，這裡會變成沒有人的曠野
  cedarPorch(SKY.morning, { mood: 'city', centre: CENTRE, throne: at(3.6, 6.4) }); const king = role('約雅敬', [3.6, 6.4], { pose: 'sit', z: -1.4 }), prophet = role('耶利米', [0.2, -0.4], { pose: 'side' }), poor = folk(['widow', [1.4, 2], -0.8, 'dim'], ['orphan', [2.1, 3.2], -0.6, 'dim'], ['stranger', [2.8, 4.6], -0.9, 'dim']); poor.forEach(person => person.face('side')); await arrive(CENTRE, '走到王宮的門口');
  await tell(1, 3, { '下到猶大王的宮中': () => { prophet.named(2.2); play('step'); }, '坐大衛寶座': () => { king.named(2.4); play('horn'); }, '施行公平和公義': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '孤兒寡婦': () => { poor.forEach(person => heart(person, { power: 1 }).beat()); play('heart'); } });
  await tell(4, 5, { '從這城的各門進入': () => { const horse = mounted('prince', 'purple', at(-8, -14), -2.4, { beast: 'horse', sp: 2.4 }); bg(horse.go(at(11, 18), -2.4)); play('horn'); petals(30, CENTRE, 16); }, '必變為荒場': () => { skyTo('ash', 3); wind(40, 16); play('low'); } });
  await tell(6, 9, { '你如基列': 'harp', '變為曠野': 'wind', '佳美的香柏樹': () => { play('crack'); quake(0.12); }, '扔在火中': () => { fire(at(-2.6, -6.4), -1.6, 0.9, 1, 1); play('fire'); }, '對鄰舍說': () => { passAcross([['merchant', 'plum'], ['stranger', 'dim'], ['envoy', 'coloured']], { speed: 1.8, gap: 1, z: 0.3 }); play('step'); }, '離棄了耶和華': 'flute' }, { endHold: 2.8 }); await close();
}

async function weepForHimWhoGoesAway() {
  // 不要為已經安息的人哭；要為離開家的那一個人哭。約西亞的兒子沙龍，被帶到埃及去了。他一直回頭看，再也看不見自己的家
  land('dusk', 'negev', 'grief', { hill: 1.2, grass: 160, flowers: 0, trees: ['palm', 'acacia'] }); const king = role('猶大王約哈斯', [0.6, 0.6], { pose: 'side', garb: 'dim' }), guards = folk(['egypt', [1.8, 2.8], -1, 'linen'], ['egypt', [-0.4, -1.2], -1, 'linen']); guards.forEach(person => person.face('side')); farTown(at(-4, -9), -11, { scale: fit(0.4, 0.48), seed: 9 }); [[4.4, 11]].forEach(([phone, wide]) => new Actor('pyramid', at(phone, wide), -18, { y: 0.4, scale: 0.5, sink: 0, shadow: false })); await arrive(CENTRE, '走到往埃及的路上');
  await tell(10, 12, { '離家出外的人': () => { callOut(king, '沙龍', 2.6); [king, ...guards].forEach(person => { person.sp = 0.7; bg(walkTo(person, person.p.x + fit(1.2, 2.4), person.p.z)); }); play('step'); }, '不得再回來': () => { king.face('side', true); weep(king, 7); play('flute'); }, '接續他父親': 'horn', '死在被擄去': () => { skyTo('night', 4, { stars: 1.2 }); king.face('glum'); play('low'); }, '再見這地': 'wind' }, { endHold: 3.2 }); await close();
}

async function aHouseOfCedar() {
  // 約雅敬王蓋了一座好大好大的樓，香柏木的牆，塗得紅紅的。工人做了好久，一塊錢也沒拿到。上帝說：你以為住大房子，就是作王嗎？你爸爸幫助窮人，那才叫認識我
  land('noon', 'salem', 'hold', { hill: 0.9, grass: 300, flowers: 0.1, trees: ['olive', 'olive'] }); const palace = thing('palaceblock', [2.8, 5], -3, { scale: fit(0.8, 1) }), workers = folk(['mason', [0.2, -0.2], -0.6, 'dim'], ['cutter', [1.1, 1.2], -0.8, 'dim'], ['man', [-0.6, -1.8], -0.7, 'dim']), king = role('約雅敬', [2.6, 4.4], { pose: 'side', left: true, z: -1 }), planks = thing('planks', [-1.8, -4.4], -1, { scale: 0.7 }); void palace; void planks; workers.forEach(person => person.face('smith')); await arrive(CENTRE, '走到蓋房子的地方');
  await tell(13, 14, { '不給工價': () => { workers.forEach(person => person.face('down')); play('low'); }, '廣大的房': () => { king.face('up'); glint(at(2.8, 5), 4, -2.6, '#ffd8a0', 30); play('chime'); }, '丹色油漆': 'pop' });
  await tell(15, 17, { '在乎造香柏木': () => { heaven(king.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '你的父親': () => { const father = role('約西亞', [-0.2, -0.8], { pose: 'side', left: true, z: -2, hidden: true }); father.appear(1); father.named(2.4); play('harp'); }, '窮乏人伸冤': () => { workers.forEach(person => { person.face('up'); heart(person, { power: 1 }).beat(); }); play('heart'); }, '專顧貪婪': () => { king.face('side'); hoard([3.6, 6.4], -0.6, { stage: 3 }); play('clang'); } });
  await tell(18, 19, { '約雅敬如此說': () => { king.named(2.4); play('drum'); }, '人必不為他舉哀': () => { skyTo('dusk', 3); workers.forEach((person, index) => { person.sp = 1.4; later(index * 0.2, () => bg(walkTo(person, at(-7, -14), person.p.z, true))); }); play('step'); }, '城門之外': () => { setMood('silent'); play('wind'); } }, { endHold: 2.8 }); await close();
}

async function nestedAmongTheCedars() {
  // 你像一隻小鳥，在香柏樹的最高處做窩，覺得什麼都不怕。日子好的時候，我跟你說話，你總是說：我不聽。你從小就是這樣
  lebanon({ ...SKY.gold }, { mood: 'still' }); const nest = thing('nest', [2, 3], -1.6, { scale: 0.8, y: fit(5.4, 4.6) }), bird = thing('restdove:white', [2, 3], -1.4, { scale: 0.44, y: fit(5.8, 5) }), lady = folk(['princess', [0.4, 0.3], -0.6, 'crimson'])[0]; new Actor('veg:cedar', at(2.2, 3.4), -2.2, { scale: fit(1, 1.2) }); void nest; lady.face('up'); await arrive(CENTRE, '走上黎巴嫩的山');
  await tell(20, 21, { '上黎巴嫩哀號': () => { play('horn'); }, '都毀滅了': 'low', '你興盛的時候': () => { heaven(lady.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '我不聽': () => { lady.face('side', true); play('thud'); }, '自幼年以來': 'breath' });
  await tell(22, 23, { '要被風吞吃': () => { wind(140, 24); play('wind'); quake(0.1, 2); }, '在香柏樹上搭窩': () => { bird.hide(0.6); birdFlight([at(2, 3), fit(5.8, 5), -1.4], [at(-7, -13), 10, -8], { seconds: 3, scale: 0.6 }); nest.tip(0.8, 0.8); play('crack'); }, '何等可憐': () => { lady.face('sit'); weep(lady, 6); skyTo('dusk', 3); play('flute'); } }, { endHold: 3 }); await close();
}

async function theSignetRingPulledOff() {
  // 哥尼雅，就算你是我右手的戒指，我也要把你摘下來。王和他的媽媽，坐上車，去很遠的地方。耶利米對著大地喊了三次：地啊，地啊，地啊，聽一聽上帝的話吧
  land('storm', 'salem', 'grief', { hill: 1, grass: 260, flowers: 0, trees: ['stump', 'olive'] }); const ring = thing('goldring', [0.8, 0.8], -0.3, { scale: 0.9, y: 2.8, glow: 0.3 }), king = role('約雅斤', [1.8, 2.8], { pose: 'glum', garb: 'dim' }), mother = role('太后', [2.7, 4.2], { pose: 'glum', garb: 'dim' }), prophet = role('耶利米', [-0.8, -2.2], { pose: 'side' }), guards = folk(['babylonian', [3.8, 6.2], -1, 'iron'], ['babylonianb', [4.6, 7.6], -1.2, 'azure']); guards.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到離開的隊伍旁');
  await tell(24, 25, { '哥尼雅': () => { callOut(king, '哥尼雅', 2.6); play('horn'); }, '帶印的戒指': () => { glint(ring.p.x, 3, 0, '#fff0a0', 40); play('chime'); }, '其上摘下來': () => { bg(ring.to(ring.p.x + 0.4, 0.8, 0.6).then(() => { play('clang'); glint(ring.p.x, 1, 0, '#ffd860', 16); })); }, '尼布甲尼撒': 'drum' });
  await tell(26, 28, { '趕到別國': () => { [king, mother, ...guards].forEach(person => { person.sp = 0.8; bg(walkTo(person, person.p.x + fit(1.4, 3), person.p.z)); }); play('step'); }, '必不得歸回': () => { mother.face('side', true); weep(mother, 6); play('flute'); }, '破壞的器皿': () => { thing('clayflask:1', [0.2, -0.2], -0.2, { scale: 0.6, hidden: true }).show(0.6, 'crack'); } });
  await tell(29, 30, { '地啊': () => { prophet.face('bow'); quake(0.14); play('thud'); later(1, () => play('thud')); later(2, () => play('thud')); }, '當聽耶和華的話': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.5 }).pulse(6); play('light'); }, '算為無子': 'low', '大衛的寶座上': () => { setMood('silent'); play('wind'); scrollLine(22); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [goDownToThePalace, weepForHimWhoGoesAway, aHouseOfCedar, nestedAmongTheCedars, theSignetRingPulledOff];
