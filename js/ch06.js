// 耶利米書第六章：晚影拖長；築壘攻打；摘了又摘；訪問古道；北方的馬隊；煉了又煉
import { Actor, bg, fire, glint, later, lerp, onUpdate, play, setMood } from './kit.js';
import { northRiders, scrollLine } from './jeremiahstage.js';
import { signalFlag } from './isaiahstage.js';
import { perfumeAt } from './garden.js';
import { hoard } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { stirDust, torchHost, way } from './psalmland.js';
import { gush, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { vineyard } from './land.js';
import { blowHorn, quake } from './battle.js';
import { tentsBehind } from './gathering.js';

async function theShadowsLengthen() {
  // 快走！在提哥亞吹角，在山頂點火！黃昏了，影子拉得好長好長。敵人在城外搭起帳棚，等不及天亮，晚上就要衝上來
  land('dusk', 'judea', 'war', { hill: 1.4, grass: 260, flowers: 0, trees: ['olive', 'acacia'] }); const trumpeter = folk(['gatekeeper', [-0.4, -1], -0.7, 'ochre'])[0], family = folk(['mother', [-7, -13], -0.8, 'teal'], ['father', [-7.8, -14.4], -0.7, 'clay'], ['girl', [-8.6, -15.8], -0.6, 'sun', 0.7]), camp = tentsBehind(at(2.4, 4), { count: fit(3, 5), z: -6.4, spread: fit(2.4, 3.6), scale: 0.7 }); void camp; await arrive(CENTRE, '走到吹角的山岡');
  await tell(1, 3, { '逃出耶路撒冷': () => { family.forEach((person, index) => { person.sp = 3; later(index * 0.2, () => bg(walkTo(person, at(10, 17), person.p.z))); }); play('step'); }, '在提哥亞吹角': () => blowHorn(trumpeter), '立號旗': () => { signalFlag([1.6, 2.4], -2, { hidden: true }).raise(); }, '從北方張望': 'rumble', '支搭帳棚': 'thud' });
  await tell(4, 5, { '準備攻擊': 'drum', '晚影拖長': () => { skyTo('ember', 3); play('flute'); }, '夜間上去': () => { skyTo('night', 3, { stars: 0.6 }); torchHost({ count: fit(90, 180), inner: fit(4, 8), outer: fit(12, 22), size: 0.34 }).gather(1, 3); play('drum'); } }, { endHold: 2.8 }); await close();
}

async function beWarnedJerusalem() {
  // 他們砍下樹木，堆成高高的土坡，要爬上城牆。城裡的壞事像井水一樣，一直冒出來。上帝還在說：耶路撒冷啊，聽我一句話吧，我不想離開妳
  land('dust', 'salem', 'war', { hill: 0.8, grass: 180, flowers: 0, trees: ['stump', 'stump'] }); for (let i = 0; i < 3; i++) new Actor('courtwall', at(4.4, 9.4) + i * 11.94, -4.4, { y: 0.7, sink: 0, shadow: false }); const ramp = thing('siegeramp', [0.8, 2.2], -3.4, { scale: fit(0.5, 0.62), hidden: true }), cutters = folk(['cutter', [-0.8, -2.2], -0.6, 'ash'], ['soldier', [0.4, 0.2], -0.8, 'iron']), well = new Actor('well', at(2.6, 4.6), -0.9, { scale: 0.86 }); cutters.forEach(person => person.face('smith')); await arrive(CENTRE, '走到城牆外面');
  await tell(6, 7, { '砍伐樹木': () => { play('crack'); cutters[0].face('smith'); }, '築壘攻打': () => { ramp.show(2, 'rumble'); stirDust(ramp.p.x, 40, 6); }, '欺壓': 'low', '井怎樣湧出水': () => { gush(well.p.x, -0.7, { y: 1.6, strength: 0.7 }).k = 1; play('splash'); }, '強暴毀滅': () => { skyTo('ash', 2); play('low'); } });
  await tell(8, 8, { '你當受教': () => { heaven(at(3, 6), { rest: 0.5 }).pulse(6); play('light'); setMood('strings'); }, '與你生疏': 'flute', '無人居住之地': 'wind' }, { endHold: 3 }); await close();
}

async function gleanTheVine() {
  // 像摘葡萄的人，把葡萄枝摸了一遍又一遍。先知說：我要對誰說話呢？他們的耳朵都關起來了。受傷的人在哭，有人卻隨便貼一塊布，說：好了好了，平安了
  vineyard({ ...SKY.dusk }, { start: CENTRE - 10, from: at(-5, -10), to: at(5, 12), mood: 'grief' }); const prophet = role('耶利米', [-0.8, -2], { pose: 'side' }), gleaner = folk(['reaper', [0.8, 0.8], -0.6, 'moss'])[0], basket = thing('basketwide', [1.6, 2.2], -0.4, { scale: 0.6 }); void basket; gleaner.face('up'); await arrive(CENTRE, '走進摘完的葡萄園');
  await tell(9, 12, { '摘淨葡萄': () => { gleaner.face('dig'); play('pop'); }, '向誰說話': () => { prophet.named(2.2); prophet.face('up'); play('breath'); }, '不能聽見': 'wind', '我被耶和華的忿怒': () => { heart(prophet, { power: 1.3 }).beat(); play('heart'); }, '街中的孩童': 'low', '轉歸別人': 'drum' });
  const street = await changeScene(() => { village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.6 }); const hurt = folk(['youth', [1.4, 2], -0.6, 'dim'])[0], quack = folk(['priest', [2.3, 3.4], -0.7, 'linen'], ['prophetb', [3.2, 5], -0.8, 'saffron']); hurt.face('sit'); quack.forEach(person => person.face('side', true)); standBy(CENTRE); return { hurt, quack }; });
  await tell(13, 15, { '一味地貪婪': () => { hoard([4, 6.6], -1, { stage: 2 }); play('clang'); }, '輕輕忽忽': () => { const cloth = thing('woolcloth:white', [1.4, 2], -0.2, { scale: 0.24, y: 1.8, hidden: true }); cloth.show(0.5, 'pop'); }, '平安了': () => { words(street.quack[1], street.hurt, 'false', { count: 16 }); play('flute'); }, '其實沒有平安': () => { street.hurt.face('glum'); weep(street.hurt, 5); play('low'); }, '不知羞恥': 'breath' }, { endHold: 2.8 }); await close();
}

