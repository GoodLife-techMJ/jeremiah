// 耶利米書第四十三章：你說謊言；都帶入埃及；宮門前的石頭；披上外衣
import { Actor, bg, fire, glint, later, play, setMood, tween } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { nileRiver } from './isaiahlands.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { quake } from './battle.js';

async function youAreLying() {
  // 你說謊！是巴錄叫你這樣說的！剛剛還說「一定聽」的人，現在一起指著耶利米。巴錄站在旁邊，手裡還抱著那卷書
  land('dust', 'bethlehem', 'war', { hill: 1.2, grass: 260, flowers: 0, trees: ['olive', 'stump'] }); const prophet = role('耶利米', [0, -0.6], { pose: 'side' }), scribe = role('巴錄', [-0.9, -2.2], { pose: 'side' }), proud = [role('約哈難', [1.6, 2.4], { pose: 'side', left: true }), role('耶撒尼亞', [2.4, 3.8], { pose: 'side', left: true, z: -0.9 })], crowd = folk(['father', [3.2, 5.2], -0.7, 'clay'], ['youth', [4, 6.6], -0.9, 'moss']); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到吵起來的人群中');
  await tell(1, 2, { '差遣他去所說的': 'chime', '一切狂傲的人': () => { proud.forEach((person, index) => later(index * 0.5, () => person.named(2.2))); play('step'); }, '你說謊言': () => { words(proud[0], prophet, 'harsh', { count: 30 }); quake(0.12); play('drum'); } });
  await tell(3, 4, { '巴錄挑唆你': () => { words(proud[1], scribe, 'harsh', { count: 24 }); scribe.named(2.2); scribe.face('glum'); play('low'); }, '不聽從耶和華的話': () => { prophet.face('glum'); setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function takenDownToEgypt() {
  // 他們把每一個人都帶走，連耶利米和巴錄也被帶走了。走過沙漠，走到河邊，看見高高的石頭房子。很久以前，摩西帶著大家從這裡走出來；現在，他們又走回去了
  land('gold', 'negev', 'grief', { hill: 1, grass: 60, flowers: 0, trees: ['palm', 'acacia'] }); await arrive(CENTRE, '走進沙漠的路');
  await tell(5, 5, { '剩下的猶大人': () => { passAcross([['soldier', 'iron'], ['father', 'clay'], ['mother', 'teal'], ['girl', 'sun'], ['princess', 'rose'], ['elder', 'wool'], ['jeremiah', 'teal'], ['scribe', 'ochre'], ['soldier', 'iron']], { speed: 0.9, gap: fit(0.9, 1.3), z: -0.8 }); play('step'); }, '先知耶利米': 'flute' }, { endHold: 1.4 });
  const river = await changeScene(() => { const nile = nileRiver(SKY.gold, { mood: 'still' }), prophet = role('耶利米', [0.6, 0.6], { pose: 'glum' }), scribe = role('巴錄', [1.6, 2.2], { pose: 'glum' }); standBy(CENTRE); return { nile, prophet, scribe }; });
  await tell(7, 7, { '都帶入埃及地': () => { river.prophet.named(2.2); river.scribe.named(2.2); play('low'); }, '答比匿': 'horn', '不聽從耶和華的話': () => { river.prophet.face('up'); play('breath'); } }, { endHold: 3.4 }); await close();
}

async function stonesBeforeThePalace() {
  // 耶利米在法老的王宮門口，搬了幾塊大石頭，藏在砌磚的泥裡，抹平。大家圍過來看。他說：有一天，巴比倫王的椅子，會放在這幾塊石頭上面
  land('noon', 'egyptfarm', 'still', { hill: 0.4, grass: 80, flowers: 0, trees: ['palm', 'palm'] }); [[-3, -7], [3.6, 7.4]].forEach(([phone, wide]) => new Actor('obelisk', at(phone, wide), -5.6, { y: 0.7, scale: fit(0.66, 0.86), sink: 0, shadow: false })); new Actor('greatgate', at(0.4, 0.4), -7, { y: 0.6, scale: fit(0.5, 0.66), sink: 0, shadow: false }); const yard = thing('pavedyard:1', [1.2, 1.6], -0.5, { scale: fit(0.6, 0.76) }), prophet = role('耶利米', [0, -0.8], { pose: 'dig' }), stones = [0, 1, 2].map(index => thing('lidstone', [0.3 + index * 0.5, -0.1 + index * 1], 0, { scale: 0.34, y: 1.5, hidden: true })), watchers = folk(['father', [2.6, 4.2], -0.9, 'clay'], ['woman', [3.4, 5.6], -0.8, 'plum'], ['elder', [4.2, 7], -1, 'wool']); watchers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到法老的宮門前');
  await tell(8, 9, { '臨到耶利米': () => { heaven(prophet.p.x, { rest: 0.3 }).pulse(5); play('light'); }, '幾塊大石頭': () => { stones.forEach((stone, index) => later(index * 0.5, () => stone.show(0.4, 'thud'))); }, '藏在砌磚的灰泥中': () => { stones.forEach((stone, index) => later(index * 0.5, () => bg(stone.to(yard.p.x + (index - 1) * 0.5, 0.9, 0.6).then(() => { stone.hide(0.2); play('dig'); })))); later(2.2, () => { yard.setArt('pavedyard:0'); play('thud'); glint(yard.p.x, 1.2, 0, '#e8d8b0', 20); }); }, '法老的宮門': 'horn' });
  await tell(10, 10, { '我必召我的僕人': () => { prophet.named(2.2); prophet.face('side'); play('drum'); }, '安置他的寶座': () => { const throne = thing('throne', [1.2, 1.6], -0.6, { scale: 0.6, hidden: true, glow: 0.2 }); throne.show(1.2, 'clang'); quake(0.14); }, '光華的寶帳': () => { glint(yard.p.x, 3, -0.4, '#ffd870', 40); play('chime'); } }, { endHold: 3.4 }); await close();
}

async function asAShepherdWrapsHisCloak() {
  // 牧人天冷的時候，把外衣往身上一披，就走了，很容易。巴比倫王拿走埃及，就像這樣容易。太陽廟前面高高的石柱，倒下來了
  land('dusk', 'nile', 'war', { hill: 0.4, grass: 100, flowers: 0, trees: ['palm', 'palm'] }); const pillars = [[1.6, 2.4], [3, 5.2], [4.4, 8]].map(([phone, wide]) => new Actor('obelisk', at(phone, wide), -4.6, { y: 0.7, scale: fit(0.6, 0.8), sink: 0, shadow: false })), herdsman = folk(['neighbour', [-0.4, -1.4], -0.6, 'wool'])[0]; herdsman.face('side'); await arrive(CENTRE, '走到埃及的石柱前');
  await tell(11, 12, { '來攻擊埃及地': () => { play('drum'); northRiders(fit(3, 6), { spot: [4.6, 10], z: -6.4 }).ride?.(fit(4, 8), 5); }, '使火著起': () => { fire(at(2.4, 4), -5, 1.4, 1, 1); fire(at(4, 7), -5, 1.4, 0.8, 1); skyTo('ember', 3); play('fire'); }, '牧人披上外衣': () => { herdsman.wear?.('camelhair'); glint(herdsman.p.x, 1.6, 0, '#e8d0a0', 20); play('pop'); }, '安然而去': () => { herdsman.sp = 1.2; bg(walkTo(herdsman, at(-7, -14), herdsman.p.z, true)); play('step'); } });
  await tell(13, 13, { '必打碎埃及地': () => { pillars.forEach((pillar, index) => later(index * 0.7, () => { bg(tween(0.9, t => { pillar.mesh.rotation.z = t * t * 1.5; })); later(0.8, () => { play('crash'); quake(0.26); stirDust(pillar.p.x + 1, 30, 3); }); })); }, '埃及神的廟宇': () => { setMood('silent'); skyTo('night', 4, { stars: 1.4 }); play('wind'); scrollLine(43); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [youAreLying, takenDownToEgypt, stonesBeforeThePalace, asAShepherdWrapsHisCloak];
