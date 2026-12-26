// 耶利米書第十三章：買一根腰帶；變壞的腰帶；盛滿的酒罈；昏暗的山上；脫落的華冠；豹的斑點
import { G, bg, glint, later, onUpdate, petals, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, land, market, pay, role, thing } from './proverbstage.js';
import { chaffWind, stirDust } from './psalmland.js';
import { nightRoom, skyTo, tears } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { cheer } from './kingdom.js';
import { cedarHall, lampFor, riverside } from './citadel.js';
import { grazing } from './ashheap.js';
import { quake } from './battle.js';

async function buyALinenBelt() {
  // 上帝叫耶利米去買一條新的麻布腰帶，白白的、乾乾淨淨的。他繫在腰上，走了好遠好遠的路，把它藏在大河邊的石頭縫裡
  market('morning', 'salem', 'city', { stalls: [1, 0, 3, 2] }); const prophet = role('耶利米', [0, -0.6], { pose: 'side' }), seller = folk(['merchant', [1.8, 2.8], -0.9, 'plum'])[0], belt = thing('linenbelt:0', [1.4, 2.1], -0.5, { scale: 0.62, y: 1.5 }); seller.face('side', true); await arrive(CENTRE, '走到賣布的攤子');
  await tell(1, 2, { '麻布帶子': () => { prophet.named(2.2); glint(belt.p.x, 2, -0.2, '#ffffff', 26); play('chime'); }, '不可放在水中': 'breath', '買了一根': () => { pay(prophet, seller, 3); later(0.8, () => { belt.to(prophet.p.x, 1.3, 1); }); }, '束腰': () => { heart(prophet, { power: 0.8 }).beat(); play('pop'); } });
  const bank = await changeScene(() => { riverside({ ...SKY.gold }, { mood: 'still', wide: 12, near: 1.8, place: 'zagros', reeds: 10, grass: 360 }); const cleft = thing('cleftrock', [2, 3.2], -1.2, { scale: fit(0.7, 0.86) }), walker = role('耶利米', [0.2, -0.4], { pose: 'side' }), ribbon = thing('linenbelt:0', [0.9, 0.7], -0.3, { scale: 0.56, y: 1.4 }); standBy(CENTRE); return { cleft, walker, ribbon }; });
  await tell(3, 5, { '往幼發拉底河去': 'splash', '磐石穴中': () => { glint(bank.cleft.p.x, 1.8, -0.8, '#ffe2a0', 24); play('low'); }, '將腰帶藏在': () => { bank.ribbon.to(bank.cleft.p.x, 1.5, 1.4); bank.walker.face('dig'); later(1.4, () => bank.ribbon.hide(0.6)); play('dig'); } }, { endHold: 2.8 }); await close();
}

async function theRuinedBelt() {
  // 過了很多天，他又走回去，把腰帶挖出來。啊，都爛掉了，一點用也沒有了。上帝說：腰帶本來是緊緊貼著人的；我也想讓我的百姓，這樣緊緊貼著我
  riverside({ ...SKY.dusk }, { mood: 'grief', wide: 12, near: 1.8, place: 'zagros', reeds: 10, grass: 300 }); const cleft = thing('cleftrock', [2, 3.2], -1.2, { scale: fit(0.7, 0.86) }), prophet = role('耶利米', [0.6, 0.6], { pose: 'side' }), belt = thing('linenbelt:1', [2, 3], -0.4, { scale: 0.62, y: 1.4, hidden: true }); void cleft; await arrive(CENTRE, '回到大河邊');
  await tell(6, 7, { '取出來': () => { prophet.sp = 1.2; bg(walkTo(prophet, at(1.2, 1.8), -0.5)); play('step'); }, '刨出來': () => { prophet.face('dig'); play('dig'); stirDust(at(1.8, 2.8), 20, 2); }, '已經變壞': () => { belt.show(0.8, 'crack'); belt.to(at(1.6, 2.4), 1.9, 1.2); }, '毫無用了': () => { prophet.face('glum'); play('low'); } });
  await tell(8, 11, { '敗壞猶大的驕傲': 'thunder', '變為無用': () => { petals(24, belt.p.x, 2, ['#4c4030', '#6c5c40', '#8c7c54']); play('breath'); }, '緊貼人腰': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); play('light'); }, '緊貼我': () => { heart(prophet, { power: 1.3 }).beat(); play('harp'); }, '卻不肯聽': 'flute' }, { endHold: 3 }); await close();
}

