// 耶利米書第三十一章：永遠的愛；正直的路；拉結的眼淚；愛子以法蓮；睡得香甜；寫在心上；日月的定例
import { Actor, Beast, bg, glint, later, petals, play, setMood } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { babylonCanal } from './isaiahlands.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { breathe, cord, daysGoBy, moonByNight, toss, way } from './psalmland.js';
import { nightRoom, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { growingVine } from './psalmstories.js';
import { glide, lightsAround } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { cheer } from './kingdom.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function anEverlastingLove() {
  // 上帝說：我用永遠的愛愛你。曠野裡，一群走得很累的人停下來，抬起頭。然後有人拿起手鼓，大家跳起舞來，山上又種滿了葡萄
  land('dawn', 'steppe', 'hold', { hill: 1.2, grass: 260, flowers: 0.1, trees: ['acacia', 'acacia'] }); const walkers = folk(['father', [0, -0.6], -0.6, 'clay'], ['mother', [1, 1], -0.8, 'teal'], ['dancer', [2, 2.6], -0.6, 'sun'], ['elder', [2.9, 4.2], -0.8, 'wool']); walkers.forEach(person => person.face('sit')); await arrive(CENTRE, '走進清晨的曠野');
  await tell(1, 3, { '作我的子民': () => { heaven(CENTRE, { rest: 0.4 }).pulse(6); play('light'); }, '在曠野蒙恩': 'chime', '永遠的愛': () => { walkers.forEach((person, index) => later(index * 0.25, () => { person.face('up'); heart(person, { power: 1.4 }).beat(); })); setMood('strings'); play('heart'); }, '慈愛吸引你': () => { petals(36, CENTRE, 18); play('harp'); } }, { endHold: 0.8 });
  const hills = await changeScene(() => { land('morning', 'vineland', 'pipe', { hill: 1.4, grass: 460, flowers: 0.5, trees: ['fig', 'olive'] }); const dancers = folk(['dancer', [0.2, 0], -0.5, 'sun'], ['bride', [1.1, 1.4], -0.7, 'crimson'], ['youth', [2, 2.8], -0.5, 'moss'], ['girl', [2.8, 4.2], -0.6, 'plum', 0.66]), vine = growingVine(at(4, 7.4), -2.6, { stage: 0 }), watchman = new Actor('human:gatekeeper:down:azure', at(-2.6, -6), -4.4, { scale: 0.8 }); standBy(CENTRE); return { dancers, vine, watchman }; });
  await tell(4, 6, { '再建立你': 'rise', '一同跳舞': () => { cheer(hills.dancers, at(1.6, 2.2), { flowers: 50 }); tune([0, 4, 7, 4, 7, 12, 7, 12], 0.2); play('cymbal'); }, '栽種葡萄園': () => { hills.vine.grow?.(3, 2.4); play('star'); }, '起來吧': () => { play('horn'); }, '上錫安': () => { hills.dancers.forEach(person => person.face('up')); play('harp'); } }, { endHold: 3 }); await close();
}

