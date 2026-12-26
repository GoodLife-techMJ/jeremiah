// 耶利米書第二十三章：趕散羊的牧人；公義的苗裔；黑暗中的滑地；站在我的會中；充滿天地；像火像大錘；不可再提
import { Beast, G, bg, fire, glint, later, onUpdate, petals, play, setMood, vanish, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, role, thing, words } from './proverbstage.js';
import { breathe, chaffWind, stirDust, toss } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { shoulder } from './handy.js';
import { insideTheCave } from './wild.js';
import { whirlwind } from './prophets.js';
import { blaze, quake } from './battle.js';

async function theScatteredFlock() {
  // 壞牧人把羊趕散了，沒有去找牠們。上帝說：我自己來。祂到每一個國家，把剩下的羊一隻一隻找回來，一隻也沒有少
  land('dusk', 'pasture', 'grief', { hill: 1.4, grass: 480, flowers: 0.2, trees: ['acacia', 'olive'] }); const bad = folk(['raider', [1.6, 2.4], -0.8, 'dim'])[0], flock = [0, 1, 2, 3, 4, 5].map(index => new Beast(['sheep', 'sheepb', 'sheep'][index % 3], at(-0.8 + index * 0.8, -2 + index * 1.6), -0.9 - index % 3 * 0.5, { s: 0.74 })); bad.face('side'); await arrive(CENTRE, '走到羊群旁邊');
  await tell(1, 2, { '趕散我草場之羊': () => { flock.forEach((sheep, index) => { sheep.sp = 2.6; bg(sheep.go(at(index % 2 ? 9 : -9, index % 2 ? 16 : -16), sheep.p.z - 1)); }); play('sheep'); play('step'); }, '沒有看顧他們': () => { bad.face('sit'); play('low'); }, '討你們這行惡': 'thunder' });
  await tell(3, 4, { '招聚出來': () => { skyTo('dawn', 4); heaven(CENTRE, { rest: 0.6 }).pulse(8); bg(vanish(bad, 1)); play('light'); setMood('psalm'); }, '領他們歸回本圈': () => { flock.forEach((sheep, index) => { sheep.sp = 3; later(index * 0.4, () => bg(sheep.go(at(-0.6 + index * 0.8, -1.4 + index * 1.4), -0.9 - index % 3 * 0.5))); }); play('sheep'); }, '照管他們的牧人': () => { const good = folk(['davidboy', [-7, -13], -0.5, 'moss'])[0]; good.sp = 2.8; bg(walkTo(good, at(-1.2, -3), -0.5)); play('flute'); }, '不缺少一個': () => { flock.forEach((sheep, index) => later(index * 0.3, () => { glint(sheep.p.x, 1.6, sheep.p.z + 0.2, '#ffe2a0', 10); play('chime'); })); } }, { endHold: 3.4 }); await close();
}