async function jarsFullOfWine() {
  // 罈子都要裝滿酒！大家笑：這誰不知道？耶利米搖搖頭。王、祭司、先知，都像喝醉了一樣，東倒西歪，你撞我，我撞你
  nightRoom(CENTRE, { mood: 'pipe', bed: 40, lamp: at(-3, -6.4) - CENTRE, dim: 1, extras: false }); const jars = [[0.8, 0.9], [3.6, 6]].map(([phone, wide]) => thing('jarrow', [phone, wide], -1.8, { scale: fit(0.6, 0.76) })), drinkers = folk(['prince', [1.4, 1.8], -0.8, 'purple'], ['priest', [2.3, 3.4], -0.9, 'linen'], ['prophetb', [3.2, 5], -0.8, 'saffron']), prophet = role('耶利米', [-0.8, -2.2], { pose: 'side' }); drinkers.forEach((person, index) => { person.face('side', index === 1); inHands(person, 'handbowl', { scale: 0.32 }); }); await arrive(CENTRE, '走進放滿酒罈的屋子');
  await tell(12, 13, { '盛滿了酒': () => { jars.forEach(jar => glint(jar.p.x, 1.6, -1.4, '#c04868', 16)); play('splash'); }, '豈不確知': () => { cheer(drinkers, at(2.3, 3.4), { flowers: 0 }); play('flute'); }, '大衛寶座的君王': 'horn', '酩酊大醉': () => { drinkers.forEach((person, index) => { const own = index * 1.4; onUpdate(() => { person.a.mesh.rotation.z = Math.sin(G.time * 2 + own) * 0.16; }); }); play('low'); } });
  await tell(14, 14, { '彼此相碰': () => { drinkers[0].sp = 1.4; drinkers[1].sp = 1.4; bg(walkTo(drinkers[0], at(1.9, 2.7), -0.8)); bg(walkTo(drinkers[1], at(2.1, 2.9), -0.9, true)); play('thud'); quake(0.12); jars[1].tip(0.3, 0.6); }, '必不可憐': () => { skyTo('deepnight', 2); setMood('silent'); play('thunder'); } }, { endHold: 2.8 }); await close();
}

async function onTheDarkMountains() {
  // 天快要黑了，山路很暗。耶利米說：趁現在還看得見，趕快把榮耀歸給上帝吧。你們不聽，我就一個人，躲在沒有人的地方哭
  land('dusk', 'ridge', 'still', { hill: 2.2, grass: 260, flowers: 0, trees: ['pine', 'stump'] }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'side' }), flock = grazing(['sheep', 'sheepb', 'sheep'], [[at(2.4, 4), -1.6], [at(3.3, 5.6), -1.2], [at(4.2, 7.2), -1.8]]); lampFor(prophet, { strength: 1.2 }); await arrive(CENTRE, '走上快要天黑的山');
  await tell(15, 16, { '不要驕傲': 'horn', '未使黑暗來到': () => { skyTo('night', 5, { stars: 0.6 }); play('wind'); }, '絆跌': 'thud', '榮耀歸給他': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); prophet.face('pray'); play('light'); }, '盼望光明': 'breath', '成為幽暗': () => { skyTo('deepnight', 3, { stars: 0.2 }); play('low'); } });
  await tell(17, 17, { '在暗地哭泣': () => { prophet.face('sit'); setMood('grief'); weep(prophet, 10); tears(prophet, 9, 12); play('flute'); }, '被擄去了': () => { flock.forEach?.((beast, index) => { if (beast.go) { beast.sp = 1.2; later(index * 0.4, () => bg(beast.go(at(10, 17), beast.p.z - 0.6))); } }); play('sheep'); } }, { endHold: 3.6 }); await close();
}