async function aStraightPathByTheRiver() {
  // 看不見的人、走不快的人、抱著小寶寶的媽媽，全部都一起回來。路在河邊，直直的，不會跌倒。上帝像牧人看著羊一樣，走在旁邊
  babylonCanal(SKY.gold, { mood: 'land' }); const leader = folk(['neighbour', [2.6, 4.4], -0.5, 'wool'])[0]; leader.face('side'); await arrive(CENTRE, '走到河邊的路上');
  await tell(7, 9, { '歡樂歌唱': () => { play('horn'); }, '從北方領來': () => { passAcross([['father', 'clay'], ['leper', 'dim'], ['mother', 'teal'], ['elder', 'wool'], ['girl', 'sun'], ['wife', 'plum'], ['youth', 'moss'], ['orphan', 'dim'], ['man', 'ochre'], ['woman', 'azure']], { speed: 1.2, gap: fit(1, 1.3), z: -0.9 }); play('step'); }, '哭泣而來': 'flute', '走正直的路': () => { heaven(CENTRE, { rest: 0.4 }).pulse(6); play('light'); }, '以法蓮是我的長子': 'heart' });
  await tell(10, 11, { '看守羊群': () => { [[-3, -7], [-3.8, -8.6], [-4.6, -10]].forEach(([phone, wide], index) => { const sheep = new Beast('sheep', at(phone, wide), -1.6 - index * 0.2, { s: 0.6 }); sheep.sp = 1; sheep.rest = true; bg(sheep.go(at(phone + 4, wide + 8), sheep.p.z)); }); play('sheep'); }, '更強之人的手': 'drum' }, { endHold: 0.6 });
  const mount = await changeScene(() => { land('morning', 'pasture', 'pipe', { hill: 1.6, grass: 560, flowers: 0.8, trees: ['fig', 'pomegranate'] }); const gifts = [['sack:1', [-0.8, -2.4]], ['wineskin', [0, -1]], ['oiljar', [0.7, 0.3]]].map(([art, spot]) => thing(art, spot, -0.4, { scale: 0.54, hidden: true })), dancers = folk(['bride', [1.4, 1.6], -0.6, 'crimson'], ['youth', [2.1, 2.8], -0.7, 'moss'], ['elder', [2.8, 4], -0.6, 'wool'], ['mother', [3.5, 5.2], -0.8, 'teal']); standBy(CENTRE); return { gifts, dancers }; });
  await tell(12, 14, { '五穀、新酒': () => { mount.gifts.forEach((gift, index) => later(index * 0.4, () => gift.show(0.5, 'pop'))); }, '澆灌的園子': () => { petals(60, CENTRE, 18, ['#bfe4ff', '#e4f4ff', '#a8d8f8']); play('rain'); }, '歡樂跳舞': () => { cheer(mount.dancers, at(2.4, 3.4), { flowers: 60 }); tune([0, 4, 7, 9, 12], 0.22); play('cymbal'); }, '悲哀變為歡喜': () => { mount.dancers.forEach(person => heart(person, { power: 1.2 }).beat()); play('harp'); }, '因我的恩惠知足': 'chime' }, { endHold: 3 }); await close();
}

async function rachelWeeping() {
  // 拉瑪的路邊，有一個媽媽在哭，她叫拉結。孩子都不在了，誰來勸都沒有用。上帝輕輕地說：不要哭了，擦擦眼淚，你的孩子會回來
  land('dusk', 'salem', 'grief', { hill: 1, grass: 240, flowers: 0, trees: ['olive', 'stump'] }); const mother = role('拉結', [0.6, 0.6], { pose: 'glum' }), pillar = thing('headstone', [1.8, 2.6], -1, { scale: 0.7 }); void pillar; await arrive(CENTRE, '走到拉瑪的路邊');
  await tell(15, 15, { '在拉瑪聽見': () => { play('flute'); }, '拉結哭她兒女': () => { mother.named(2.6); weep(mother, 8); }, '不肯受安慰': () => { mother.face('bow'); play('breath'); }, '都不在了': () => { setMood('silent'); play('low'); } });
  await tell(16, 17, { '禁止聲音': () => { heaven(mother.p.x, { rest: 0.5 }).pulse(8); play('light'); }, '從敵國歸回': () => { mother.face('up'); setMood('strings'); skyTo('dawn', 5); }, '必有指望': () => { heart(mother, { power: 1.4 }).beat(); play('heart'); }, '兒女必回到': () => { folk(['boy', [8, 14], -0.5, 'sun', 0.66], ['girl', [9, 15.4], -0.7, 'plum', 0.62], ['youth', [10, 17], -0.6, 'moss']).forEach((child, index) => { child.sp = 3; bg(walkTo(child, at(1.5 + index * 0.8, 1.8 + index * 1.2), child.p.z, true).then(() => heart(child, { power: 1 }).beat())); }); play('step'); later(1.4, () => play('harp')); } }, { endHold: 4 }); await close();
}

