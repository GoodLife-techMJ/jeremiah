// 耶利米書第四十五章：不得安歇；你無論往哪裡去
import { Actor, bg, later, play, setMood, tween } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, heart, land, role, thing } from './proverbstage.js';
import { daysGoBy, way } from './psalmland.js';
import { nightRoom, skyTo } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { quake } from './battle.js';

async function iFindNoRest() {
  // 巴錄一個字一個字地寫，寫了好多眼淚的話，手好痠，心也好累。他趴在桌上說：唉，我好痛苦，都不能休息。上帝聽見了，叫著他的名字
  nightRoom(CENTRE, { mood: 'grief', bed: 40, lamp: at(3, 5.2) - CENTRE, dim: 1, extras: false }); thing('writingtable', [1.8, 2.6], -1.1, { scale: fit(0.64, 0.78) }); const scribe = role('巴錄', [1, 1.3], { pose: 'dig', z: -0.7 }), prophet = role('耶利米', [-0.4, -1.4], { pose: 'side', z: -0.8 }), scroll = thing('openscroll', [1.8, 2.6], -0.6, { scale: 0.42, y: 2.2 }); void scroll; await arrive(CENTRE, '走進還亮著燈的屋子');
  await tell(1, 1, { '巴錄將先知': () => { scribe.named(2.4); play('scribble'); }, '寫在書上': () => { for (let i = 0; i < 4; i++) later(i * 0.6, () => play('scribble')); } });
  await tell(2, 3, { '巴錄啊': () => { heaven(scribe.p.x, { rest: 0.5 }).pulse(8); scribe.face('up'); play('light'); }, '哀哉': () => { scribe.face('bow'); play('flute'); }, '憂愁加在': () => { weep(scribe, 7); play('low'); }, '不得安歇': () => { setMood('silent'); bg(daysGoBy([SKY.dawn, SKY.dusk, SKY.night], 0.9)); play('breath'); } }, { endHold: 3.4 }); await close();
}

async function whereverYouGo() {
  // 上帝說：我自己蓋起來的，我都要拆掉，我也很難過。你想做大事嗎？不要去找大事。可是，不管你走到哪裡，我都保住你的命。巴錄擦擦眼淚，又拿起了筆
  land('night', 'salem', 'strings', { hill: 1.1, grass: 300, flowers: 0.1, trees: ['olive', 'fig'], stars: 2 }); const scribe = role('巴錄', [0.6, 0.6], { pose: 'glum' }), scrollArt = thing('scroll', [1.3, 1.6], -0.2, { scale: 0.5 }), house = new Actor('house:2', at(-3, -7), -3.4, { scale: fit(0.6, 0.76) }), tree = new Actor('tree:olive:2', at(4, 7.6), -2.6, { scale: fit(0.66, 0.84) }); void scrollArt; await arrive(CENTRE, '走到巴錄身邊');
  await tell(4, 4, { '你要這樣告訴他': () => { heaven(scribe.p.x, { rest: 0.5 }).pulse(7); play('light'); }, '我必拆毀': () => { house.mat.color.set('#6c6478'); quake(0.14); play('thud'); }, '我必拔出': () => { bg(tween(1.4, t => { tree.mesh.rotation.z = t * 0.5; tree.p.y += 0.004; })); play('creak'); }, '我都如此行': 'breath' });
  await tell(5, 5, { '圖謀大事嗎': () => { scribe.face('down'); play('chime'); }, '你無論往哪裡去': () => { way((t, bend) => [at(0, -1) + t * fit(8, 15), 0.8 + Math.sin(t * 5) * 0.3 * bend], { wide: 1 }).lit(1, 4); skyTo('dawn', 6); setMood('strings'); play('harp'); }, '自己的命為掠物': () => { scribe.face('up'); heart(scribe, { power: 1.5 }).beat(); lightsAround(scribe, { count: 6 }); play('heart'); scrollLine(45); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [iFindNoRest, whereverYouGo];