async function aRighteousBranch() {
  // 大衛的家，好像一個被砍掉的樹墩。可是有一天，會長出一根新的枝子，一位真正公平、真正善良的王。祂的名字叫「耶和華我們的義」
  land('dawn', 'bethlehem', 'strings', { hill: 1.4, grass: 520, flowers: 0.6, trees: ['olive', 'fig'] }); const sprout = thing('rootsprout:0', [1.6, 2.4], -1, { scale: fit(0.9, 1.1) }), light = heaven(at(1.6, 2.4), { rest: 0.4 }), watchers = folk(['elder', [-0.2, -0.8], -0.6, 'wool'], ['girl', [0.5, 0.4], -0.5, 'sun', 0.72], ['mother', [3, 5], -0.8, 'teal']); watchers[2].face('side', true); watchers.slice(0, 2).forEach(person => person.face('side')); await arrive(CENTRE, '走到一個樹墩子旁');
  await tell(5, 6, { '日子將到': () => { play('horn'); skyTo('morning', 4); }, '公義的苗裔': () => { sprout.setArt('rootsprout:1'); light.pulse(7); play('rise'); later(1.6, () => { sprout.setArt('rootsprout:2'); play('chime'); }); }, '施行公平和公義': () => { watchers.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('harp'); }, '我們的義': () => { light.pulse(9); lightsRise([1.6, 2.4], { count: 60, wide: 2 }); tune([0, 4, 7, 12], 0.3); } });
  await tell(7, 8, { '從埃及地上來': 'step', '從北方和': () => { passAcross([['father', 'clay'], ['mother', 'teal'], ['boy', 'sky'], ['elder', 'wool'], ['maid', 'rose']], { speed: 2, gap: 0.9, z: -3 }); play('step'); }, '住在本地': () => { petals(60, CENTRE, 18); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function slipperyPathsInTheDark() {
  // 耶利米看見那些假的先知，心都碎了，走路搖搖晃晃，像喝醉的人。那些人走的路，像黑暗裡滑溜溜的泥地，一腳踩下去，就跌倒了
  land('night', 'ridge', 'grief', { hill: 1.6, grass: 140, flowers: 0, trees: ['stump', 'stump'], stars: 0.6 }); const prophet = role('耶利米', [0, -0.8], { pose: 'glum' }), liars = folk(['prophetb', [2.2, 3.4], -0.7, 'saffron'], ['prophetc', [3, 4.8], -0.9, 'plum'], ['priest', [3.8, 6.2], -0.7, 'linen']); thing('mire', [3, 5], -0.6, { scale: fit(0.4, 0.5) }); liars.forEach(person => person.face('side')); const sway2 = { k: 0 }; onUpdate(() => { prophet.a.mesh.rotation.z = Math.sin(G.time * 1.6) * 0.14 * sway2.k; }); await arrive(CENTRE, '走上很暗的山路');
  await tell(9, 10, { '骨頭都發顫': () => { prophet.named(2.2); weep(prophet, 6); play('flute'); }, '像醉酒的人': () => { sway2.k = 1; play('low'); }, '草場都枯乾了': 'wind' });
  await tell(11, 13, { '黑暗中的滑地': () => { sway2.k = 0; skyTo('deepnight', 2, { stars: 0.2 }); liars.forEach((person, index) => later(index * 0.4, () => { person.face('bow'); play('thud'); play('splash'); })); }, '藉巴力說預言': 'low' });
  await tell(14, 15, { '堅固惡人的手': 'drum', '所多瑪': () => { bg(blaze([[at(-4, -9), -9, 1.4, 0.8]]).to(0.8, 2)); play('fire'); }, '將茵蔯': () => { thing('greens', [1.4, 2], -0.4, { scale: 0.5, hidden: true }).show(0.6, 'pop'); }, '流行遍地': 'wind' }, { endHold: 2.8 }); await close();
}

async function whoHasStoodInMyCouncil() {
  // 沒有人叫他們去，他們自己跑得好快；沒有人對他們說話，他們自己說個不停。誰真的安靜下來，站在上帝面前，聽過祂的話呢
  land('dust', 'steppe', 'hold', { hill: 1, grass: 220, flowers: 0, trees: ['acacia', 'stump'] }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'sit' }), runners = folk(['prophetb', [-7, -13], -1.6, 'saffron'], ['prophetc', [-8, -15], -1.9, 'plum'], ['prophetb', [-9, -17], -1.6, 'ochre']), light = heaven(at(0.4, 0.2), { rest: 0.4 }); await arrive(CENTRE, '走到安靜坐著的人旁邊');
  await tell(16, 18, { '不要聽他們的話': 'horn', '必享平安': () => { runners.forEach((person, index) => { person.sp = 2; later(index * 0.2, () => bg(walkTo(person, at(2 + index * 0.9, 3 + index * 1.6), person.p.z))); }); play('flute'); }, '站在耶和華的會中': () => { setMood('silent'); light.pulse(7); prophet.face('up'); play('light'); }, '留心聽他的話': () => { heart(prophet, { power: 1.2 }).beat(); play('heart'); } });
  await tell(19, 20, { '好像暴風': () => { skyTo('storm', 2); setMood('war'); play('thunder'); }, '暴烈的旋風': () => { const twist = whirlwind(at(3, 5), { z: -2.6 }); twist.to(1, 1.4); wind(140, 24); play('wind'); quake(0.2, 3); }, '全然明白': 'chime' });
  await tell(21, 22, { '竟自奔跑': () => { runners.forEach((person, index) => { person.sp = 5; later(index * 0.15, () => bg(walkTo(person, at(11, 19), person.p.z))); }); play('step'); }, '站在我的會中': () => { light.pulse(6); play('light'); }, '回頭離開惡道': 'harp' }, { endHold: 3 }); await close();
}

async function iFillHeavenAndEarth() {
  // 躲進最深最暗的山洞裡，上帝就看不見了嗎？天上有祂，地上也有祂。那些人說：我做了一個夢！我做了一個夢！說得好大聲
  insideTheCave({ mouth: at(-3, -7), mood: 'still' }); const hider = folk(['prophetb', [2, 3], -0.8, 'saffron'])[0]; hider.face('sit'); await arrive(CENTRE, '走進最深的山洞');
  await tell(23, 24, { '近處的': 'breath', '在隱密處藏身': () => { hider.face('glum'); play('low'); }, '充滿天地嗎': () => { heaven(at(2, 3), { rest: 0.8 }).pulse(10); hider.face('up'); play('light'); quake(0.1); } }, { endHold: 1 });
  const field = await changeScene(() => { land('night', 'fields', 'still', { hill: 1.2, grass: 460, flowers: 0.2, trees: ['olive', 'fig'], stars: 2 }); const dreamer = folk(['prophetb', [1.4, 2.2], -0.7, 'saffron'])[0], neighbours = folk(['man', [2.6, 4.2], -0.7, 'ochre'], ['woman', [3.4, 5.6], -0.9, 'plum']); dreamer.face('up'); neighbours.forEach(person => person.face('side', true)); standBy(CENTRE); return { dreamer, neighbours }; });
  await tell(25, 27, { '我做了夢': () => { const cloud = thing('thoughtcloud', [1.4, 2.2], -0.6, { scale: 0.8, y: 3, hidden: true }); cloud.show(0.8, 'pop'); breathe(cloud, 0.1); field.dreamer.face('pray'); play('star'); }, '本心詭詐': 'low', '對鄰舍述說': () => { words(field.dreamer, field.neighbours[0], 'false', { count: 26 }); play('flute'); }, '忘記我的名': () => { field.neighbours.forEach(person => person.face('down')); play('breath'); } }, { endHold: 2.8 }); await close();
}

async function likeFireLikeAHammer() {
  // 上帝說：我的話不是像火嗎？不是像一把大鐵鎚，連大石頭都能打碎嗎？空的麥殼，怎麼能跟真的麥子比呢
  land('ember', 'moriah', 'hold', { hill: 1.8, grass: 160, flowers: 0, trees: ['stump', 'pine'] }); const rock = thing('hammeredrock:0', [2.2, 3.4], -1.4, { scale: fit(0.8, 1) }), hammer = thing('mallet', [1.4, 2.2], -0.8, { scale: 1.1, y: 3.4 }), prophet = role('耶利米', [-0.4, -1.4], { pose: 'side' }), wheat = thing('wheatgrain', [0.6, 0.6], -0.4, { scale: 0.7 }); void wheat; await arrive(CENTRE, '走到一塊大磐石前面');
  await tell(28, 28, { '述說那夢': 'breath', '誠實講說': () => { prophet.named(2); heart(prophet, { power: 1.2 }).beat(); play('heart'); }, '糠秕': () => { toss(at(0.8, 1), 1.6, -0.3); chaffWind(CENTRE, { seconds: 3 }); play('wind'); } });
  await tell(29, 29, { '像火': () => { const flame = fire(at(2.2, 3.4), -1, 1.4, 1.4, 1); void flame; play('fire'); skyTo('ember', 1); }, '打碎磐石': () => { bg((async () => { await hammer.tip(-0.9, 0.5); await hammer.tip(0.9, 0.14); rock.setArt('hammeredrock:1'); play('crash'); quake(0.36, 1.4); stirDust(rock.p.x, 60, 5); glint(rock.p.x, 2, -1, '#ffd890', 60); })()); } }, { endHold: 2.4 });
  await tell(30, 32, { '偷竊我的言語': () => { shades([['prophetb', at(7, 12), -1.6], ['prophetb', at(8, 13.6), -1.8]]).forEach(person => { person.sp = 3; bg(walkTo(person, at(-9, -16), person.p.z, true)); }); play('step'); }, '用舌頭': 'low', '以幻夢為預言': 'star', '毫無益處': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.5 }).pulse(5); play('light'); } }, { endHold: 3 }); await close();
}

