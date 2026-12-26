// 耶利米書第五十二章：城被攻破；燒掉的殿；打碎的銅柱；四千六百人；抬起頭來
import { Actor, R, bg, fade, fire, glint, later, petals, play, setMood, tally } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing } from './proverbstage.js';
import { daysGoBy, stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { prisonCell } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven, holding } from './actors.js';
import { farTown } from './town.js';
import { cedarHall } from './citadel.js';
import { templeCourt } from './temple.js';
import { ruinedCourt } from './prophets.js';
import { farLights, lightAt, quake, smokeColumn } from './battle.js';

async function theCityFell() {
  // 西底家二十一歲作王，十一年後，城破了。這個故事已經說過一次，現在再說一次，因為不可以忘記。夜裡，一個人被鎖著，慢慢走遠
  land('storm', 'salem', 'grief', { hill: 1, grass: 80, flowers: 0, trees: ['stump', 'stump'] }); farTown(at(2.6, 4.6), -7.6, { scale: fit(0.66, 0.9), wings: 2, seed: 52 }); const king = role('西底家王', [0.8, 0.8], { pose: 'glum' }); await arrive(CENTRE, '走到被圍住的城外');
  await tell(1, 3, { '年二十一歲': () => { king.named(2.4); bg(tally('在位', 0, 11, '年', 2.4)); play('horn'); }, '看為惡的事': 'low', '自己的面前趕出': 'thunder' });
  await tell(4, 6, { '對城安營': () => { play('drum'); quake(0.16, 2); northRiders(fit(4, 7), { spot: [3.4, 7], z: -5 }); }, '城被圍困': () => { bg(daysGoBy([SKY.dusk, SKY.night, SKY.ash], 0.9)); }, '都沒有糧食': () => { king.face('down'); play('flute'); } }, { endHold: 0.6 });
  const flight = await changeScene(() => { land('deepnight', 'jordan', 'silent', { hill: 0.8, grass: 120, flowers: 0, trees: ['palm', 'stump'], stars: 1.2 }); const runner = role('西底家王', [-3, -7], { pose: 'side', garb: 'dim' }), guards = shades([['soldier', at(-8, -15), -1], ['soldier', at(-9, -16.6), -0.8]]); standBy(CENTRE); return { runner, guards }; });
  await tell(7, 9, { '城被攻破': () => { play('crash'); quake(0.3); }, '往亞拉巴逃去': () => { flight.runner.sp = 2.6; bg(walkTo(flight.runner, at(2, 3.2), flight.runner.p.z)); play('step'); }, '在耶利哥的平原': () => { flight.guards.forEach((person, index) => { person.sp = 3.4; bg(walkTo(person, at(0.8 - index * 0.8, 1.2 - index * 1.4), person.p.z)); }); play('drum'); }, '審判他': () => { flight.runner.face('glum'); play('low'); } });
  await tell(10, 11, { '殺了他的眾子': () => { flight.runner.face('bow'); setMood('silent'); play('breath'); }, '剜了西底家的眼睛': () => { bg(fade(0.9, 1.2)); play('low'); }, '用銅鍊鎖著': () => { bg(fade(0, 1.8)); flight.guards.forEach(person => person.leave(0.4)); flight.runner.sp = 0.5; bg(walkTo(flight.runner, at(3.4, 6), flight.runner.p.z)); play('clang'); }, '直到他死的日子': 'flute' }, { endHold: 3.4 }); await close();
}

