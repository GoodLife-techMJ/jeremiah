// 耶利米書第十七章：用鐵筆記錄；水旁的樹；鷓鴣的蛋；求你醫治我；安息日的城門
import { bg, glint, later, petals, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { hoard, passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { breathe, stirDust, streamTree } from './psalmland.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate } from './town.js';
import { spreadOut } from './land.js';
import { shoulder } from './handy.js';
import { riverside } from './citadel.js';

async function writtenWithAnIronPen() {
  // 他們做錯的事，好像用鐵筆、用最硬的寶石，刻在石頭上，怎麼擦也擦不掉。刻在哪裡呢？刻在他們自己的心上
  land('storm', 'ridge', 'hold', { hill: 2, grass: 140, flowers: 0, trees: ['stump', 'oak'] }); const heartStone = thing('hearttablet', [1.8, 2.8], -1.2, { scale: fit(0.9, 1.1) }), pen = thing('ironpen', [2.6, 4], -0.5, { scale: 0.8, y: 2.4 }), altar = thing('altar:1', [3.8, 6.8], -2.4, { scale: fit(0.6, 0.76) }), prophet = role('耶利米', [-0.4, -1.4], { pose: 'side' }); void altar; await arrive(CENTRE, '走到一塊心形的石頭前');
  await tell(1, 2, { '用鐵筆': () => { bg((async () => { for (let i = 0; i < 6; i++) { await pen.to(heartStone.p.x + (i % 2 ? 0.7 : -0.1), 2.7 - i * 0.18, 0.4); play('scribble'); glint(pen.p.x - 0.4, pen.p.y, -0.3, '#ffe8c0', 8); } })()); }, '心版上': () => { heart(prophet, { power: 0.9 }).beat(); play('heart'); }, '壇和木偶': 'thud' });
  await tell(3, 4, { '當掠物': 'drum', '失去我所賜': () => { prophet.face('glum'); wind(30, 16); play('low'); }, '怒中起火': () => { skyTo('ember', 3); play('fire'); } }, { endHold: 2.8 }); await close();
}

async function aTreePlantedByWater() {
  // 靠人的人，像沙漠裡一棵矮矮的小樹，看不見好事來。靠上帝的人，像種在河邊的大樹，根伸到水裡，太陽再大，葉子還是綠的
  land('scorch', 'negev', 'dust', { hill: 0.9, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); thing('broomtree', [2.2, 3.4], -1.4, { scale: fit(0.7, 0.84) }); const lonely = folk(['man', [0.8, 0.8], -0.6, 'dim'])[0]; lonely.face('glum'); await arrive(CENTRE, '走進沒有水的沙漠');
  await tell(5, 6, { '倚靠人': () => { lonely.face('side'); play('low'); }, '沙漠的杜松': () => { wind(50, 18); play('wind'); }, '無人居住': 'breath' }, { endHold: 0.6 });
  const river = await changeScene(() => { riverside({ ...SKY.morning }, { mood: 'life', wide: 8, near: 2.4, place: 'eden', reeds: 12, grass: 520 }); const tree = streamTree(at(2, 3), -1.8, { stage: 1, scale: fit(0.6, 0.74) }), child = folk(['girl', [0.4, 0.2], -0.5, 'sun', 0.76])[0]; child.face('side'); standBy(CENTRE); return { tree, child }; });
  await tell(7, 8, { '那人有福了': () => { heaven(at(2, 3), { rest: 0.4 }).pulse(5); river.child.face('up'); play('light'); }, '樹栽於水旁': () => { river.tree.grow(2); play('rise'); }, '炎熱來到': () => { skyTo('noon', 2); play('chime'); }, '仍必青翠': () => { river.tree.grow(3); petals(30, at(2, 3), 6, ['#a8d468', '#d8f0a0']); play('harp'); }, '結果不止': () => { spreadOut([['applered', at(1.4, 2), -0.3, 0.6], ['applered', at(2.7, 4.2), -0.4, 0.6]], 0.3); heart(river.child, { power: 1.1 }).beat(); play('pop'); } }, { endHold: 3.2 }); await close();
}

async function thePartridgesEggs() {
  // 有一隻鷓鴣，坐在別人的蛋上面。小鳥孵出來，就飛走了，不是牠的，留不住。人的心裡在想什麼，誰看得透呢？只有上帝看得見
  land('gold', 'wheat', 'still', { hill: 0.9, grass: 420, flowers: 0.2, trees: ['olive', 'fig'] }); const nest = thing('nest', [1.8, 2.8], -0.8, { scale: 0.9 }), bird = thing('partridge', [1.8, 2.8], -0.6, { scale: fit(0.8, 0.96), y: 1.2 }), rich = folk(['wealthy', [3.2, 5.4], -0.8, 'purple'])[0], purse = hoard([4, 6.8], -0.8, { stage: 3, scale: 0.5 }); void nest; rich.face('side', true); await arrive(CENTRE, '走到草叢裡的鳥窩旁');
  await tell(9, 10, { '都詭詐': () => { rich.face('down'); play('low'); }, '誰能識透': () => { setMood('silent'); play('breath'); }, '鑒察人心': () => { heaven(rich.p.x, { rest: 0.4 }).pulse(6); heart(rich, { power: 0.8 }).beat(); play('light'); } });
  await tell(11, 13, { '好像鷓鴣': () => { setMood('still'); breathe(bird, 0.04); play('bird'); }, '必離開他': () => { [0, 1, 2].forEach(index => later(index * 0.4, () => birdFlight([nest.p.x, 1.4, -0.5], [at(-4 + index * 4, -10 + index * 9), 9, -7], { seconds: 4, scale: 0.4 }))); purse.to(0); rich.face('glum'); play('wind'); }, '榮耀的寶座': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('horn'); }, '必寫在土裡': () => { const name = [0, 1, 2]; name.forEach(index => later(index * 0.3, () => { stirDust(at(0.2 + index * 0.4, 0.2 + index * 0.6), 6, 0.4); play('scribble'); })); }, '活水的泉源': 'splash' }, { endHold: 2.8 }); await close();
}

async function healMe() {
  // 上帝啊，求祢醫治我，我就會好起來。別人笑他：你說的話，怎麼都還沒有發生呢？耶利米說：祢是我躲起來的地方，不要讓我怕祢
  land('dusk', 'lakes', 'strings', { hill: 1.4, grass: 420, flowers: 0.2, trees: ['willow', 'olive'] }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'glum', garb: 'dim' }), mockers = folk(['scoffer', [2.6, 4.4], -0.9, 'plum'], ['youth', [3.4, 5.8], -1, 'moss']); mockers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到坐在湖邊的耶利米旁');
  await tell(14, 15, { '求你醫治我': () => { prophet.named(2.2); prophet.face('pray'); play('harp'); }, '我便痊癒': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(7); prophet.garb = 'teal'; heart(prophet, { power: 1.4 }).beat(); play('light'); }, '在哪裡呢': () => { words(mockers[0], prophet, 'false', { count: 20 }); play('low'); } });
  await tell(16, 18, { '牧人的職分': () => { prophet.face('side'); play('breath'); }, '你是我的避難所': () => { lightsAround(prophet, {}).show?.(); prophet.face('up'); play('chime'); }, '不要使我蒙羞': 'heart', '加倍的毀壞': 'thunder' }, { endHold: 3 }); await close();
}

