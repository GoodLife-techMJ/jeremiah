// 耶利米書第五十章：豎立大旗；迷失的羊；母牛和壯馬；回他的草場；折斷的大錘；大能的救贖主；乾了的眾水；從北方來的
import { Actor, Beast, bg, glint, later, lerp, petals, play, setMood, tween, wind } from './kit.js';
import { northRiders, prowler, scrollLine } from './jeremiahstage.js';
import { arcOfLight, signalFlag } from './isaiahstage.js';
import { babylonCanal, wander } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { cord, stirDust } from './psalmland.js';
import { shades, skyTo, volley } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { bolt, cedarHall } from './citadel.js';
import { babylon } from './prophets.js';
import { quake } from './battle.js';

async function raiseTheBanner() {
  // 把大旗豎起來，把消息喊出去：巴比倫，那座最大、最強的城，被攻破了！高高的神像，一個一個倒下來
  land('ember', 'urland', 'war', { hill: 0.4, grass: 160, flowers: 0, trees: ['palm', 'palm'] }); new Actor('ziggurat', at(4, 9), -13, { y: 0.4, scale: fit(0.7, 0.96), sink: 0, shadow: false }); const flag = signalFlag([-1.4, -3.6], -2, { scale: fit(0.8, 0.72) }), herald = folk(['messenger', [0, -0.8], -0.6, 'ochre'])[0], idols = [[1.4, 2], [2.8, 4.8]].map(spot => thing('woodidol', spot, -1.4, { scale: fit(0.8, 0.96) })); void flag; await arrive(CENTRE, '走到巴比倫的城外');
  await tell(1, 3, { '論巴比倫': 'drum', '豎立大旗': () => { play('horn'); herald.face('up'); wind(60, 18); }, '彼勒蒙羞': () => { idols.forEach((idol, index) => later(index * 1.2, () => { idol.tip(1.45, 0.9); later(0.7, () => { play('crash'); quake(0.24); stirDust(idol.p.x + 1, 24, 2); }); })); callOut({ ...herald, p: idols[0].p }, '彼勒', 2); }, '從北方上來': () => { play('rumble'); northRiders(fit(4, 8), { spot: [4.6, 11], z: -6.8 }).ride?.(fit(4, 7), 5); } }, { endHold: 3 }); await close();
}

async function sheepThatWereLost() {
  // 我的百姓，像走丟的羊，從這座山走到那座山，忘了回家的路。現在，他們一邊哭，一邊走，一邊問：錫安在哪裡？
  land('dusk', 'twomountains', 'grief', { hill: 1.8, grass: 300, flowers: 0, trees: ['olive', 'stump'] }); const lost = [[-2.6, -6.4], [2.6, 4.6], [4.2, 8]].map(([phone, wide], index) => new Beast('sheep', at(phone, wide), -1 - index * 0.5, { s: 0.6, flip: index % 2 > 0 })), seekers = folk(['father', [0.2, -0.4], -0.6, 'clay'], ['mother', [1.1, 1.3], -0.8, 'teal'], ['boy', [1.8, 2.5], -0.5, 'sun', 0.66]); wander(lost, { reach: 0.6, speed: 0.6 }); await arrive(CENTRE, '走到兩座山中間');
  await tell(4, 5, { '隨走隨哭': () => { seekers.forEach(person => weep(person, 5)); play('flute'); }, '訪問錫安': () => { seekers.forEach(person => person.face('up')); play('breath'); }, '永遠不忘的約': () => { arcOfLight([at(-3, -7), 1, -2.4], [at(5, 11), 1, -2.4], { high: 3.2, seconds: 2.6 }); play('harp'); } });
  await tell(6, 7, { '迷失的羊': 'sheep', '安歇之處': 'wind', '把他們吞滅': 'low' });
  await tell(8, 10, { '從巴比倫中逃走': () => { const goat = new Beast('goat', at(-5, -11), -0.4, { s: 0.7 }); goat.sp = 2.4; goat.rest = true; bg(goat.go(at(8, 15), -0.4)); play('horn'); seekers.forEach((person, index) => { person.sp = 1.6; later(1 + index * 0.3, () => bg(walkTo(person, at(4 + index * 0.6, 7 + index), person.p.z))); }); }, '聯合的大國': 'drum', '成為掠物': 'thud' }, { endHold: 3 }); await close();
}

