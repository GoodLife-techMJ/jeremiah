// 耶利米書第三十八章：陷在淤泥裡；以伯‧米勒；碎布和繩子；我要問你；我怕；沒有說出去
import { bg, later, lerp, onUpdate, play, setMood, tally, tween, vanish } from './kit.js';
import { guardCourt, muddyPit, scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, role, thing, words } from './proverbstage.js';
import { cord, daysGoBy } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { cedarHall, davidsGate } from './citadel.js';
import { templeCourt } from './temple.js';

async function sunkInTheMire() {
  // 四個大官對王說：這個人該死！王說：我也不能反對你們。他們就用繩子，把耶利米放到很深很深的坑裡。裡面沒有水，只有爛泥，他的腳慢慢陷下去
  cedarHall({ dim: true, mood: 'hold', throne: at(3.4, 6) }); const king = role('西底家王', [3.4, 6], { pose: 'sit', z: -1.4 }), chiefs = folk(['prince', [0, -0.8], -0.7, 'purple'], ['officer', [0.8, 0.6], -0.9, 'azure'], ['judge', [1.6, 2], -0.7, 'plum'], ['scoundrel', [2.3, 3.4], -0.9, 'clay']); chiefs.forEach(person => person.face('side')); await arrive(CENTRE, '走進王宮');
  await tell(1, 3, { '示法提雅': 'step', '必得存活': 'chime', '必攻取這城': 'drum' });
  await tell(4, 5, { '將這人治死': () => { words(chiefs[3], king, 'harsh', { count: 26 }); play('drum'); }, '叫他們受災禍': 'low', '他在你們手中': () => { king.named(2.4); king.face('glum'); setMood('silent'); play('breath'); } }, { endHold: 0.6 });
  const pit = await changeScene(() => { const shaft = muddyPit({ mood: 'grief' }), prophet = role('耶利米', [0.6, 1], { pose: 'glum', z: -0.4 }), rope = cord(() => [at(0.6, 1), 14, -0.7], () => [prophet.p.x, prophet.p.y + 1.5, prophet.p.z], { slack: 0, thick: 0.05 }), state = { y: 6 }; onUpdate(() => { prophet.p.y = state.y; }); standBy(CENTRE); return { shaft, prophet, rope, state }; });
  await tell(6, 6, { '拿住耶利米': 'thud', '繫下去': () => { bg(tween(3, t => { pit.state.y = lerp(6, fit(1.1, 1.3), t); })); play('creak'); }, '只有淤泥': () => { play('splash'); }, '陷在淤泥中': () => { bg(tween(3, t => { pit.state.y = lerp(fit(1.1, 1.3), fit(0.8, 0.98), t); })); pit.shaft.k = 0.5; play('low'); pit.prophet.face('up'); } }, { endHold: 4 }); await close();
}

async function ebedMelechSpeaks() {
  // 王宮裡有一個從古實來的人，叫以伯‧米勒。大家都不敢說話，他跑到城門口，對王說：他們做錯了！耶利米會餓死在那裡！王說：帶三十個人去救他，快！
  davidsGate({ ...SKY.dusk }, { mood: 'hold', centre: at(4, 7) }); const king = role('西底家王', [2.6, 4.2], { pose: 'sit', z: -1.2 }), friend = role('以伯米勒', [-7, -13], { pose: 'side' }), guards = folk(['soldier', [3.6, 6], -1.4, 'iron'], ['soldier', [4.4, 7.6], -1.3, 'iron']); guards.forEach(person => person.face('down')); await arrive(CENTRE, '走到便雅憫門口');
  await tell(7, 8, { '古實人以伯': () => { friend.sp = 3.8; bg(walkTo(friend, at(1, 1.4), friend.p.z)); play('step'); later(2, () => callOut(friend, '以伯‧米勒', 2.8)); }, '坐在便雅憫門口': 'low', '對王說': 'horn' });
  await tell(9, 10, { '一味地行惡': () => { friend.face('pray'); words(friend, king, 'kind', { count: 26 }); }, '因飢餓而死': () => { heart(friend, { power: 1.4 }).beat(); play('heart'); }, '帶領三十人': () => { king.face('down'); bg(tally('帶', 0, 30, '人', 1.8)); play('horn'); }, '從牢獄中提上來': () => { friend.sp = 4; bg(walkTo(friend, at(-8, -14), friend.p.z, true)); play('step'); } }, { endHold: 3.2 }); await close();
}

async function ragsAndRopes() {
  // 他想到，繩子會磨痛耶利米的手臂，就先去倉庫找了一堆軟軟的舊布，放下去：墊在腋下，再綁繩子。然後大家一起拉，嘿喲，嘿喲，把耶利米從黑漆漆的泥裡，拉到光裡面
  const shaft = muddyPit({ mood: 'grief', light: 0.8 }), prophet = role('耶利米', [0.6, 1], { pose: 'glum', z: -0.4 }), state = { y: fit(0.8, 0.98), rope: false }, bundle = thing('ragbundle', [0.6, 1], -0.2, { scale: 0.5, y: 9, hidden: false }), end = { y: 14 }; onUpdate(() => { prophet.p.y = state.y; }); cord(() => [at(0.6, 1), 15, -0.7], () => [at(0.6, 1), state.rope ? prophet.p.y + 1.4 : end.y, -0.2], { slack: 0, thick: 0.05 }); await arrive(CENTRE, '走到泥坑底下');
  await tell(11, 11, { '帶領這些人同去': 'step', '碎布和破爛的衣服': 'chime', '用繩子縋下': () => { bg(tween(2.6, t => { bundle.p.y = lerp(9, 2, t); end.y = lerp(10.4, 3.1, t); })); play('creak'); prophet.face('up'); shaft.k = 1.2; } });
  await tell(12, 13, { '對耶利米說': () => { heart(prophet, { power: 1.2 }).beat(); play('heart'); }, '墊你的胳肢窩': () => { bg(bundle.to(prophet.p.x, 1, 0.8).then(() => { bundle.hide(0.3); state.rope = true; play('pop'); })); }, '拉上來': () => { setMood('light'); shaft.k = 1.8; prophet.face('up'); for (let i = 0; i < 4; i++) later(i * 1, () => { const from = state.y; bg(tween(0.7, t => { state.y = from + t * fit(1.7, 1.4); })); play('creak'); }); later(1, () => heaven(prophet.p.x, { rest: 0.6 }).pulse(8)); play('harp'); }, '仍在護衛兵的院中': () => { play('light'); } }, { endHold: 3.4 }); await close();
}