async function theCrownHasFallen() {
  // 告訴王和王的媽媽：請走下寶座，坐低一點吧。漂亮的王冠，已經從頭上掉下來了。南邊的城門都關了，沒有人來開
  cedarHall({ dim: true, mood: 'grief', throne: at(4.4, 8) }); const king = role('約雅斤', [2.8, 4.6], { pose: 'sit', z: -0.9 }), mother = role('太后', [1.8, 2.8], { pose: 'sit', z: -1 }), prophet = role('耶利米', [-0.4, -1.2], { pose: 'side' }), crowns = [thing('goldcrown', [2.8, 4.6], -0.3, { scale: 0.56, y: 2.7 }), thing('goldcrown', [1.8, 2.8], -0.4, { scale: 0.5, y: 2.6 })]; await arrive(CENTRE, '走進暗暗的王宮');
  await tell(18, 19, { '君王和太后': () => { king.named(2.4); mother.named(2.4); play('horn'); }, '你們當自卑': () => { prophet.face('down'); play('breath'); }, '已經脫落了': () => { crowns.forEach((crown, index) => later(index * 0.4, () => { bg(crown.to(crown.p.x - 0.4, 0.8, 0.6).then(() => { crown.tip(0.5, 0.2); play('clang'); })); })); king.face('glum'); mother.face('glum'); }, '盡都關閉': 'thud' });
  await tell(20, 22, { '從北方來的人': () => { play('drum'); quake(0.14, 2); }, '佳美的群眾': () => { play('sheep'); }, '在哪裡呢': () => { setMood('silent'); play('breath'); }, '產難的婦人': () => { mother.face('bow'); weep(mother, 6); play('flute'); }, '罪孽甚多': 'low' }, { endHold: 2.8 }); await close();
}

async function canTheLeopardChangeItsSpots() {
  // 豹子能把身上的斑點擦掉嗎？不能呀。習慣做壞事的人，自己也改不過來。風把碎稻草吹走了。上帝問：耶路撒冷啊，你什麼時候才肯洗乾淨呢
  land('dust', 'negev', 'hold', { hill: 1.2, grass: 140, flowers: 0, trees: ['acacia', 'stump'] }); const leopard = thing('leopard', [2.4, 3.8], -1.2, { scale: fit(0.76, 0.9) }), traveller = folk(['cushite', [0.8, 0.8], -0.7, 'sun'])[0], prophet = role('耶利米', [-0.8, -2.2], { pose: 'side' }); traveller.face('side'); await arrive(CENTRE, '走進南邊的曠野');
  await tell(23, 25, { '古實人': () => { traveller.face('down'); play('chime'); }, '豹豈能改變': () => { glint(leopard.p.x, 1.6, -0.8, '#ffd890', 24); play('low'); }, '習慣行惡': 'breath', '吹過的碎秸': () => { chaffWind(CENTRE, { seconds: 5 }); wind(80, 20); play('wind'); }, '倚靠虛假': 'thud' });
  await tell(26, 27, { '顯出你的醜陋': () => { skyTo('ash', 3); play('low'); }, '我都看見了': () => { heaven(CENTRE, { rest: 0.4 }).pulse(6); play('thunder'); }, '你有禍了': () => { prophet.face('glum'); weep(prophet, 5); play('flute'); }, '還要到幾時呢': () => { setMood('silent'); prophet.face('up'); play('breath'); scrollLine(13); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [buyALinenBelt, theRuinedBelt, jarsFullOfWine, onTheDarkMountains, theCrownHasFallen, canTheLeopardChangeItsSpots];
