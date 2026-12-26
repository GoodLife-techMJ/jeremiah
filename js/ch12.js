// 耶利米書第十二章：惡人亨通；與馬賽跑；荒涼的葡萄園；帶回故土
import { Actor, Beast, bg, glint, groundAt, later, play, setMood, tween, wind } from './kit.js';
import { prowler, scrollLine } from './jeremiahstage.js';
import { exiles } from './isaiahlands.js';
import { hoard, sigh } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { breathe, stirDust } from './psalmland.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { growingVine } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { quake } from './battle.js';

async function whyDoTheWickedProsper() {
  // 上帝啊，我想問祢一個問題：為什麼做壞事的人，過得那麼順利？他們像種得很好的樹，又高又大。他們嘴裡說著祢，心卻離祢很遠
  land('noon', 'orchard', 'still', { hill: 1, grass: 420, flowers: 0.3, trees: ['fig', 'olive'] }); const trees = [[2, 3.2], [3.6, 6.2]].map(([phone, wide]) => { const tree = new Actor('tree:pomegranate:2', at(phone, wide), -2.4, { scale: 1 }); return tree; }), rich = folk(['wealthy', [1.8, 2.8], -0.7, 'purple'], ['lady', [2.7, 4.4], -0.8, 'rose']), prophet = role('耶利米', [-0.6, -1.6], { pose: 'side' }); void trees; rich.forEach(person => person.face('side', true)); hoard([3.4, 5.6], -0.8, { stage: 3 }); await arrive(CENTRE, '走進有錢人的園子');
  await tell(1, 2, { '你顯為義': () => { prophet.named(2.2); prophet.face('pray'); play('breath'); }, '為何亨通': () => { prophet.face('up'); play('low'); }, '長大，而且結果': () => { glint(at(2, 3.2), 3, -2, '#ffd0a0', 24); play('chime'); }, '心卻與你遠離': () => { rich.forEach(person => person.face('pray')); glint(rich[0].p.x, 1.4, 0, '#6c6478', 12); play('low'); } });
  await tell(3, 4, { '你曉得我': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(5); heart(prophet, { power: 1.2 }).beat(); play('light'); }, '將宰的羊': 'sheep', '青草枯乾': () => { skyTo('scorch', 3); wind(40, 16); play('wind'); }, '飛鳥都滅絕': () => { setMood('silent'); play('breath'); } }, { endHold: 2.8 }); await close();
}

async function canYouRaceWithHorses() {
  // 上帝說：你跟走路的人一起跑，就喘不過氣了，以後要跟馬賽跑，怎麼辦呢？平平的路就累了，到了約旦河邊的樹叢，怎麼辦呢？更難的事還在後面，可是我會陪你
  land('gold', 'jordan', 'hold', { hill: 0.8, grass: 480, flowers: 0.2, trees: ['willow', 'acacia', 'willow'] }); const prophet = role('耶利米', [-2.4, -6], { pose: 'side', z: -0.5 }), walkers = folk(['man', [-1.6, -4.6], -0.9, 'ochre'], ['youth', [-0.9, -3.4], -1.1, 'moss']); await arrive(CENTRE, '走到河邊的大路');
  await tell(5, 5, { '步行的人同跑': () => { prophet.sp = 2.4; bg(walkTo(prophet, at(1, 1.4), -0.5)); walkers.forEach((person, index) => { person.sp = 2.6; bg(walkTo(person, at(2 + index * 0.8, 3.4 + index * 1.2), person.p.z)); }); play('step'); }, '尚且覺累': () => { prophet.face('bow'); play('breath'); sigh(prophet); }, '與馬賽跑': () => { [0, 1, 2].forEach(index => { const horse = new Beast('horse', at(-9 - index * 1.4, -16 - index * 2), -2 - index * 0.5, { s: 0.94 }); horse.sp = 7; bg(horse.go(at(11, 19), horse.p.z)); }); play('rumble'); quake(0.12, 2); prophet.face('up'); }, '約旦河邊的叢林': () => { prowler('lion', [7, 13], [4, 7], { z: -2.8, seconds: 4 }); skyTo('dusk', 3); } }, { endHold: 1.6 });
  await tell(6, 6, { '你弟兄': () => { walkers.forEach(person => person.face('side', true)); words(walkers[0], prophet, 'false', { count: 18 }); play('low'); }, '不要信他們': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); heart(prophet, { power: 1.2 }).beat(); play('light'); } }, { endHold: 3 }); await close();
}