async function likeATramplingHeifer() {
  // 你們以前好得意，像在麥子堆裡亂跳的小牛，像大聲叫的馬。你們怎麼對待別人，別人也怎麼對待你們。城牆，倒下來了
  babylon(SKY.dust, { centre: at(3, 5) }); setMood('war'); const calf = new Beast('cowfat', at(0.6, 0.6), -0.9, { s: 0.7 }), stallion = new Beast('horse', at(-1.6, -4), -1.2, { s: 0.84 }), archers = shades([['soldier', at(-3, -7), -1.8], ['soldier', at(-3.8, -8.4), -2]]); archers.forEach(person => person.face('side')); await arrive(CENTRE, '走到藍色的城門前');
  await tell(11, 13, { '踹穀撒歡': () => { for (let i = 0; i < 4; i++) later(i * 0.4, () => { calf.a.flip = i % 2 > 0; play('step'); }); stirDust(calf.p.x, 20, 2); }, '發嘶聲的壯馬': () => { play('horn'); stallion.a.jump = 1; }, '曠野、旱地': 'wind' });
  await tell(14, 16, { '拉弓的': 'drum', '射箭攻擊她': () => { volley([at(-3, -7), 2, -1.8], [at(3, 5), 3, -4], fit(4, 7)); play('wind'); }, '城牆拆毀了': () => { quake(0.4, 2.4); play('crash'); stirDust(at(3, 5), 50, 4); skyTo('ember', 3); }, '收割時拿鐮刀': 'low', '逃到本土': () => { calf.sp = 3; bg(calf.go(at(-8, -15), calf.p.z)); play('step'); } }, { endHold: 3 }); await close();
}

async function backToHisPasture() {
  // 以色列像被獅子趕散的羊，先是亞述，後來是巴比倫。上帝說：我要把他帶回自己的草地。去找他做錯的事吧，找不到了，因為我都原諒了
  land('dawn', 'pasture', 'hold', { hill: 1.4, grass: 640, flowers: 0.6, trees: ['oak', 'fig'] }); const herdsman = folk(['neighbour', [0.4, 0.2], -0.7, 'wool'])[0], flock = [[-5, -11], [-6, -13], [-7, -15], [8, 15], [9, 17]].map(([phone, wide], index) => new Beast('sheep', at(phone, wide), -0.8 - index % 3 * 0.4, { s: 0.6 })); prowler('lion', [2.6, 5], [9, 18], { z: -3, seconds: 5 }); await arrive(CENTRE, '走進清晨的草地');
  await tell(17, 18, { '打散的羊': 'sheep', '亞述王將他吞滅': 'low', '骨頭折斷': 'crack' });
  await tell(19, 20, { '回他的草場': () => { flock.forEach((sheep, index) => { sheep.sp = 2.6; sheep.rest = true; later(index * 0.3, () => bg(sheep.go(at(-1.2 + index * 1, -2.6 + index * 2), sheep.p.z))); }); play('sheep'); herdsman.face('down'); }, '得以飽足': 'chime', '一無所有': () => { heaven(at(0.8, 1), { rest: 0.5 }).pulse(9); setMood('strings'); play('light'); }, '我必赦免': () => { heart(herdsman, { power: 1.3 }).beat(); petals(50, CENTRE, 20); play('harp'); } }, { endHold: 4 }); await close();
}