async function theGatesOnTheSabbath() {
  // 安息日，是休息的日子。耶利米站在城門口說：今天，請把重重的擔子放下來吧。如果你們肯聽，君王和百姓就會歡歡喜喜地走進這個門，這座城會一直一直在
  cityGate({ ...SKY.morning, place: 'salem' }, { centre: CENTRE + fit(2.4, 4.4), mood: 'city', elders: 0, extras: false }); const prophet = role('耶利米', [0.6, 0.8], { pose: 'side', left: true }), carriers = folk(['father', [-6, -11], -0.6, 'clay'], ['man', [-7, -12.8], -0.8, 'ochre'], ['mother', [-8, -14.6], -0.6, 'teal']), loads = carriers.map((person, index) => shoulder(person, ['sack:1', 'bundle', 'basketwide'][index], { scale: 0.5 })); await arrive(CENTRE, '走到平民的門口');
  await tell(19, 22, { '平民的門口': () => { prophet.named(2.2); play('horn'); }, '當聽耶和華的話': 'light', '擔甚麼擔子': () => { carriers.forEach((person, index) => { person.sp = 1.6; later(index * 0.3, () => bg(walkTo(person, at(-0.6 - index * 0.9, -1.4 - index * 1.6), person.p.z))); }); play('step'); }, '為聖日': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); } });
  await tell(23, 24, { '硬著頸項': 'thud', '留意聽從我': () => { loads.forEach((load, index) => later(index * 0.4, () => { load.drop(); play('thud'); carriers[index].face('sit'); })); setMood('rest'); play('harp'); } });
  await tell(25, 27, { '坐大衛寶座': () => { const king = role('約西亞', [-7, -13], { pose: 'side', z: -1.4 }); king.sp = 2.6; bg(walkTo(king, at(2.4, 4.4), -1.6)); play('horn'); petals(40, CENTRE, 18); }, '存到永遠': () => { carriers.forEach(person => { person.face('up'); heart(person, { power: 0.9 }).beat(); }); play('chime'); }, '從便雅憫地': () => { passAcross([['mother', 'rose'], ['elder', 'wool'], ['boy', 'sky'], ['priest', 'linen']], { speed: 2.2, gap: 1, z: -2 }); play('step'); }, '在各門中點火': () => { skyTo('ember', 3); setMood('hold'); play('fire'); }, '不能熄滅': () => { play('low'); scrollLine(17); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [writtenWithAnIronPen, aTreePlantedByWater, thePartridgesEggs, healMe, theGatesOnTheSabbath];