async function askForTheAncientPaths() {
  // 站在岔路口，看一看，問一問：哪一條是從前的好路？走上去，心就會安靜下來。他們卻搖頭：我們才不走
  land('morning', 'highland', 'still', { hill: 1.4, grass: 460, flowers: 0.4, trees: ['olive', 'fig', 'oak'] }); const good = way((t, bend) => [lerp(at(-0.6, -1.6), at(3.4, 6), t) + Math.sin(t * 5) * 0.4 * bend, lerp(0.6, -8, t)], { wide: 1.3 }), other = way((t, bend) => [lerp(at(-0.6, -1.6), at(-5, -11), t), lerp(0.6, -6, t) + Math.sin(t * 7) * 0.5 * bend], { wide: 1 }), guide = folk(['elder', [0.4, 0.2], -0.6, 'wool'])[0], group = folk(['man', [1.8, 2.8], -0.5, 'crimson'], ['youth', [2.6, 4.2], -0.6, 'moss']); void other; group.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到分岔的路口');
  await tell(16, 17, { '站在路上': 'step', '訪問古道': () => { guide.face('up'); bg(good.lit(1, 3)); play('light'); }, '必得安息': () => { heart(guide, { power: 1.2 }).beat(); play('harp'); }, '不行在其間': () => { group.forEach(person => person.face('up')); play('low'); }, '聽角聲': () => { play('horn'); }, '我們不聽': () => { group.forEach((person, index) => { person.sp = 1.6; later(index * 0.2, () => bg(walkTo(person, at(-6, -13), person.p.z, true))); }); play('step'); } });
  await tell(18, 21, { '列國啊': 'drum', '意念所結的果子': () => { thing('wildgrapes:0', [2.4, 3.8], -0.7, { scale: 0.5, hidden: true }).show(0.8, 'pop'); }, '乳香': () => { perfumeAt([1.6, 2.4], -0.6, { kind: 'myrrh' }); play('chime'); }, '不蒙悅納': 'low', '絆腳石': () => { const block = thing('boulder:0', [-1.4, -3.4], -0.5, { scale: 0.42, y: 6 }); bg(block.to(block.p.x, 0.7, 0.5).then(() => { play('thud'); quake(0.12); })); } }, { endHold: 2.8 }); await close();
}

