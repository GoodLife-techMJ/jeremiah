// 耶利米書第四十章：解開鍊子；米斯巴的省長；夏天的果子；不肯相信
import { bg, glint, later, play, setMood, tally } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { cord, way } from './psalmland.js';
import { nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { growingVine } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { cheer } from './kingdom.js';
import { quake } from './battle.js';

async function theChainsComeOff() {
  // 一長排被擄的人，手上都有鍊子，耶利米也在裡面。護衛長走過來，把他的鍊子打開：全地都在你面前，你想去哪裡，就去哪裡
  land('dawn', 'judea', 'grief', { hill: 1.2, grass: 220, flowers: 0, trees: ['olive', 'stump'] }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'glum' }), others = folk(['father', [2.6, 4.2], -0.9, 'dim'], ['mother', [3.4, 5.6], -0.7, 'sack'], ['elder', [4.2, 7], -1, 'dim']), captain = role('護衛長', [-5, -11], { pose: 'side' }), chains = cord(() => [prophet.p.x + 0.2, prophet.p.y + 0.7, prophet.p.z + 0.1], () => [others[2].p.x, others[2].p.y + 0.7, others[2].p.z + 0.1], { colour: '#8c8c98', slack: 0.4 }); others.forEach(person => person.face('glum')); await arrive(CENTRE, '走到被鎖著的人群旁');
  await tell(1, 3, { '從拉瑪釋放': 'clang', '將耶利米叫來': () => { captain.sp = 3; bg(walkTo(captain, at(-0.4, -1), captain.p.z)); play('step'); later(1.8, () => captain.named(2.4)); }, '沒有聽從他的話': () => { captain.face('side'); prophet.face('down'); play('low'); } });
  await tell(4, 4, { '解開你手上的鍊子': () => { chains.fall(); play('clang'); quake(0.1); glint(prophet.p.x, 1.4, 0, '#ffe2a0', 30); prophet.face('up'); }, '全地在你面前': () => { setMood('hold'); skyTo('morning', 4); way((t, bend) => [at(1, 1.4) + t * fit(7, 13), 0.8 + Math.sin(t * 4) * 0.3 * bend], { wide: 1 }).lit(1, 3); play('harp'); } });
  await tell(5, 6, { '回到沙番': 'chime', '糧食和禮物': () => { ['sack:1', 'basketwide'].forEach((art, index) => later(index * 0.4, () => thing(art, [1.4 + index * 0.6, 1.8 + index], -0.3, { scale: 0.4, hidden: true }).show(0.5, 'pop'))); captain.face('down'); }, '到米斯巴見': () => { prophet.sp = 1.4; bg(walkTo(prophet, at(-6, -12), prophet.p.z, true)); play('step'); } }, { endHold: 3.4 }); await close();
}

async function governorAtMizpah() {
  // 基大利在米斯巴當省長。田野裡躲著的軍官，一個一個走出來見他。他說：不要怕，住下來，去收酒、收油、收夏天的果子吧，會好起來的
  village({ ...SKY.gold, place: 'mizpah' }, { start: CENTRE - 14, well: null, mood: 'rest', spacing: 5.6 }); const governor = role('基大利', [0.6, 0.6], { pose: 'side' }), chiefs = [role('以實瑪利', [8, 14], { pose: 'side', left: true, z: -0.7 }), role('約哈難', [9, 15.6], { pose: 'side', left: true, z: -0.9 }), role('耶撒尼亞', [10, 17], { pose: 'side', left: true, z: -0.7 })]; await arrive(CENTRE, '走到米斯巴');
  await tell(7, 8, { '作境內的省長': () => { governor.named(2.4); play('horn'); }, '軍長尼探雅的兒子以實瑪利': () => { chiefs.forEach((person, index) => { person.sp = 3.4; later(index * 0.4, () => bg(walkTo(person, at(1.9 + index * 0.9, 2.8 + index * 1.5), person.p.z, true))); }); play('step'); later(2.6, () => chiefs[0].named(2)); }, '約哈難和約拿單': () => chiefs[1].named(2), '耶撒尼亞': () => chiefs[2].named(2) });
  await tell(9, 10, { '不要怕服事': () => { heart(governor, { power: 1.2 }).beat(); play('heart'); }, '就可以得福': () => { heaven(governor.p.x, { rest: 0.4 }).pulse(5); play('harp'); }, '夏天的果子': () => { [['basketwide', -0.4, -1.2], ['wineskin', -1, -2.4], ['oiljar', -1.6, -3.6]].forEach(([art, phone, wide], index) => later(index * 0.4, () => thing(art, [phone, wide], -0.4, { scale: 0.46, hidden: true }).show(0.5, 'pop'))); } }, { endHold: 3 }); await close();
}

