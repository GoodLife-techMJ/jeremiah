// 耶利米書第四十七章：水從北方來；幾時才止息
import { Actor, bg, glint, later, play, setMood } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, land, thing } from './proverbstage.js';
import { breathe, way } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { farTown } from './town.js';
import { quake } from './battle.js';

async function watersFromTheNorth() {
  // 北邊來了大水，漲過田，漲過城。馬蹄聲、車輪聲，轟隆轟隆。爸爸的手嚇得沒有力氣，連孩子都來不及回頭看
  land('storm', 'philistia', 'flood', { hill: 0.6, grass: 260, flowers: 0, trees: ['palm', 'palm'] }); farTown(at(-2.4, -5.6), -8, { scale: fit(0.5, 0.7), wings: 1, seed: 47 }); const father = folk(['philistine', [0.8, 0.8], -0.6, 'crimson'])[0], child = folk(['boy', [1.8, 2.4], -0.4, 'sun', 0.66])[0], flood = [0, 1, 2].map(row => way(t => [at(7, 17) - t * fit(14, 34), -4.6 + row * 1.5 + Math.sin(t * 9 + row) * 0.3], { wide: 1.9, colour: '#3c7098', gold: '#a8dcf4', shown: 0 })), riders = northRiders(fit(4, 8), { spot: [4.8, 11], z: -7 }); await arrive(CENTRE, '走到非利士的海邊');
  await tell(1, 2, { '論非利士人': 'horn', '有水從北方': () => { flood.forEach((row, index) => later(index * 0.8, () => { row.unroll(1, 5); row.lit(0.35, 5); })); play('splash'); play('rain'); }, '都必哀號': () => { father.face('glum'); child.face('glum'); play('low'); } });
  await tell(3, 4, { '壯馬蹄跳': () => { riders.ride?.(fit(5, 9), 5); quake(0.24, 4); }, '手就發軟': () => { father.face('bow'); play('breath'); }, '不回頭看顧': () => { father.sp = 3; bg(walkTo(father, at(-7, -14), father.p.z, true)); child.face('side', true); weep(child, 5); play('step'); }, '迦斐託海島': 'whale' }, { endHold: 3 }); await close();
}

async function howLongUntilYouRest() {
  // 刀劍啊，你什麼時候才肯停呢？回到你的鞘裡，安安靜靜的吧。刀子慢慢地收進去了一半，又停住了。因為，那件事還沒有做完
  land('dusk', 'philistia', 'grief', { hill: 0.5, grass: 200, flowers: 0, trees: ['palm', 'stump'] }); [[-3, -7], [3.8, 7.6]].forEach(([phone, wide], index) => new Actor('ruin:' + (index + 1), at(phone, wide), -4.6, { scale: fit(0.6, 0.8) })); const sword = thing('sheathsword:0', [1.4, 1.8], -0.4, { scale: fit(0.8, 0.9), y: fit(3, 2.6), glow: 0.16 }), mourner = folk(['widow', [0.2, -0.4], -0.6, 'sack'])[0]; breathe(sword, 0.08); mourner.face('glum'); await arrive(CENTRE, '走到安靜的海邊');
  await tell(5, 5, { '迦薩成了光禿': 'wind', '要到幾時呢': () => { weep(mourner, 6); play('flute'); } });
  await tell(6, 7, { '才止息呢': () => { mourner.face('up'); glint(sword.p.x, 4.6, 0, '#e4f0ff', 30); play('clang'); }, '安靖不動': () => { sword.setArt('sheathsword:1'); setMood('silent'); play('breath'); }, '焉能止息': () => { sword.setArt('sheathsword:0'); play('clang'); mourner.face('glum'); skyTo('night', 4, { stars: 0.8 }); scrollLine(47); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [watersFromTheNorth, howLongUntilYouRest];