async function horsemenFromTheNorth() {
  // 北方的馬隊來了！聲音像大海的浪。不要走到田裡，不要走在路上。媽媽把灰灑在頭上哭，像失去了唯一的孩子
  land('storm', 'steppe', 'war', { hill: 0.9, grass: 240, flowers: 0, trees: ['stump', 'olive'] }); const riders = northRiders(fit(5, 10), { spot: [5, 10], z: -5.6, scale: fit(0.7, 0.84) }), mother = folk(['mother', [0, -0.6], -0.6, 'sack'], ['girl', [0.8, 0.8], -0.6, 'dim', 0.7]); mother.forEach(person => person.face('side')); await arrive(CENTRE, '走到大路旁邊');
  await tell(22, 24, { '從北方而來': () => { riders.ride(fit(4, 8), 5); riders.dust(6); }, '拿弓和槍': 'clang', '像海浪匉訇': () => { play('rumble'); quake(0.24, 3); }, '手就發軟': () => { mother.forEach(person => person.face('bow')); play('breath'); } });
  await tell(25, 26, { '不要往田野去': 'low', '滾在灰中': () => { mother[0].face('sit'); stirDust(mother[0].p.x, 40, 2); play('wind'); }, '痛痛哭號': () => { weep(mother[0], 9); setMood('grief'); play('flute'); }, '忽然臨到': 'drum' }, { endHold: 3 }); await close();
}

async function refinedInVain() {
  // 鐵匠一直拉風箱，火燒得好熱，鉛都燒光了，裡面的髒東西還是分不開。他搖搖頭，把它倒掉：這塊銀子，不能用了
  land('ember', 'jordan', 'hold', { hill: 0.6, grass: 160, flowers: 0, trees: ['stump', 'acacia'] }); const furnace = thing('furnace', [1.8, 2.8], -1.6, { scale: fit(0.8, 1) }), flame = fire(at(1.8, 2.8), -1.3, 1.2, 0.9, 1), pump = thing('bellows:0', [0.4, 0.5], -0.8, { scale: 0.8, flip: true }), smith = folk(['mason', [-0.6, -1.4], -0.7, 'ash'])[0], prophet = role('耶利米', [3.6, 6], { pose: 'side', left: true }); void furnace; smith.face('smith'); let squeeze = 0; onUpdate(dt => { squeeze += dt; const pose = Math.floor(squeeze * 1.6) % 2; if (pose !== pump.pose) { pump.pose = pose; pump.setArt('bellows:' + pose); flame.k = pose ? 1.3 : 0.9; } }); await arrive(CENTRE, '走到煉銀子的火爐旁');
  await tell(27, 28, { '為高臺': () => { prophet.named(2.2); play('horn'); }, '試驗他們': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '是銅是鐵': 'clang' });
  await tell(29, 30, { '風箱吹火': () => { play('fire'); quake(0.06, 2); }, '終是徒然': () => { smith.face('glum'); play('breath'); glint(at(1.8, 2.8), 2.2, -1, '#8c8c98', 20); }, '被棄的銀渣': () => { const dross = thing('potsherd', [0.8, 1.2], -0.3, { scale: 0.7, hidden: true }); dross.mat.color.set('#a0a4b0'); dross.show(0.6, 'thud'); skyTo('night', 4, { stars: 1.2 }); play('low'); scrollLine(6); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theShadowsLengthen, beWarnedJerusalem, gleanTheVine, askForTheAncientPaths, horsemenFromTheNorth, refinedInVain];