async function theBrokenHammer() {
  // 巴比倫本來是一把大錘子，把每一個國家都敲碎。現在，錘子自己斷了，掉在地上。上帝打開武器庫的門，還設下網子
  land('storm', 'shinar', 'hold', { hill: 0.8, grass: 140, flowers: 0, trees: ['stump', 'stump'] }); const hammer = thing('greathammer:0', [1.6, 2.2], -0.4, { scale: fit(0.8, 0.9), y: fit(3.6, 3), glow: 0.1 }), rocks = [[0.6, 0.2], [2.8, 4.4]].map(spot => thing('lidstone', spot, -0.5, { scale: 0.6 })); void rocks; await arrive(CENTRE, '走到一把好大的錘子前面');
  await tell(21, 23, { '上去攻擊': 'horn', '大毀滅的響聲': () => { bg((async () => { for (let i = 0; i < 2; i++) { await tween(0.4, t => { hammer.p.y = lerp(fit(3.6, 3), 0.9, t * t); }); play('crash'); quake(0.34); stirDust(hammer.p.x, 20, 2); await tween(0.7, t => { hammer.p.y = lerp(0.9, fit(3.6, 3), t); }); } })()); }, '何竟砍斷': () => { hammer.setArt('greathammer:1'); play('crack'); glint(hammer.p.x, hammer.p.y + 3, 0, '#d8e0f0', 40); later(0.4, () => { bg(tween(0.7, t => { hammer.p.y = lerp(fit(3.6, 3), 0.8, t * t); hammer.mesh.rotation.z = t * 0.3; }).then(() => { play('crash'); quake(0.4); stirDust(hammer.p.x, 40, 3); })); }); }, '何竟荒涼': () => { setMood('silent'); play('wind'); } });
  await tell(24, 25, { '設下網羅': () => { thing('huntnet:1', [3.4, 5.6], -0.6, { scale: fit(0.4, 0.5), hidden: true }).show(0.6, 'creak'); }, '開了武庫': () => { bolt(at(3, 7)); play('thunder'); heaven(at(-1.6, -4), { rest: 0.3 }).pulse(6); } });
  await tell(26, 28, { '堆如高堆': 'thud', '他們有禍了': 'low', '在錫安揚聲': () => { const runner = folk(['messenger', [-6, -13], -0.6, 'ochre'])[0]; runner.sp = 4; bg(walkTo(runner, at(-0.6, -1.8), -0.6)); play('horn'); } }, { endHold: 3 }); await close();
}

