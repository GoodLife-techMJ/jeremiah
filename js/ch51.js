// 耶利米書第五十一章：毀滅的風；手中的金杯；造作萬有的主；打碎的斧子；收割的時候；像大魚吞下；海浪遮蓋；心中追想；寬闊的城牆；沉下去的書
import { Actor, bg, fire, glint, later, lerp, play, setMood, tween, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { babylonCanal } from './isaiahlands.js';
import { rainbow } from './garden.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { breathe, chaffWind, stirDust, toss } from './psalmland.js';
import { nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { wavesClap } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { rainfall } from './kingdom.js';
import { bolt, cedarHall } from './citadel.js';
import { babylon } from './prophets.js';
import { greatSea } from './wonders.js';
import { blowHorn, quake } from './battle.js';

async function theDestroyingWind() {
  // 一陣大風吹過巴比倫，像農夫把麥子拋起來，把沒有用的殼吹走。上帝說：以色列和猶大做錯了很多事，我卻沒有丟掉他們。快跑出來吧
  land('dust', 'urland', 'war', { hill: 0.4, grass: 200, flowers: 0, trees: ['palm', 'palm'] }); new Actor('ziggurat', at(3.8, 8), -13, { y: 0.4, scale: fit(0.7, 0.96), sink: 0, shadow: false }); const family = folk(['father', [0.6, 0.6], -0.6, 'clay'], ['mother', [1.5, 2], -0.8, 'teal'], ['girl', [2.1, 3.1], -0.5, 'sun', 0.62]); await arrive(CENTRE, '走到起風的平原');
  await tell(1, 4, { '毀滅的風': () => { chaffWind(CENTRE, { seconds: 7, rate: 110 }); wind(140, 28); play('wind'); }, '簸揚她': () => { toss(at(2, 3), 1.4, -0.6, { count: 60 }); play('step'); }, '被刺透': 'low' });
  await tell(5, 6, { '卻沒有被他的': () => { heaven(at(1.4, 1.9), { rest: 0.5 }).pulse(8); family.forEach(person => { person.face('up'); heart(person, { power: 1 }).beat(); }); play('light'); }, '各救自己的性命': () => { family.forEach((person, index) => { person.sp = 2.8; later(index * 0.2, () => bg(walkTo(person, at(-7, -14), person.p.z, true))); }); play('step'); }, '施行報應': 'thunder' }, { endHold: 3 }); await close();
}

async function aGoldenCup() {
  // 巴比倫本來像一個漂亮的金杯，每個國家都想喝一口，喝了就醉了。忽然，杯子掉下來，酒灑了一地。有人說：我們幫他擦藥吧。可是，已經治不好了
  cedarHall({ mood: 'hold', throne: 60 }); const cup = thing('wrathcup', [1.6, 2.2], -0.4, { scale: fit(0.8, 0.9), y: fit(2.8, 2.4), glow: 0.24 }), nations = folk(['prince', [0.4, 0], -0.8, 'purple'], ['mesha', [2.8, 4.6], -0.8, 'crimson'], ['merchant', [3.7, 6.2], -1, 'azure']); breathe(cup, 0.08); nations.forEach((person, index) => person.face('side', index > 0)); await arrive(CENTRE, '走到金杯前面');
  await tell(7, 8, { '手中的金杯': () => { glint(cup.p.x, cup.p.y + 1.4, 0, '#fff0a0', 40); play('chime'); }, '就顛狂了': () => { nations.forEach(person => person.face('bow')); play('low'); }, '忽然傾覆': () => { bg(cup.to(cup.p.x, 0.9, 0.6)); cup.tip(1.5, 0.7); later(0.6, () => { play('crash'); quake(0.24); glint(cup.p.x + 0.8, 1, 0, '#a02848', 40); }); } });
  await tell(9, 11, { '卻沒有治好': () => { nations.forEach(person => person.face('glum')); play('breath'); }, '在錫安報告': () => { heaven(CENTRE, { rest: 0.4 }).pulse(6); play('horn'); }, '瑪代君王的心': 'drum' });
  await tell(12, 14, { '豎立大旗': 'horn', '你的結局到了': () => { quake(0.24, 2); play('thunder'); }, '像螞蚱一樣': () => { play('bees'); setMood('silent'); } }, { endHold: 3 }); await close();
}

async function makerOfAllThings() {
  // 上帝說一句話，天上就有好多水；祂把雲從地的邊邊拉起來，閃電跟著雨一起下。木頭做的神，連呼吸都沒有
  land('storm', 'fields', 'sky', { hill: 1, grass: 520, flowers: 0.2, trees: ['oak', 'olive'] }); const idol = thing('woodidol', [2.2, 3.4], -1, { scale: fit(0.9, 1) }), smith = folk(['mason', [0.8, 0.8], -0.6, 'ochre'])[0]; await arrive(CENTRE, '走到下雨前的田野');
  await tell(15, 16, { '創造大地': () => { heaven(CENTRE, { rest: 0.3 }).pulse(7); play('light'); }, '鋪張穹蒼': 'star', '多水激動': () => { rainfall(); play('rain'); }, '他造電隨雨': () => { bolt(at(-2.4, -6)); later(1, () => bolt(at(3.6, 8))); play('thunder'); }, '帶出風來': () => { wind(100, 24); play('wind'); } });
  await tell(17, 19, { '銀匠都因他的偶像': () => { smith.face('glum'); play('low'); }, '並無氣息': () => { setMood('silent'); play('breath'); }, '必被除滅': () => { idol.tip(1.45, 1); later(0.8, () => { play('crash'); quake(0.2); }); }, '造作萬有的主': () => { skyTo('morning', 4); setMood('light'); rainbow(at(2, 3), 0, -14, fit(6, 9)); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function theBattleAxe() {
  // 你是我的斧頭。打碎，打碎，再打碎。可是那座專門毀壞別人的山，自己也滾下來了，變成一座燒過的山，連一塊好石頭都沒有剩下
  land('dusk', 'urland', 'war', { hill: 0.6, grass: 100, flowers: 0, trees: ['stump', 'stump'] }); const mount = new Actor('highrock', at(3, 5.4), -4, { scale: fit(1.2, 1.5) }), axe = thing('woodaxe:sharp', [0.6, 0.4], -0.4, { scale: fit(0.9, 1), y: 2, glow: 0.12 }); mount.mat.color.set('#a88070'); breathe(axe, 0.08); await arrive(CENTRE, '走到一座大山前面');
  const chop = times => { for (let i = 0; i < times; i++) later(i * 0.8, () => { bg((async () => { await axe.tip(-0.9, 0.18); play('crack'); quake(0.12); glint(axe.p.x + 1, 2.2, 0, '#e8e0d0', 14); await axe.tip(0, 0.3); })()); }); };
  await tell(20, 23, { '我爭戰的斧子': () => chop(1), '打碎馬': () => chop(3), '打碎男人': () => chop(4), '打碎牧人': () => chop(4) });
  await tell(24, 26, { '所行的諸惡': 'low', '我與你反對': () => { play('thunder'); quake(0.3, 2); heaven(mount.p.x, { rest: 0.2 }).pulse(6); }, '滾下去': () => { bg(tween(2, t => { mount.mesh.rotation.z = -t * 0.24; mount.p.y -= 0.012; })); play('rumble'); stirDust(mount.p.x, 60, 5); }, '燒毀的山': () => { bg(tween(2, t => { mount.mat.color.setRGB(lerp(0.4, 0.045, t), lerp(0.22, 0.03, t), lerp(0.16, 0.035, t)); })); fire(mount.p.x - 0.6, -3.4, 2, 0.8, 1); play('fire'); skyTo('ember', 3); }, '永遠荒涼': () => { setMood('silent'); play('wind'); } }, { endHold: 3 }); await close();
}

async function timeToHarvest() {
  // 吹角！亞拉臘、米尼、亞實基拿，都來了。送信的人跑啊跑，遇到另一個送信的：渡口沒了，蘆葦燒了，城破了！巴比倫像一塊禾場，收割的時候到了
  land('harvest', 'urland', 'war', { hill: 0.4, grass: 300, flowers: 0, trees: ['palm', 'palm'] }); const floor = thing('threshingfloor', [1.8, 2.6], -0.9, { scale: fit(0.5, 0.64) }), horn = folk(['officer', [-0.4, -1.4], -0.8, 'crimson'])[0], runners = folk(['messenger', [-7, -14], -0.5, 'ochre'], ['messenger', [8, 15], -0.5, 'azure']); void floor; await arrive(CENTRE, '走到城外的禾場');
  await tell(27, 29, { '吹角，使列國': () => { blowHorn(horn, 3); play('horn'); }, '亞拉臘、': 'drum', '如螞蚱，': 'bees', '地必震動': () => { quake(0.34, 3); play('rumble'); } });
  await tell(30, 32, { '藏在堅壘之中': 'low', '要彼此相遇': () => { runners.forEach((person, index) => { person.sp = 5; bg(walkTo(person, index ? at(1, 1.2) : at(0.2, -0.2), person.p.z, index > 0)); }); play('step'); }, '葦塘被火燒了': () => { fire(at(3.6, 6.6), -4, 1, 1, 1); play('fire'); skyTo('ember', 3); } });
  await tell(33, 33, { '好像踹穀的禾場': () => { toss(at(1.8, 2.6), 1.3, -0.7, { count: 50 }); play('step'); }, '收割她的時候': () => { runners.forEach(person => person.face('glum')); setMood('silent'); play('breath'); } }, { endHold: 3.2 }); await close();
}

async function swallowedByTheGreatFish() {
  // 錫安說：巴比倫像一條大魚，把我吞下去，把我的好東西都裝進肚子裡，又把我吐出來。上帝說：我替你說話。我要把那片海，變乾
  greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'sea', near: 1.4 }); const lady = role('哀歌的婦人', [1.2, 1.5], { pose: 'glum', z: 0.2 }), fish = thing('sea:whale', [7, 15], -7, { scale: fit(0.6, 0.9), y: -0.6, flip: true }); await arrive(CENTRE, '走到大海的旁邊');
  await tell(34, 35, { '空虛的器皿': 'breath', '像大魚將我吞下': () => { fish.to(at(2, 3.4), -0.2, 5); play('whale'); play('splash'); quake(0.16, 2); }, '損害我的身體': () => { weep(lady, 6); play('flute'); } });
  await tell(36, 40, { '我必為你伸冤': () => { heaven(lady.p.x, { rest: 0.6 }).pulse(9); lady.face('up'); setMood('light'); play('light'); }, '泉源乾涸': () => { fish.to(at(-10, -20), -1.4, 8); play('wind'); }, '獅子咆哮': 'roar', '永不醒起': () => { skyTo('night', 3, { stars: 1.4 }); setMood('silent'); play('low'); }, '宰殺之地': 'breath' }, { endHold: 3 }); await close();
}

async function coveredByTheWaves() {
  // 海水漲起來了，一浪比一浪高，把巴比倫的城牆蓋住了。以前說「誰能比得上我」的城，現在一點聲音都沒有。我的百姓啊，快出來，不要害怕
  greatSea({ ...SKY.dusk }, { centre: CENTRE, mood: 'flood', near: 1.2 }); const tower = new Actor('ziggurat', at(2.6, 4.6), -7, { y: 0.2, scale: fit(0.5, 0.72), sink: 0, shadow: false }); wavesClap(CENTRE, { z: -4 }); await arrive(CENTRE, '走到漲水的岸邊');
  await tell(41, 43, { '何竟被攻取': 'low', '海水漲起': () => { bg(tween(9, t => { tower.p.y = 0.2 - t * fit(4.4, 6); })); play('splash'); quake(0.24, 5); play('whale'); }, '無人經過之地': () => { setMood('silent'); play('wind'); } });
  await tell(44, 46, { '吐出所吞的': 'splash', '從其中出去': () => { passAcross([['father', 'clay'], ['mother', 'teal'], ['boy', 'sun'], ['elder', 'wool'], ['wife', 'plum']], { from: fit(6, 11), to: fit(-7, -13), speed: 2, gap: fit(0.9, 1.3), z: 0.2 }); play('step'); }, '不要心驚膽怯': () => { heaven(CENTRE, { rest: 0.4 }).pulse(7); play('light'); }, '有風聲傳來': 'wind' }, { endHold: 3.4 }); await close();
}

async function rememberJerusalem() {
  // 你們快走，不要停！在很遠的地方，也要記得上帝，心裡要想著耶路撒冷。走在路上的人，抬起頭，好像看見家了
  land('night', 'aramdry', 'strings', { hill: 1, grass: 200, flowers: 0, trees: ['acacia', 'palm'], stars: 2.4 }); const walkers = folk(['father', [0.2, -0.4], -0.6, 'clay'], ['mother', [1.1, 1.2], -0.8, 'teal'], ['boy', [1.8, 2.3], -0.5, 'sun', 0.66], ['elder', [2.7, 3.9], -0.8, 'wool']); walkers.forEach(person => person.face('side')); await arrive(CENTRE, '走到趕路的人身邊');
  await tell(47, 49, { '全地必然抱愧': 'low', '因巴比倫歡呼': () => { play('star'); tune([0, 4, 7, 12], 0.3); }, '必在巴比倫仆倒': 'thud' });
  await tell(50, 53, { '不要站住': () => { walkers.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + fit(1.4, 3), person.p.z)); }); play('step'); }, '心中追想': () => { pictureRow(['cityoutline'], at(1.4, 2), fit(6, 5), { size: fit(2.4, 3), colour: '#ffe2a0' }); walkers.forEach(person => { person.face('up'); heart(person, { power: 1.2 }).beat(); }); play('harp'); }, '滿面慚愧': () => { walkers.forEach(person => person.face('glum')); play('flute'); }, '升到天上': () => { quake(0.14); play('thunder'); } }, { endHold: 3.4 }); await close();
}

