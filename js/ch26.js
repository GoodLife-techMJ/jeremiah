// 耶利米書第二十六章：一字不可刪減；你必要死；在你們手中；彌迦的話；亞希甘的保護
import { bg, glint, later, play, setMood, vanish } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, words } from './proverbstage.js';
import { backAway } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { village } from './town.js';
import { cedarHall } from './citadel.js';
import { templeCourt } from './temple.js';
import { quake } from './battle.js';

async function doNotOmitAWord() {
  // 上帝說：站到聖殿的院子裡，把我說的話，一個字也不要漏掉，全部說給他們聽。說不定，有人肯回頭呢
  templeCourt(SKY.morning, { stage: 4, centre: at(4, 7), pillars: true, mood: 'hold' }); const prophet = role('耶利米', [0.4, 0.4], { pose: 'side', z: -0.7 }), comers = folk(['father', [-7, -13], -0.5, 'clay'], ['mother', [-8, -14.6], -0.7, 'teal'], ['elder', [-9, -16.4], -0.5, 'wool'], ['youth', [-10, -18], -0.8, 'moss']); await arrive(CENTRE, '走進聖殿的院子');
  await tell(1, 2, { '約雅敬登基': 'horn', '來禮拜的': () => { comers.forEach((person, index) => { person.sp = 3; later(index * 0.3, () => bg(walkTo(person, at(-0.6 - index * 0.8, -1.4 - index * 1.4), person.p.z))); }); play('step'); }, '一字不可刪減': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); prophet.face('up'); play('light'); glint(prophet.p.x, 2.4, 0, '#ffe2a0', 30); } });
  await tell(3, 6, { '或者他們肯聽從': () => { heart(prophet, { power: 1.2 }).beat(); play('heart'); }, '回頭離開': 'harp', '從早起來差遣': 'step', '使這殿如示羅': () => { comers.forEach(person => person.face('glum')); skyTo('dust', 3); play('thunder'); } }, { endHold: 2.8 }); await close();
}

async function youMustDie() {
  // 他一說完，祭司、先知和大家就衝過來抓住他：你一定要死！王宮裡的大官聽見了，也趕過來，坐在門口
  templeCourt(SKY.dust, { stage: 4, centre: at(4, 7), pillars: true, mood: 'war' }); const prophet = role('耶利米', [1, 1.2], { pose: 'down', z: -0.7 }), crowd = folk(['priest', [-6, -11], -0.8, 'linen'], ['prophetb', [-7, -12.4], -1, 'saffron'], ['man', [8, 14], -0.6, 'ochre'], ['youth', [9, 15.4], -0.8, 'moss'], ['man', [-8, -14], -0.5, 'crimson']), officials = folk(['prince', [9, 15], -1.5, 'purple'], ['judge', [10, 16.6], -1.6, 'azure']); await arrive(CENTRE, '走到吵鬧的院子裡');
  await tell(7, 9, { '都聽見了': () => { crowd.forEach((person, index) => { person.sp = 3.6; const side = person.p.x < prophet.p.x ? -1 : 1; bg(walkTo(person, prophet.p.x + side * (fit(0.9, 1.3) + index * 0.42), person.p.z, side > 0)); }); play('step'); }, '抓住他': () => { play('thud'); quake(0.16); prophet.face('glum'); }, '你必要死': () => { words(crowd[0], prophet, 'harsh', { count: 24 }); play('drum'); }, '無人居住呢': () => { words(crowd[2], prophet, 'harsh', { count: 18 }); } });
  await tell(10, 11, { '猶大的首領': () => { officials.forEach((person, index) => { person.sp = 3; bg(walkTo(person, at(3.4 + index * 0.9, 5.8 + index * 1.6), person.p.z, true).then(() => person.face('sit'))); }); play('horn'); }, '是該死的': () => { crowd[1].face('up'); play('low'); } }, { endHold: 2.8 }); await close();
}