async function theirRedeemerIsStrong() {
  // 以色列人和猶大人被緊緊抓住，不肯放開。上帝說：驕傲的人，我反對你。他們有一位救贖主，非常有力氣，他會替他們說話
  land('ash', 'urland', 'hold', { hill: 0.4, grass: 120, flowers: 0, trees: ['palm', 'stump'] }); const captives = folk(['father', [0.6, 0.6], -0.6, 'dim'], ['mother', [1.5, 2], -0.8, 'dim'], ['boy', [2.2, 3.2], -0.5, 'dim', 0.66]), captors = shades([['prince', at(-0.6, -1.8), -0.9], ['officer', at(3.4, 5.4), -1]]), ropes = [cord(() => [captors[0].p.x + 0.3, 1.6, -0.8], () => [captives[0].p.x, captives[0].p.y + 0.8, -0.5], { slack: 0.2 }), cord(() => [captors[1].p.x - 0.3, 1.6, -0.9], () => [captives[2].p.x, captives[2].p.y + 0.6, -0.4], { slack: 0.2 })]; captives.forEach(person => person.face('glum')); captors[0].face('side'); captors[1].face('side', true); await arrive(CENTRE, '走到被抓住的人身邊');
  await tell(29, 30, { '弓箭手來攻擊': 'drum', '發了狂傲': () => { captors[0].face('up'); play('horn'); }, '默默無聲': 'breath' });
  await tell(31, 34, { '我與你反對': () => { play('thunder'); quake(0.24); captors.forEach(person => person.face('glum')); }, '必絆跌仆倒': () => { captors.forEach(person => person.face('bow')); play('thud'); }, '不肯釋放': 'creak', '救贖主大有能力': () => { heaven(at(1.4, 1.9), { rest: 0.7 }).pulse(10); setMood('light'); ropes.forEach(rope => rope.fall()); captors.forEach(person => person.leave(1.4)); play('light'); }, '使全地得平安': () => { captives.forEach((person, index) => later(index * 0.3, () => { person.wear?.(['clay', 'teal', 'sun'][index]); person.face('up'); heart(person, { power: 1.2 }).beat(); })); skyTo('dawn', 4); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function whenTheRiversRunDry() {
  // 巴比倫有好多好多水，有大河，有水溝。水，一天一天少了。漂亮的船擱在泥上，鴕鳥在街上走，再也沒有人來住
  const canal = babylonCanal(SKY.scorch, { mood: 'silent', trees: false }); void canal; const birds = [[1.4, 2], [3, 5]].map(([phone, wide], index) => new Actor('ostrich', at(phone, wide), -0.8 - index * 0.4, { scale: 0.7, birth: 0.001 })); await arrive(CENTRE, '走到巴比倫的水溝旁');
  await tell(35, 37, { '有刀劍臨到迦勒底': 'clang', '就成為愚昧': 'low', '他們就驚惶': 'drum', '就被搶奪': 'thud' });
  await tell(38, 40, { '必乾涸': () => { skyTo('dust', 3); play('breath'); thing('crackedcistern:1', [0.4, 0.2], -0.2, { scale: 0.6, hidden: true }).show(1.4, 'crack'); }, '因偶像而顛狂': 'low', '鴕鳥也住': () => { birds.forEach((bird, index) => later(index * 0.5, () => bg(bird.birth(1)))); wander(birds, { reach: 1.2, speed: 0.6 }); play('bird'); }, '所多瑪、蛾摩拉': 'wind' }, { endHold: 3 }); await close();
}

async function aPeopleFromTheNorth() {
  // 看哪，有一群人從北方來，聲音像大海。以前，巴比倫也是這樣從北方來的。現在，輪到巴比倫王，手嚇得沒有力氣了
  cedarHall({ dim: true, mood: 'war', throne: at(3, 5) }); const king = role('巴比倫王', [3, 5], { pose: 'sit', z: -1.4 }), messenger = folk(['messenger', [-6, -12], -0.6, 'ochre'])[0]; await arrive(CENTRE, '走進巴比倫的王宮');
  await tell(41, 43, { '從北方而來': () => { messenger.sp = 4; bg(walkTo(messenger, at(0.8, 0.8), messenger.p.z)); play('step'); }, '像海浪匉訇': () => { quake(0.24, 4); play('rumble'); play('whale'); }, '手就發軟': () => { king.named(2.2); king.face('glum'); play('low'); } }, { endHold: 0.6 });
  const field = await changeScene(() => { land('ember', 'urland', 'war', { hill: 0.4, grass: 160, flowers: 0, trees: ['palm', 'stump'] }); new Actor('ziggurat', at(3.6, 7), -11, { y: 0.4, scale: fit(0.8, 1.1), sink: 0, shadow: false }); const riders = northRiders(fit(5, 10), { spot: [-6, -14], z: -5.6, gap: fit(1.4, 1.8) }); standBy(CENTRE); return riders; }); void field;
  await tell(44, 46, { '像獅子從約旦河': () => { prowler('lion', [-5, -12], [-0.8, -2.4], { z: -1.8, seconds: 4 }); }, '誰能比我呢': () => { heaven(at(2, 3.4), { rest: 0.4 }).pulse(7); play('light'); }, '地就震動': () => { quake(0.44, 4); play('crash'); }, '聽見呼喊的聲音': () => { setMood('silent'); play('breath'); scrollLine(50); } }, { endHold: 6.6 }); await close(2);
}

export const SCENES = [raiseTheBanner, sheepThatWereLost, likeATramplingHeifer, backToHisPasture, theBrokenHammer, theirRedeemerIsStrong, whenTheRiversRunDry, aPeopleFromTheNorth];