async function theBroadWalls() {
  // 巴比倫的城牆，寬到上面可以跑馬車。轟——全部倒下來。大家辛辛苦苦蓋了那麼久，最後，都是空的
  babylon(SKY.storm, { centre: at(2.6, 4.4) }); setMood('war'); const builders = shades([['mason', at(-0.6, -2), -1], ['servant', at(0.4, 0), -1.2]]); builders.forEach(person => person.face('smith')); await arrive(CENTRE, '走到寬寬的城牆下面');
  await tell(54, 56, { '有哀號的聲音': 'flute', '波浪匉訇': () => { play('whale'); quake(0.16, 3); }, '他們的弓折斷': () => { thing('elambow:1', [-1.6, -4], -0.4, { scale: 0.4, hidden: true }).show(0.4, 'crack'); }, '必定施行報應': 'thunder' });
  await tell(57, 58, { '永不醒起': () => { skyTo('deepnight', 3, { stars: 0.6 }); play('low'); }, '必全然傾倒': () => { quake(0.5, 4); play('crash'); later(1, () => play('crash')); stirDust(at(2.6, 4.4), 90, 6); }, '必被火焚燒': () => { fire(at(1.6, 2.4), -4, 1.6, 1, 1); fire(at(3.8, 6.6), -4, 1.6, 1.1, 1); play('fire'); skyTo('ember', 3); }, '必致虛空': () => { builders.forEach(person => person.face('glum')); }, '都必困乏': () => { builders.forEach(person => person.leave(1.6)); setMood('silent'); play('breath'); } }, { endHold: 3.4 }); await close();
}