async function sayNoMoreTheBurden() {
  // 大家把「耶和華的默示」這句話掛在嘴邊，當成開玩笑。上帝說：不要再這樣說了。真的想知道，就去問：上帝回答了什麼？上帝說了什麼
  market('dusk', 'salem', 'hold', { stalls: [2, 1, 0] }); const jokers = folk(['scoffer', [1.6, 2.4], -0.6, 'plum'], ['priest', [2.5, 4], -0.8, 'linen'], ['man', [3.4, 5.6], -0.6, 'ochre']), prophet = role('耶利米', [-0.2, -1], { pose: 'side' }), load = shoulder(jokers[0], 'sack:1', { scale: 0.6 }); load.mesh.visible = false; jokers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到街上說笑的人旁邊');
  await tell(33, 34, { '有甚麼默示': () => { words(jokers[0], prophet, 'false', { count: 18 }); play('flute'); }, '我要撇棄你們': () => { play('thunder'); jokers.forEach(person => person.face('glum')); }, '刑罰那人': 'low' });
  await tell(35, 37, { '耶和華回答甚麼': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '自己的重擔': () => { load.mesh.visible = true; jokers[0].face('bow'); play('thud'); }, '永生　神': 'chime' });
  await tell(38, 40, { '不可說': 'horn', '全然忘記你們': () => { skyTo('night', 4, { stars: 0.8 }); setMood('silent'); play('breath'); }, '永遠的凌辱': 'low', '不能忘記的': () => { prophet.face('glum'); play('flute'); scrollLine(23); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theScatteredFlock, aRighteousBranch, slipperyPathsInTheDark, whoHasStoodInMyCouncil, iFillHeavenAndEarth, likeFireLikeAHammer, sayNoMoreTheBurden];