async function theHouseThatWasBurned() {
  // 聖殿，王宮，每一間大房子，都燒了。火燒了好久。早上，灰還是熱的，只有風的聲音。最窮的人留下來，拿起鋤頭，慢慢地挖土
  templeCourt({ ...SKY.deepnight }, { stage: 4, centre: at(2.6, 4.4), pillars: true, mood: 'grief' }); await arrive(CENTRE, '走到聖殿的前面');
  await tell(12, 13, { '護衛長尼布撒拉旦': 'drum', '用火焚燒': () => { [[1.8, 3, 0.9], [2.6, 4.4, 5.6], [3.4, 5.8, 0.9], [2, 3.4, 4], [3.2, 5.4, 4.2]].forEach(([phone, wide, y], index) => later(index * 0.6, () => { fire(at(phone, wide), -4.6, y, 1, 1); play('fire'); })); smokeColumn(at(2.6, 4.4), -5, { y: 6, strength: 2, colour: '#4c4048' }); skyTo('ember', 5); quake(0.14, 3); }, '各大戶家的房屋': 'crash' }, { endHold: 1.6 });
  const ruin = await changeScene(() => { ruinedCourt({ ...SKY.ash }, { centre: at(2.6, 4.4), mood: 'silent' }); standBy(CENTRE); return null; }); void ruin;
  await tell(14, 15, { '四圍的城牆': () => { play('crash'); quake(0.24, 2); stirDust(at(2.6, 4.4), 50, 5); }, '都擄去了': () => { passAcross([['father', 'dim'], ['mother', 'sack'], ['boy', 'ash'], ['elder', 'dim'], ['widow', 'sack']], { speed: 1.1, gap: fit(1, 1.4), z: -0.8 }); play('flute'); } }, { endHold: 1.4 });
  const field = await changeScene(() => { land('dawn', 'vineland', 'still', { hill: 1.2, grass: 300, flowers: 0, trees: ['fig', 'stump'] }); const poor = folk(['father', [0.8, 0.8], -0.6, 'sack'], ['widow', [1.8, 2.6], -0.8, 'dim']); poor[0].face('dig'); poor[1].face('glum'); standBy(CENTRE); return poor; });
  await tell(16, 16, { '民中最窮的': 'breath', '耕種田地': () => { heaven(at(1.2, 1.6), { rest: 0.4 }).pulse(5); field[1].face('dig'); play('dig'); } }, { endHold: 3.2 }); await close();
}

async function theBronzeWasBroken() {
  // 所羅門做的銅柱，十八肘高，上面有一百個石榴；還有銅海，下面有十二頭銅牛。每一樣都被打碎，搬走了。有人一樣一樣地記下來，好像在跟它們說再見
  ruinedCourt({ ...SKY.dusk }, { centre: at(4, 8), embers: false }); setMood('grief'); const broken = [[-1.6, -4.4], [2.2, 3.4]].map(([phone, wide]) => new Actor('brokenpillar', at(phone, wide), -2.4, { scale: fit(0.6, 0.8) })), scribe = role('巴錄', [0.4, 0.2], { pose: 'down' }), haulers = folk(['babylonian', [1.6, 2.2], -0.8, 'azure'], ['babylonian', [3.2, 5.2], -1, 'azure']); void broken; haulers.forEach(person => person.face('smith')); await arrive(CENTRE, '走到打碎的銅柱旁邊');
  await tell(17, 19, { '都打碎了': () => { play('clang'); quake(0.14); glint(at(2.2, 3.4), 2, -2, '#ffd890', 24); }, '運到巴比倫去了': () => { haulers.forEach((person, index) => { holding(person, ['ingots', 'goldvessel'][index], { dx: 0.3, dy: 0.6, scale: 0.42 }); person.sp = 1.6; bg(walkTo(person, at(9, 17), person.p.z)); }); play('step'); }, '蠟剪、盤子': 'chime', '金的銀的': 'chime' });
  await tell(20, 23, { '兩根銅柱': () => { const row = pictureRow(['bronzepillar', 'bronzesea'], CENTRE, fit(5.8, 5), { size: fit(2, 2.4), colour: '#ffe2a0' }); void row; play('harp'); }, '高十八肘': () => { bg(tally('高', 0, 18, '肘', 2)); }, '網子和石榴': 'chime', '共有一百石榴': () => { bg(tally('石榴', 0, 100, '個', 2.6)); scribe.face('dig'); play('scribble'); } }, { endHold: 3.6 }); await close();
}

