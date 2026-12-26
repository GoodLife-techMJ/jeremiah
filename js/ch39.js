// 耶利米書第三十九章：城被攻破；在夜間逃跑；留下來的窮人；好好看待他；我定要搭救你
import { Actor, bg, fade, fire, later, petals, play, setMood, vanish } from './kit.js';
import { guardCourt, scrollLine } from './jeremiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { daysGoBy, stirDust } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { growingVine } from './psalmstories.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { farTown } from './town.js';
import { ruinedCourt } from './prophets.js';
import { advance, army, quake, smokeColumn } from './battle.js';

async function theCityIsBreached() {
  // 圍了一年半，城牆破了一個大洞。巴比倫的大官走進來，坐在中門那裡。四十年來耶利米一直說的那一天，真的來了
  land('storm', 'salem', 'war', { hill: 1, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); farTown(at(2.6, 4.6), -7.6, { scale: fit(0.66, 0.9), wings: 2, seed: 39 }); const ramp = new Actor('siegeramp', at(4.4, 9), -4.6, { scale: fit(0.6, 0.84), shadow: false }), host = army('babylon', fit(3, 6), at(2.6, 4), { spacing: fit(0.9, 1.1), z: -1.2 }); void ramp; await arrive(CENTRE, '走到被圍困的城外');
  await tell(1, 2, { '第九年十月': 'horn', '圍困耶路撒冷': () => { bg(daysGoBy([SKY.dusk, SKY.night, SKY.ash, SKY.dusk], 0.8)); play('drum'); }, '城被攻破': () => { setMood('silent'); quake(0.4, 2.4); play('crash'); smokeColumn(at(3, 5.6), -7, { strength: 1.4 }); stirDust(at(3, 5.6), 50, 4); } });
  await tell(3, 3, { '首領尼甲': () => { advance(host, fit(3, 6)); play('step'); }, '坐在中門': () => { play('low'); skyTo('ember', 4); } }, { endHold: 3.4 }); await close();
}

async function theyFledByNight() {
  // 夜裡，王從花園旁邊的小門逃出去，一直跑到耶利哥的平原，還是被追上了。他失去了兒子，也失去了眼睛，帶著鎖鍊，走向巴比倫。耶利米說過的話，王那時候要是聽了……
  land('deepnight', 'jordan', 'war', { hill: 0.8, grass: 120, flowers: 0, trees: ['palm', 'stump'], stars: 1.4 }); const king = role('西底家王', [-3, -7], { pose: 'side' }), men = folk(['soldier', [-3.8, -8.4], -1, 'dim'], ['soldier', [-4.6, -9.8], -0.7, 'dim']), chase = shades([['soldier', at(-9, -17), -0.9], ['soldier', at(-10, -18.4), -1.1], ['soldier', at(-11, -20), -0.8]]); await arrive(CENTRE, '走到夜裡的平原');
  await tell(4, 5, { '就在夜間': () => { king.named(2.4); [king, ...men].forEach((person, index) => { person.sp = 2.8; bg(walkTo(person, at(2.2 - index * 0.9, 3.6 - index * 1.5), person.p.z)); }); play('step'); }, '往亞拉巴逃去': 'wind', '追趕他們': () => { chase.forEach((person, index) => { person.sp = 3.4; bg(walkTo(person, at(-0.8 - index * 0.8, -1.8 - index * 1.4), person.p.z)); }); play('drum'); }, '將他拿住': () => { king.face('glum'); men.forEach(person => bg(vanish(person, 1))); play('clang'); } });
  await tell(6, 7, { '殺了他的眾子': () => { setMood('silent'); skyTo('deepnight', 2, { stars: 0 }); king.face('bow'); play('breath'); }, '剜西底家的眼睛': () => { bg(fade(0.9, 1.2)); play('low'); }, '用銅鍊鎖著': () => { bg(fade(0, 1.6)); chase.forEach(person => person.leave(0.5)); king.wear?.('sack'); king.sp = 0.5; bg(walkTo(king, at(3.4, 6.4), king.p.z)); play('clang'); }, '帶到巴比倫去': 'flute' }, { endHold: 3.4 }); await close();
}

async function thePoorWhoWereLeft() {
  // 房子燒了，城牆倒了，大家排成一排，被帶走。最窮最窮的人留了下來。他們從來沒有自己的地，現在手裡，有了一塊葡萄園
  ruinedCourt({ ...SKY.ember }, { centre: at(3, 5) }); setMood('grief'); [[-2.4, -6], [3.8, 8.4]].forEach(([phone, wide]) => { smokeColumn(at(phone, wide), -6, { strength: 1 }); fire(at(phone, wide), -5, 1.2, 0.7, 1); }); await arrive(CENTRE, '走到燒過的城裡');
  await tell(8, 9, { '用火焚燒王宮': () => { play('fire'); quake(0.16, 2); }, '城牆': 'crash', '擄到巴比倫去': () => { passAcross([['father', 'dim'], ['mother', 'sack'], ['boy', 'ash'], ['elder', 'dim'], ['priest', 'ash'], ['widow', 'sack'], ['youth', 'dim'], ['woman', 'sack']], { speed: 1, gap: fit(1, 1.4), z: -0.9 }); play('flute'); } }, { endHold: 2.4 });
  const poor = await changeScene(() => { land('dawn', 'vineland', 'still', { hill: 1.2, grass: 300, flowers: 0, trees: ['fig', 'stump'] }); const vine = growingVine(at(3.4, 6), -2.4, { stage: 1 }), family = folk(['widow', [0.6, 0.6], -0.6, 'sack'], ['girl', [1.4, 1.8], -0.4, 'dim', 0.64], ['father', [2.2, 3.4], -0.8, 'sack']); family.forEach(person => person.face('glum')); standBy(CENTRE); return { vine, family }; });
  await tell(10, 10, { '毫無所有的窮人': () => { play('breath'); }, '葡萄園和田地': () => { poor.family.forEach(person => person.face('down')); heaven(at(1.4, 1.8), { rest: 0.4 }).pulse(6); poor.vine.grow(3, 1.4); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function lookAfterHimWell() {
  // 巴比倫王說：找到耶利米，好好照顧他，他要什麼就給他什麼。奇怪，自己的國家把他關起來，敵人的王卻叫人把門打開。耶利米走出院子，回到大家中間
  guardCourt('dawn', { mood: 'still', guards: false }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'sit' }), captain = role('護衛長', [8, 14], { pose: 'side', left: true, z: -0.9 }), governor = role('基大利', [9.2, 16], { pose: 'side', left: true, z: -0.7 }); await arrive(CENTRE, '走回護衛兵的院子');
  await tell(11, 12, { '提到耶利米': 'horn', '囑咐護衛長': () => { captain.sp = 3; bg(walkTo(captain, at(2, 2.8), captain.p.z, true)); play('step'); later(2, () => captain.named(2.4)); }, '好好地看待他': () => { prophet.face('up'); captain.face('down'); play('chime'); }, '切不可害他': 'heart' });
  await tell(13, 14, { '一切官長': 'low', '提出來': () => { play('creak'); prophet.face('side'); heaven(prophet.p.x, { rest: 0.4 }).pulse(6); }, '基大利': () => { governor.sp = 3; bg(walkTo(governor, at(3, 4.6), governor.p.z, true)); later(1.6, () => governor.named(2.4)); play('step'); }, '帶回家去': () => { prophet.sp = 1.4; bg(walkTo(prophet, at(9, 16), prophet.p.z)); later(1, () => { governor.sp = 1.4; bg(walkTo(governor, at(9, 16), governor.p.z)); }); play('harp'); } }, { endHold: 4 }); await close();
}

async function iWillSurelyRescueYou() {
  // 城破以前，上帝就叫耶利米去告訴一個人，那個從古實來、用舊布救他的以伯‧米勒：城會破，可是你不要怕。我會救你，因為你信靠我
  guardCourt('dusk', { mood: 'strings' }); const prophet = role('耶利米', [0.2, -0.2], { pose: 'side' }), friend = role('以伯米勒', [1.6, 2.4], { pose: 'side', left: true }), rags = thing('ragbundle', [2.5, 3.8], -0.5, { scale: 0.44 }); void rags; await arrive(CENTRE, '走到兩個朋友身邊');
  await tell(15, 16, { '臨到他說': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(6); prophet.face('up'); play('light'); }, '去告訴古實人': () => { prophet.face('side'); callOut(friend, '以伯‧米勒', 2.8); play('horn'); }, '降禍不降福': () => { play('thunder'); friend.face('glum'); } });
  await tell(17, 18, { '我必拯救你': () => { heaven(friend.p.x, { rest: 0.6 }).pulse(9); friend.face('up'); play('light'); }, '定要搭救你': () => { heart(friend, { power: 1.5 }).beat(); play('heart'); }, '因你倚靠我': () => { lightsAround(friend, { count: 7 }); petals(30, CENTRE, 16); play('harp'); scrollLine(39); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [theCityIsBreached, theyFledByNight, thePoorWhoWereLeft, lookAfterHimWell, iWillSurelyRescueYou];