async function iAmInYourHands() {
  // 耶利米沒有逃，也沒有求饒。他說：是上帝叫我來的。我在你們手裡，你們看怎麼做才對，就怎麼做吧。吵鬧的聲音，慢慢地小了
  templeCourt(SKY.gold, { stage: 4, centre: at(4, 7), pillars: true, mood: 'still' }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'side', z: -0.7 }), officials = folk(['prince', [2.6, 4.2], -1.2, 'purple'], ['judge', [3.5, 5.8], -1.4, 'azure']), crowd = folk(['priest', [-0.8, -2], -0.9, 'linen'], ['prophetb', [-1.6, -3.4], -1, 'saffron'], ['man', [-2.4, -4.8], -0.7, 'ochre']); officials.forEach(person => person.face('sit')); crowd.forEach(person => person.face('side')); await arrive(CENTRE, '走到大官們的面前');
  await tell(12, 13, { '耶和華差遣我': () => { prophet.named(2.2); heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '改正你們的行動': 'chime' });
  await tell(14, 16, { '在你們手中': () => { setMood('silent'); prophet.face('down'); play('breath'); }, '無辜人的血': () => { heart(prophet, { power: 1.3 }).beat(); play('heart'); }, '這人是不該死的': () => { setMood('still'); officials.forEach(person => person.face('down')); play('horn'); }, '奉耶和華': () => { crowd.forEach(person => person.face('glum')); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function whatMicahSaid() {
  // 一位老爺爺站起來說：一百年前，彌迦也說過很重的話。希西家王有沒有殺他呢？沒有。王跪下來求上帝，災禍就停住了
  cedarHall({ mood: 'strings', throne: at(4.4, 8) }); const king = role('希西家', [2.4, 3.8], { pose: 'sit', z: -1 }), micah = folk(['elder', [0.4, 0.4], -0.6, 'moss'])[0]; micah.face('side'); await arrive(CENTRE, '走進從前的王宮');
  await tell(17, 18, { '國中的長老': () => { play('chime'); }, '摩利沙人彌迦': () => { callOut(micah, '彌迦', 2.6); play('horn'); }, '像一塊田': () => { micah.face('up'); play('dig'); }, '變為亂堆': () => { quake(0.14); play('low'); } });
  await tell(19, 19, { '把他治死': () => { king.named(2.4); king.face('down'); play('breath'); }, '懇求他的恩': () => { king.sp = 1; bg(walkTo(king, at(1.6, 2.4), -0.7, true).then(() => king.face('bow'))); heaven(at(1.6, 2.4), { rest: 0.5 }).pulse(7); play('light'); }, '降與他們': () => { heart(king, { power: 1.2 }).beat(); play('harp'); }, '自害己命': 'low' }, { endHold: 3.2 }); await close();
}

async function ahikamProtectedHim() {
  // 還有一位先知叫烏利亞，說了一樣的話，害怕得逃到埃及，還是被王抓回來殺了。可是耶利米沒有死。有一個人站在他前面擋著，那個人叫亞希甘
  land('dusk', 'negev', 'grief', { hill: 1, grass: 120, flowers: 0, trees: ['palm', 'stump'] }); const runner = role('先知', [0.8, 1], { pose: 'side', label: '烏利亞' }), chasers = shades([['officer', at(-7, -13), -0.8], ['officer', at(-8, -14.6), -1]]); await arrive(CENTRE, '走到往埃及的路上');
  await tell(20, 23, { '烏利亞': () => { runner.named(2.6); play('horn'); }, '逃往埃及': () => { runner.sp = 1.6; bg(walkTo(runner, at(3.2, 5.6))); play('step'); }, '以利拿單': () => { chasers.forEach((person, index) => { person.sp = 2.6; bg(walkTo(person, at(1.8 - index * 0.8, 3 - index * 1.4), person.p.z)); }); play('drum'); }, '帶出來': () => { runner.face('glum'); play('low'); }, '用刀殺了他': () => { setMood('silent'); bg(vanish(runner, 1.6)); chasers.forEach(person => person.leave(1.6)); skyTo('night', 3, { stars: 1.4 }); play('breath'); } }, { endHold: 1 });
  const court = await changeScene(() => { village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.8 }); const prophet = role('耶利米', [1.4, 2], { pose: 'side', left: true }), guard = role('亞希甘', [0.4, 0.4], { pose: 'side', left: true, z: -0.4 }), angry = shades([['man', at(-1.2, -3), -0.8], ['youth', at(-2, -4.4), -1]]); angry.forEach(person => person.face('side')); standBy(CENTRE); return { prophet, guard, angry }; });
  await tell(24, 24, { '亞希甘': () => { court.guard.named(3); heart(court.guard, { power: 1.3 }).beat(); play('horn'); }, '保護耶利米': () => { backAway(court.angry, court.guard.p.x, 3); play('clang'); }, '治死他': () => { court.prophet.face('pray'); play('harp'); scrollLine(26, { spot: [2.6, 7], z: -2.4 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [doNotOmitAWord, youMustDie, iAmInYourHands, whatMicahSaid, ahikamProtectedHim];