async function fourThousandSixHundred() {
  // 第一次，三千零二十三個人；第二次，八百三十二個人；第三次，七百四十五個人。每一個數字，都是一個一個的人，都有名字。一共，四千六百個
  land('ash', 'aramdry', 'grief', { hill: 0.9, grass: 60, flowers: 0, trees: ['stump', 'acacia'] }); await arrive(CENTRE, '走到很長很長的路上');
  await tell(24, 27, { '大祭司西萊雅': () => { passAcross([['priest', 'dim'], ['priestb', 'dim'], ['officer', 'ash'], ['judge', 'dim'], ['scribe', 'sack'], ['father', 'dim'], ['elder', 'sack']], { speed: 0.55, gap: fit(1, 1.4), z: -0.8 }); play('step'); }, '六十個人': 'low', '把他們擊殺': () => { setMood('silent'); bg(fade(0.85, 1.4)); play('breath'); later(3, () => bg(fade(0, 2))); }, '離開本地': 'wind' });
  await tell(28, 30, { '三千零二十三名': () => { bg(tally('第一次', 0, 3023, '人', 2.6)); passAcross([['father', 'dim'], ['mother', 'sack'], ['youth', 'dim'], ['girl', 'ash'], ['elder', 'dim'], ['widow', 'sack'], ['boy', 'dim'], ['woman', 'ash'], ['man', 'dim'], ['maid', 'sack']], { speed: 1.2, gap: fit(0.8, 1.2), z: -1.2 }); play('flute'); }, '八百三十二人': () => bg(tally('第二次', 0, 832, '人', 2.4)), '七百四十五名': () => bg(tally('第三次', 0, 745, '人', 2.4)), '四千六百人': () => { bg(tally('共有', 0, 4600, '人', 3)); const lamps = farLights(200); for (let i = 0; i < 160; i++) lightAt(lamps, at(-6, -17) + R() * fit(12, 34), -5 - R() * 8, { colour: '#ffd890', size: 0.24, lift: 0.8 + R() * 2.4, delay: i * 0.02 }); play('star'); } }, { endHold: 4 }); await close();
}

async function liftedHisHead() {
  // 三十七年以後，牢房的門開了。巴比倫的新王說：約雅斤，抬起頭來。他換掉囚犯的衣服，坐在王的桌子旁邊吃飯，每一天，都有他的一份。眼淚很多的這卷書，最後停在一張有餅的桌子
  prisonCell(CENTRE, { mood: 'grief', light: 0.7 }); const captive = role('約雅斤', [1, 1.2], { pose: 'glum', garb: 'sack' }), lord = role('以未米羅達', [-6, -12], { pose: 'side' }); await arrive(CENTRE, '走進巴比倫的牢房');
  await tell(31, 31, { '後三十七年': () => { bg(tally('被擄後', 0, 37, '年', 3)); play('flute'); }, '元年十二月': () => { lord.sp = 2.4; bg(walkTo(lord, at(-0.4, -1.2), lord.p.z)); play('creak'); play('step'); }, '抬頭': () => { captive.face('up'); captive.named(2.6); heaven(captive.p.x, { rest: 0.6 }).pulse(9); setMood('light'); play('light'); }, '提他出監': () => { captive.face('side'); captive.sp = 1.2; later(1, () => bg(walkTo(captive, at(9, 16), captive.p.z))); play('chime'); } }, { endHold: 1.6 });
  const feast = await changeScene(() => { cedarHall({ mood: 'rest', throne: 60 }); lampOn([4.4, 8.4], -1.8, { lit: true, main: true }); const table = thing('longtable', [1.5, 2.2], 0.1, { scale: fit(0.34, 0.4) }), king = role('以未米羅達', [2.4, 3.8], { pose: 'side', left: true, z: -0.8 }), guest = role('約雅斤', [0.6, 0.6], { pose: 'glum', z: -0.8, garb: 'sack' }); standBy(CENTRE); return { table, king, guest }; });
  await tell(32, 33, { '說恩言': () => { feast.king.named(2.4); heart(feast.king, { power: 1.1 }).beat(); play('harp'); }, '脫了囚服': () => { feast.guest.wear('azure'); glint(feast.guest.p.x, 1.6, 0, '#ffe8b0', 50); feast.guest.face('up'); play('chime'); }, '面前吃飯': () => { feast.guest.face('side'); play('pop'); } });
  await tell(34, 34, { '賜他一分': () => { [['bread', 0.9, 1.2], ['cup', 1.5, 2.2], ['bread', 2, 3]].forEach(([art, phone, wide], index) => later(index * 0.5, () => thing(art, [phone, wide], 0.2, { scale: 0.34, y: fit(1.26, 1.36), hidden: true }).show(0.5, 'pop'))); heart(feast.guest, { power: 1.3 }).beat(); }, '終身是這樣': () => { heaven(feast.guest.p.x, { rest: 0.5 }).pulse(8); play('light'); scrollLine(52); later(3.4, () => { petals(60, CENTRE, 20, ['#ffe2a0', '#fff4d0', '#ffd070']); lightsRise([-2.6, -7], { count: 60, wide: 4 }); play('harp'); }); } }, { endHold: 9 }); await close(2);
}

export const SCENES = [theCityFell, theHouseThatWasBurned, theBronzeWasBroken, fourThousandSixHundred, liftedHisHead];