async function summerFruitAndNewWine() {
  // 逃到別的國家去的人，聽見消息，也回來了。大家一起摘葡萄、摘無花果，籃子裝得滿滿的。被火燒過的地方，又有人在笑了
  land('morning', 'vineland', 'pipe', { hill: 1.3, grass: 480, flowers: 0.3, trees: ['fig', 'fig'] }); const vine = growingVine(at(3.6, 6.6), -2.4, { stage: 3 }), pickers = folk(['mother', [0.4, 0.4], -0.6, 'teal'], ['boy', [1.3, 1.6], -0.4, 'sun', 0.68], ['father', [2.3, 3.4], -0.8, 'clay']), baskets = [[0.9, 1], [1.9, 2.6]].map(spot => thing('basketwide', spot, -0.2, { scale: 0.5 })); void vine; void baskets; pickers.forEach(person => person.face('up')); await arrive(CENTRE, '走進收果子的園子');
  await tell(11, 12, { '在以東地': 'step', '從所趕到的各處回來': () => { passAcross([['father', 'ochre'], ['wife', 'plum'], ['girl', 'moss'], ['elder', 'wool'], ['youth', 'azure']], { speed: 1.8, gap: fit(1, 1.3), z: -1.4 }); play('horn'); }, '積蓄了許多的酒': () => { cheer(pickers, at(1.3, 1.8), { flowers: 40 }); tune([0, 4, 7, 9, 7, 12], 0.24); bg(tally('果子', 1, 80, '籃', 3)); play('cymbal'); } }, { endHold: 4 }); await close();
}

async function heWouldNotBelieve() {
  // 約哈難偷偷來說：以實瑪利要殺你！基大利說：不會的，你說的不是真的。他很善良，可是這一次，他沒有把朋友的警告聽進去
  nightRoom(CENTRE, { mood: 'hold', bed: 40, lamp: at(3, 5.2) - CENTRE, dim: 1, extras: false }); const governor = role('基大利', [0.4, 0.2], { pose: 'side', z: -0.8 }), friend = role('約哈難', [1.7, 2.4], { pose: 'side', left: true, z: -0.8 }), shadow = shades([['officer', at(-3, -7), -2.2]], { hidden: true })[0]; await arrive(CENTRE, '走進夜裡的屋子');
  await tell(13, 14, { '約哈難和在田野': () => { friend.named(2.2); play('step'); }, '要你的命': () => { shadow.appear?.(1.2); play('low'); quake(0.1); }, '卻不信他們': () => { governor.named(2.2); governor.face('down'); play('chime'); } });
  await tell(15, 16, { '私下對基大利': () => { words(friend, governor, 'kind', { count: 20 }); play('breath'); }, '都分散': 'wind', '不可行這事': () => { governor.face('side'); play('thud'); }, '是假的': () => { friend.face('glum'); shadow.leave(1.6); setMood('silent'); scrollLine(40); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [theChainsComeOff, governorAtMizpah, summerFruitAndNewWine, heWouldNotBelieve];