async function theBookThatSank() {
  // 西萊雅到了巴比倫，站在大河旁邊，把書上的話念完。然後，照耶利米說的，把書綁在石頭上，用力丟進河裡。撲通。一圈一圈的水紋散開，書不見了
  nightRoom(CENTRE, { mood: 'strings', bed: 40, lamp: at(3, 5.2) - CENTRE, dim: 1, extras: false }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'dig', z: -0.8 }), chamberlain = role('西萊雅', [1.8, 2.6], { pose: 'side', left: true, z: -0.8 }), scroll = thing('scroll', [1, 1.2], -0.3, { scale: 0.46, y: 1.4 }); await arrive(CENTRE, '走進耶利米的屋子');
  await tell(59, 60, { '西萊雅與王同去': () => { chamberlain.named(2.6); play('horn'); }, '寫在書上': () => { prophet.named(2.2); play('scribble'); glint(scroll.p.x, 1.9, 0, '#ffe2a0', 24); } }, { endHold: 0.8 });
  const river = await changeScene(() => { babylonCanal(SKY.dusk, { mood: 'still' }); const reader = role('西萊雅', [0.6, 0.6], { pose: 'side', z: -0.6 }), book = thing('stonescroll', [1.4, 1.8], -0.3, { scale: 0.56, y: 0.9 }); standBy(CENTRE); return { reader, book }; });
  await tell(61, 62, { '念這書上的話': () => { river.reader.named(2.2); river.reader.face('down'); play('scribble'); }, '必永遠荒涼': () => { river.reader.face('up'); play('low'); } });
  await tell(63, 64, { '一塊石頭拴': () => { glint(river.book.p.x, 1.6, 0, '#e8d8b0', 24); river.reader.face('dig'); play('creak'); }, '扔在幼發拉底河': () => { const book = river.book, from = { x: book.p.x, y: book.p.y, z: book.p.z }, to = { x: at(2.6, 4.2), z: -4 }; river.reader.face('side'); bg(tween(1.5, t => { book.p.set(lerp(from.x, to.x, t), from.y + Math.sin(t * Math.PI) * 3.6 - t * 0.6, lerp(from.z, to.z, t)); book.mesh.rotation.z = -t * 5; }).then(() => { play('bigsplash'); glint(to.x, 0.9, to.z + 0.4, '#d8f0ff', 90); quake(0.14); book.hide(0.2); for (let i = 0; i < 4; i++) later(i * 0.5, () => { for (let k = 0; k < 24; k++) { const angle = k / 24 * Math.PI * 2, wide = 0.5 + i * 0.6; glint(to.x + Math.cos(angle) * wide, 0.86, to.z + Math.sin(angle) * wide * 0.3, '#a8d8f0', 1); } }); })); }, '如此沉下去': () => { setMood('silent'); play('breath'); }, '不再興起': () => { skyTo('night', 5, { stars: 1.6 }); play('flute'); }, '到此為止': () => { river.reader.face('down'); play('chime'); scrollLine(51); } }, { endHold: 7.4 }); await close(2);
}

export const SCENES = [theDestroyingWind, aGoldenCup, makerOfAllThings, theBattleAxe, timeToHarvest, swallowedByTheGreatFish, coveredByTheWaves, rememberJerusalem, theBroadWalls, theBookThatSank];