async function manyShepherdsRuinedMyVineyard() {
  // 上帝說：我離開了我的家，把我最愛的，交在別人手裡。好多人踩進我的葡萄園，把它踩成了沙漠。種的是麥子，收回來的是刺
  land('dust', 'vineland', 'grief', { hill: 0.9, grass: 220, flowers: 0, trees: ['stump', 'olive'] }); const vines = [[-0.4, -1.2], [1.4, 2.2], [3.2, 5.4]].map(([phone, wide]) => growingVine(at(phone, wide), -1.8, { scale: fit(0.46, 0.66), stage: 3 })), hawk = new Actor('greateagle', at(3.6, 6.4), -3.4, { y: fit(7, 5.4), scale: fit(0.6, 0.76), sink: 0, shadow: false }); breathe(hawk, 0.2); await arrive(CENTRE, '走到葡萄園外面');
  await tell(7, 9, { '撇棄我的產業': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('flute'); }, '林中的獅子': 'roar', '斑點的鷙鳥': () => { [0, 1, 2].forEach(index => later(index * 0.3, () => birdFlight([at(8, 14), 7 + index * 0.6, -5], [at(-7, -13), 6 + index, -6], { seconds: 6, scale: 1 }))); play('bird'); }, '田野的百獸': 'low' });
  await tell(10, 11, { '許多牧人': () => { const herd2 = [0, 1, 2, 3].map(index => new Beast(['goat', 'sheep', 'ox', 'goat'][index], at(-8 - index, -15 - index * 1.4), -1 - index % 2 * 0.4, { s: 0.8 })); herd2.forEach(beast => { beast.sp = 2.6; bg(beast.go(at(10, 17), beast.p.z)); }); play('step'); }, '變為荒涼': () => { vines.forEach((vine, index) => later(index * 0.5, () => { vine.burn ? vine.burn() : null; })); stirDust(CENTRE, 60, 14); play('crash'); }, '便向我悲哀': 'flute', '無人介意': () => { setMood('silent'); play('wind'); } });
  await tell(12, 13, { '淨光的高處': 'drum', '不得平安': 'low', '收的是荊棘': () => { [[0.4, 0.4], [2.2, 3.8]].forEach((spot, index) => later(index * 0.4, () => thing('thornbush', spot, -0.8, { scale: 0.7, hidden: true }).show(0.8, 'crack'))); }, '毫無益處': 'breath' }, { endHold: 2.8 }); await close();
}

async function iWillBringThemBack() {
  // 我要把他們拔起來，像拔起一棵樹。可是拔起來以後，我還要轉過身來，可憐他們，把每一個人，帶回自己的家
  land('dusk', 'fields', 'strings', { hill: 1.1, grass: 420, flowers: 0.2, trees: ['olive', 'fig'] }); const sapling = new Actor('tree:olive:1', at(1.6, 2.6), -1.2, { scale: fit(0.62, 0.76) }), neighbours = folk(['edomite', [2.8, 4.4], -0.8, 'clay'], ['ammonite', [3.7, 6], -0.9, 'plum']), group = exiles([[-0.4, -1.2], [-1.1, -2.6], [-1.8, -4]]); neighbours.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到田邊的樹旁');
  await tell(14, 14, { '拔出本地': () => { bg(tween(1.6, t => { sapling.p.y = groundAt(sapling.p.x, sapling.p.z) + t * 1.6; sapling.mesh.rotation.z = t * 0.24; })); play('dig'); stirDust(sapling.p.x, 30, 2); neighbours.forEach(person => { person.sp = 1.6; bg(walkTo(person, at(9, 16), person.p.z)); }); }, '拔出來': () => { group.forEach(person => person.face('side')); play('step'); } });
  await tell(15, 17, { '轉過來憐憫': () => { skyTo('dawn', 4); heaven(CENTRE, { rest: 0.6 }).pulse(7); play('light'); }, '各歸本業': () => { group.comfort('up'); bg(tween(1.6, t => { sapling.p.y = groundAt(sapling.p.x, sapling.p.z) + 1.6 * (1 - t); sapling.mesh.rotation.z = 0.24 * (1 - t); }).then(() => { play('thud'); glint(sapling.p.x, 2, -1, '#d8f0a0', 40); })); play('harp'); }, '永生的耶和華': 'chime', '建立在我百姓中間': () => { const comer = folk(['edomite', [9, 16], -0.8, 'clay'])[0]; comer.sp = 3; bg(walkTo(comer, at(2.8, 4.4), -0.8, true).then(() => heart(comer, { power: 1 }).beat())); play('step'); }, '拔出而且毀滅': () => { play('low'); scrollLine(12); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [whyDoTheWickedProsper, canYouRaceWithHorses, manyShepherdsRuinedMyVineyard, iWillBringThemBack];