async function iWillAskYouOneThing() {
  // 王又偷偷找耶利米來：我問你一件事，你不要瞞我。耶利米說：我說了，你會殺我；勸你，你又不聽。王發誓不會殺他。耶利米說：走出去投降，你、你家人、整座城，都能活
  templeCourt(SKY.night, { stage: 4, centre: at(4.4, 8), pillars: true, mood: 'still' }); const king = role('西底家王', [2, 3], { pose: 'side', left: true }), prophet = role('耶利米', [0.4, 0.4], { pose: 'side' }), lamp = lampOn([1.2, 1.7], -1.1, { lit: true, main: true }); void lamp; await arrive(CENTRE, '走到聖殿的第三門');
  await tell(14, 16, { '第三門裡見王': 'step', '問你一件事': () => { king.named(2.2); play('breath'); }, '定要殺我嗎': () => { prophet.face('glum'); play('low'); }, '必不聽從我': 'flute', '永生的耶和華起誓': () => { king.face('up'); play('chime'); } });
  await tell(17, 18, { '出去歸降': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(6); prophet.face('up'); play('light'); }, '全家都必存活': () => { heart(king, { power: 1.1 }).beat(); play('heart'); king.face('side', true); }, '不出去歸降': 'thunder', '用火焚燒': () => { skyTo('ember', 3); play('fire'); king.face('glum'); } }, { endHold: 3.2 }); await close();
}

async function iAmAfraid() {
  // 王終於說出心裡的話：我怕，我怕大家笑我。耶利米說：不會的，求求你聽上帝的話，你就會活。王看著城門，門就在那裡，他走不出去
  davidsGate({ ...SKY.deepnight }, { mood: 'grief', centre: at(4, 7) }); const king = role('西底家王', [1.8, 2.6], { pose: 'glum' }), prophet = role('耶利米', [0.4, 0.2], { pose: 'side' }), mockers = shades([['man', at(3.4, 5.6), -2.2], ['youth', at(4.2, 7), -2.4], ['officer', at(5, 8.4), -2.2]], { hidden: true }); await arrive(CENTRE, '走到關著的城門前');
  await tell(19, 20, { '我怕那些投降': () => { king.named(2.2); heart(king, { colour: 'blue', power: 0.9 }).beat(); play('heart'); }, '戲弄我': () => { mockers.forEach(person => person.appear?.(1)); play('low'); king.face('bow'); }, '必不將你交出': () => { prophet.face('side'); play('chime'); }, '求你聽從': () => { heaven(king.p.x, { rest: 0.4 }).pulse(7); prophet.face('pray'); play('light'); king.face('up'); } });
  await tell(21, 23, { '所剩的婦女': 'flute', '腳陷入淤泥': () => { thing('mire', [1.8, 2.6], 0, { scale: fit(0.26, 0.32), hidden: true }).show(1.4, 'splash'); }, '你的兒女': 'low', '必使這城被火焚燒': () => { king.face('glum'); setMood('silent'); play('breath'); } }, { endHold: 3.4 }); await close();
}

async function notASoulFoundOut() {
  // 王說：不要讓別人知道我們說的話。大官們跑來問，耶利米只說了王叫他說的那一句。他還是住在院子裡，一直住到城被攻破的那一天
  guardCourt('ash', { mood: 'still' }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'sit' }), king = role('西底家王', [1.8, 2.6], { pose: 'side', left: true }), chiefs = folk(['prince', [8, 14], -0.7, 'purple'], ['officer', [9, 15.6], -0.9, 'azure'], ['judge', [10, 17], -0.7, 'plum']); await arrive(CENTRE, '走回護衛兵的院子');
  await tell(24, 26, { '不要使人知道': () => { king.named(2); play('breath'); }, '首領若聽見了': () => { king.sp = 2; bg(walkTo(king, at(9, 16), king.p.z).then(() => bg(vanish(king, 0.4)))); play('step'); }, '懇求不要叫我回到': 'low' });
  await tell(27, 28, { '眾首領來見': () => { chiefs.forEach((person, index) => { person.sp = 3.4; bg(walkTo(person, at(1.9 + index * 0.9, 2.8 + index * 1.4), person.p.z, true)); }); play('step'); }, '回答他們': () => { prophet.face('down'); play('chime'); }, '沒有洩漏': () => { chiefs.forEach((person, index) => later(index * 0.3, () => { person.sp = 2; bg(walkTo(person, at(9, 16), person.p.z)); })); play('step'); }, '直到耶路撒冷': () => { bg(daysGoBy([SKY.dusk, SKY.night, SKY.dawn, SKY.dusk], 0.8)); prophet.face('sit'); play('flute'); scrollLine(38); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [sunkInTheMire, ebedMelechSpeaks, ragsAndRopes, iWillAskYouOneThing, iAmAfraid, notASoulFoundOut];