async function ephraimMyDearSon() {
  // 以法蓮拍著自己的腿說：我以前不聽話，像一頭不肯戴軛的小牛，現在我知道錯了。上帝說：他是我的寶貝兒子啊！我每次罵他，心裡都還是想著他
  land('dust', 'ephraimhills', 'hold', { hill: 1.4, grass: 380, flowers: 0.2, trees: ['oak', 'olive'] }); const son = role('以法蓮', [0.8, 0.8], { pose: 'glum', label: '以法蓮' }), calf = new Beast('cowlean', at(2.8, 4.8), -1.4, { s: 0.6, flip: true }); void calf; await arrive(CENTRE, '走到難過的以法蓮身邊');
  await tell(18, 19, { '以法蓮為自己悲歎': () => { son.named?.(2.6); play('flute'); }, '不慣負軛的牛犢': () => { bg(calf.go(at(4.2, 7.4), -1.4)); play('thud'); }, '我便回轉': () => { son.face('down'); play('breath'); }, '拍腿歎息': () => { son.face('bow'); play('drum'); }, '抱愧蒙羞': () => { weep(son, 5); } });
  await tell(20, 20, { '我的愛子嗎': () => { heaven(son.p.x, { rest: 0.6 }).pulse(9); setMood('strings'); play('light'); }, '仍深顧念他': () => { son.face('up'); heart(son, { power: 1.5 }).beat(); play('heart'); }, '必要憐憫他': () => { petals(40, son.p.x, 14); lightsAround(son, { count: 6 }); play('harp'); } });
  await tell(21, 22, { '設立指路碑': () => { [[1.8, 2.8], [3, 5.6], [4.2, 8.4]].forEach((spot, index) => later(index * 0.5, () => thing('headstone', spot, -1.2, { scale: 0.5, hidden: true }).show(0.6, 'thud'))); }, '你當回轉': () => { son.sp = 1.6; bg(walkTo(son, at(2.4, 4.4), son.p.z)); way((t, bend) => [at(0, -1) + t * fit(7, 14), 0.8 + Math.sin(t * 4) * 0.2 * bend], { wide: 1 }).lit(1, 3); play('step'); }, '一件新事': 'chime' }, { endHold: 3 }); await close();
}

async function mySleepWasPleasant() {
  // 耶利米睡著了，夢見農夫和牧羊人一起住在自己的家鄉，每個人都吃得飽飽的。他醒來，伸伸懶腰說：我睡得好香！這本書裡，他很少笑，這一次他笑了
  nightRoom(CENTRE, { mood: 'rest', bed: at(1.6, 2.4) - CENTRE, lamp: at(-2.4, -5.6) - CENTRE, dim: 0.9, extras: false }); const prophet = role('耶利米', [1.6, 2.4], { pose: 'lie', z: -0.8 }); await arrive(CENTRE, '輕輕走到睡著的耶利米旁邊');
  await tell(23, 25, { '公義的居所': () => { pictureRow(['cityoutline'], prophet.p.x, fit(5.4, 4.6), { size: fit(2.4, 2.8), colour: '#ffe2a0' }); play('star'); }, '農夫和放羊的人': 'sheep', '使他飽飫': () => { heart(prophet, { power: 1 }).beat(); play('harp'); } });
  await tell(26, 26, { '我醒了': () => { prophet.wake?.('sit'); prophet.face('sit'); play('chime'); skyTo('morning', 3); }, '睡得香甜': () => { prophet.face('up'); play('bird'); heart(prophet, { power: 1.2 }).beat(); } }, { endHold: 1.4 });
  const field = await changeScene(() => { land('morning', 'pasture', 'land', { hill: 0.9, grass: 520, flowers: 0.5, trees: ['fig', 'olive'] }); furrows(CENTRE + fit(1, 2), { rows: 4, wide: fit(8, 15) }); const sower = folk(['father', [0.4, 0.4], -0.6, 'clay'])[0], child = folk(['boy', [1.3, 1.6], -0.4, 'sun', 0.66])[0], vine = thing('wildgrapes:0', [2.6, 4.2], -0.6, { scale: 0.56 }); sower.face('dig'); void vine; standBy(CENTRE); return { sower, child }; });
  await tell(27, 30, { '人的種': () => { toss(field.sower.p.x, 1.5, -0.4, { count: 40 }); play('pop'); }, '拔出、拆毀': 'thud', '建立、栽植': () => { new Actor('tree:olive:1', at(3.8, 7), -2, { scale: fit(0.5, 0.66), birth: 0.001 }).birth(1.6); play('rise'); }, '酸葡萄': () => { field.child.face('glum'); play('creak'); }, '必酸倒': () => { field.sower.face('down'); field.child.face('down'); play('chime'); } }, { endHold: 3 }); await close();
}

async function writtenOnTheirHearts() {
  // 以前，約是寫在石頭上的，大家一直忘記。上帝說：我要立一個新的約，這一次，寫在他們的心上。每個人胸口，都亮起一塊小小的心形的版
  land('deepnight', 'salem', 'strings', { hill: 0.9, grass: 300, flowers: 0.2, trees: ['olive', 'fig'], stars: 2 }); const stones = thing('tablets', [1.4, 1.8], -0.6, { scale: 0.8, y: 2.6, glow: 0.3 }), household2 = folk(['father', [-0.4, -1.4], -0.6, 'clay'], ['mother', [0.6, 0.4], -0.8, 'teal'], ['girl', [1.4, 1.8], -0.4, 'sun', 0.64], ['youth', [2.2, 3.2], -0.8, 'moss'], ['elder', [3.1, 4.8], -0.6, 'wool']); breathe(stones, 0.06); household2.forEach(person => person.face('up')); await arrive(CENTRE, '走到星星下的人群');
  await tell(31, 32, { '另立新約': () => { heaven(stones.p.x, { rest: 0.4 }).pulse(8); play('light'); }, '拉著他們祖宗的手': 'harp', '背了我的約': () => { play('crack'); quake(0.16); bg(stones.hide(1.4)); setMood('silent'); household2.forEach(person => person.face('glum')); } });
  await tell(33, 34, { '放在他們裡面': () => { setMood('strings'); play('scribble'); household2.forEach((person, index) => later(index * 0.5, () => { const tablet = thing('hearttablet', person.p.x - CENTRE, person.p.z + 0.2, { y: person.p.y + 3.4, scale: 0.34, hidden: true, glow: 0.4 }); bg(tablet.show(0.6).then(() => tablet.to(person.p.x, person.p.y + 0.72, 1.2)).then(() => { glint(person.p.x, person.p.y + 1, person.p.z + 0.4, '#ffe2a0', 30); play('chime'); person.face('down'); })); })); }, '寫在他們心上': () => { household2.forEach((person, index) => later(1 + index * 0.4, () => heart(person, { power: 1.5 }).beat())); play('heart'); }, '作我的子民': () => { lightsRise([1.4, 1.8], { count: 60, wide: 4 }); play('harp'); }, '從最小的到至大的': () => { household2.forEach(person => person.face('up')); }, '不再記念': () => { skyTo('dawn', 5); petals(50, CENTRE, 20); tune([0, 4, 7, 12, 16], 0.3); } }, { endHold: 4 }); await close();
}

async function ordinancesOfSunAndMoon() {
  // 白天有太陽，晚上有月亮和星星，海浪一直拍，每天都一樣。上帝說：除非這些都停了，我才會不要你們。有人拿著線，把新的城量好了
  greatSea({ ...SKY.night }, { centre: CENTRE, mood: 'sea', near: 1.4 }); moonByNight(-0.14); await arrive(CENTRE, '走到夜裡的海邊');
  await tell(35, 37, { '使太陽白日發光': () => { bg(daysGoBy([SKY.dawn, SKY.noon, SKY.dusk, SKY.night], 1)); play('star'); }, '攪動大海': () => { play('whale'); play('splash'); }, '若能在我面前廢掉': 'chime', '若能量度上天': () => { glide('swallow', [at(-5, -12), 4.6, -4], [at(6, 13), 6, -4], { seconds: 6, scale: 0.4 }); play('star'); } }, { endHold: 0.6 });
  const city = await changeScene(() => { land('morning', 'salem', 'hold', { hill: 1, grass: 420, flowers: 0.5, trees: ['olive', 'fig'] }); farTown(at(2.8, 5), -8, { scale: fit(0.62, 0.84), wings: 2, seed: 31 }); const measurers = folk(['mason', [-1.4, -3.4], -0.5, 'ochre'], ['youth', [2.8, 5.2], -0.5, 'moss']); measurers[1].face('side', true); standBy(CENTRE); return measurers; });
  await tell(38, 40, { '哈楠業樓': 'horn', '準繩要往外量出': () => { cord(() => [city[0].p.x + 0.4, 1.8, -0.4], () => [city[1].p.x - 0.4, 1.8, -0.4], { colour: '#ffe2a0', slack: 0.2 }); city.forEach(person => person.face('down')); play('chime'); }, '歸耶和華為聖': () => { heaven(at(2, 3.6), { rest: 0.5 }).pulse(8); play('light'); }, '不再傾覆': () => { play('harp'); scrollLine(31); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [anEverlastingLove, aStraightPathByTheRiver, rachelWeeping, ephraimMyDearSon, mySleepWasPleasant, writtenOnTheirHearts, ordinancesOfSunAndMoon];
