// 耶利米書第四章：開墾荒地；密林的獅子；一陣熱風；我心疼痛；天也無光；撇下的城
import { Actor, Beast, bg, glint, later, play, setMood, tween, wind } from './kit.js';
import { northRiders, prowler, scrollLine } from './jeremiahstage.js';
import { signalFlag } from './isaiahstage.js';
import { desolateCity } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { walkTo, weep } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { blaze, blowHorn, farLights, lightAt, quake } from './battle.js';

async function breakUpYourFallowGround() {
  // 地好久沒有翻了，又硬又乾，長滿了刺。種子掉在刺裡面，活不了。農夫套上牛，一條一條地重新犁開
  land('morning', 'fields', 'land', { hill: 0.9, grass: 260, flowers: 0.1, trees: ['olive', 'fig'] }); const ground = furrows(at(1.6, 2.4), { rows: 4, wide: fit(7, 13), z0: -3.4, gap: 0.8 }), thorns = [[-0.8, -2.4], [3.4, 6.2], [0.6, 0.2]].map(spot => thing('thornbush', spot, -1.6, { scale: 0.6 })), farmer = folk(['father', [0.4, 0.4], -0.7, 'clay'])[0], ox = new Beast('ox', at(1.7, 2.4), -0.8, { s: 0.86 }); farmer.face('side'); void ground; await arrive(CENTRE, '走到一片荒地');
  await tell(1, 2, { '回來歸向我': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '可憎的偶像': () => { const idol = thing('idol', [-1.4, -3.8], -0.8, { scale: 0.6 }); later(0.8, () => { idol.tip(1.5, 0.4); play('thud'); }); }, '稱自己為有福': () => { heart(farmer, { power: 1.1 }).beat(); play('harp'); } });
  await tell(3, 4, { '開墾你們的荒地': () => { farmer.sp = 1; ox.sp = 1; bg(walkTo(farmer, at(2, 4), -0.7)); bg(ox.go(at(3.4, 6), -0.8)); play('dig'); stirDust(at(1.6, 2.4), 30, 5); }, '撒種在荊棘中': () => { thorns.forEach((bush, index) => later(index * 0.4, () => { bush.hide(0.8); play('crack'); })); }, '心裡的污穢': () => { farmer.face('pray'); play('breath'); }, '如火著起': () => { bg(blaze([[at(-2.2, -5.4), -2, undefined, 0.7]]).to?.(0.8, 1)); play('fire'); skyTo('dust', 3); } }, { endHold: 2.8 }); await close();
}

async function aLionFromTheThicket() {
  // 吹角！快跑進城裡去！錫安的山上插起一面大旗。黑黑的樹林裡，一隻獅子站起來了，正往這裡走
  land('storm', 'ridge', 'war', { hill: 1.4, grass: 300, flowers: 0, trees: ['oak', 'pine', 'oak'] }); const flag = signalFlag([-0.6, -1.6], -2.2, { hidden: true }), watchman = folk(['gatekeeper', [0.4, 0.4], -0.7, 'ochre'])[0], runners = folk(['mother', [7, 12], -0.8, 'teal'], ['boy', [7.6, 13.2], -0.6, 'sky', 0.72], ['elder', [8.4, 14.6], -0.9, 'wool']); await arrive(CENTRE, '走到吹角的人旁邊');
  await tell(5, 6, { '國中吹角': () => { blowHorn(watchman); }, '你們當聚集': () => { runners.forEach(person => { person.sp = 3.2; bg(walkTo(person, person.p.x - fit(6, 10), person.p.z, true)); }); play('step'); }, '豎立大旗': () => { flag.raise?.(); play('rise'); }, '從北方來到': 'rumble' });
  await tell(7, 8, { '從密林中上來': () => { prowler('lion', [7.6, 14], [3.6, 6], { z: -3, seconds: 4, s: 1 }); quake(0.2); }, '無人居住': 'wind', '腰束麻布': () => { runners.forEach(person => { person.garb = 'sack'; person.face('glum'); }); play('flute'); } });
  await tell(9, 10, { '先知都要詫異': () => { runners[2].face('up'); play('low'); }, '哀哉': () => { const prophet = role('耶利米', [1.4, 2], { pose: 'pray', z: -0.4, hidden: true }); prophet.appear(0.8); weep(prophet, 6); play('flute'); }, '必得平安': 'chime', '刀劍害及': 'clang' }, { endHold: 2.8 }); await close();
}

async function aScorchingWind() {
  // 沙漠那邊吹來一陣好熱、好熱的風，不是吹麥殼的那種微風。雲裡面好像有車子、有馬。但城的人看見了，趕快點火報信
  land('scorch', 'steppe', 'war', { hill: 0.7, grass: 120, flowers: 0, trees: ['stump', 'acacia'] }); const prophet = role('耶利米', [-0.6, -1.6], { pose: 'side' }), city = farTown(at(3.4, 6.4), -7, { scale: fit(0.54, 0.7), wings: fit(1, 2), seed: 41 }), riders = northRiders(fit(4, 9), { spot: [6, 12], z: -9 }); void city; await arrive(CENTRE, '走進熱風裡');
  await tell(11, 13, { '有一陣熱風': () => { wind(120, 24); play('wind'); prophet.face('bow'); }, '更大的風': () => { wind(160, 28); play('wind'); quake(0.14, 3); }, '必如雲上來': () => { skyTo('storm', 3); play('thunder'); }, '他的戰車': () => { riders.ride(fit(5, 10), 4); riders.dust(5); }, '我們有禍了': 'low' });
  await tell(14, 15, { '洗去心中的惡': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); prophet.face('up'); play('light'); }, '從但傳揚': () => { const lights = farLights(12); [0, 1, 2, 3].forEach(index => later(index * 0.7, () => { lightAt(lights, at(5 - index * 2.4, 11 - index * 5), -11 + index * 1.4, { size: 3.4, lift: 2.4, colour: '#ff9040' }); play('fire'); })); } });
  await tell(16, 18, { '大聲吶喊': () => { play('horn'); quake(0.18); }, '看守田園的': 'step', '害及你心': () => { heart(prophet, { power: 1.2, colour: 'gold' }).beat(); play('heart'); prophet.face('glum'); } }, { endHold: 2.8 }); await close();
}

async function mySoulIsInAnguish() {
  // 我的心好痛，好痛！耶利米抱著胸口，一句話也忍不住。他聽見角聲了，看見帳棚一下子就倒了。他不是在罵人，他在替他們哭
  land('dusk', 'upland', 'grief', { hill: 1.2, grass: 340, flowers: 0, trees: ['olive', 'olive'] }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'glum' }), tents = [[2.4, 4], [3.6, 6.4]].map(([phone, wide], index) => new Actor('tent:' + (1 + index), at(phone, wide), -2.4 - index * 0.5, { scale: fit(0.62, 0.8) })), flag = signalFlag([-2.4, -6], -3.4, { scale: fit(0.5, 0.6) }), pain = heart(prophet, { power: 1.2 }); void flag; await arrive(CENTRE, '走到耶利米身邊');
  await tell(19, 20, { '我的肺腑啊': () => { prophet.named(2.2); prophet.face('bow'); pain.beat(); play('heart'); }, '我心疼痛': () => { pain.beat(); weep(prophet, 10); play('heart'); }, '聽見角聲': 'horn', '連絡不絕': 'drum', '忽然毀壞': () => { tents.forEach((tent, index) => later(index * 0.6, () => { bg(tween(1, t => { tent.mesh.scale.y = 1 - t * 0.82; })); stirDust(tent.p.x, 24, 3); play('crash'); })); } });
  await tell(21, 22, { '要到幾時呢': () => { prophet.face('up'); play('breath'); }, '愚昧無知的兒女': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '沒有知識行善': 'flute' }, { endHold: 3 }); await close();
}

async function theHeavensHadNoLight() {
  // 他看大地：空空的，什麼形狀都沒有。看天空：沒有光。看高山：都在發抖。找人：一個也沒有。連小鳥都飛走了。好像世界要倒回還沒有開始的那一天
  land('ash', 'burnt', 'silent', { hill: 1.8, grass: 80, flowers: 0, trees: ['stump', 'stump'] }); const prophet = role('耶利米', [0, -0.8], { pose: 'side' }), trees = [[1.8, 3], [3.2, 5.8]].map(([phone, wide]) => new Actor('drybush', at(phone, wide), -1.6, { scale: 0.8 })); void trees; await arrive(CENTRE, '走進空空的地');
  await tell(23, 25, { '空虛混沌': () => { prophet.face('down'); play('low'); }, '天也無光': () => { prophet.face('up'); skyTo('deepnight', 3, { stars: 0 }); play('breath'); }, '盡都震動': () => { quake(0.3, 3); }, '搖來搖去': 'rumble', '無人': () => { prophet.face('side'); play('wind'); }, '飛鳥也都躲避': () => { [0, 1, 2, 3].forEach(index => later(index * 0.2, () => birdFlight([at(1 + index, 1 + index * 2), 3 + index * 0.4, -3], [at(-6, -12), 9 + index, -8], { seconds: 4, scale: 0.7 }))); play('bird'); } });
  await tell(26, 28, { '肥田變為荒地': () => { stirDust(CENTRE, 60, 16); play('wind'); }, '都被拆毀': 'crash', '卻不毀滅淨盡': () => { const sprout = thing('rootsprout:0', [1, 1.4], -0.6, { scale: 0.6, hidden: true }); sprout.show(1.4, 'chime'); heaven(sprout.p.x, { rest: 0.5 }).pulse(5); prophet.face('side'); }, '地要悲哀': 'flute', '必不後悔': 'thunder' }, { endHold: 3 }); await close();
}

async function citiesLeftBehind() {
  // 聽見馬蹄的聲音，全城的人都跑光了，躲進樹林，爬上大石頭。城裡只剩一個穿紅衣服的女人，還在對著鏡子戴金耳環
  desolateCity('dusk', 'salem', { mood: 'grief', grass: 260, seed: 2 }); const lady = folk(['princess', [1.2, 1.6], -0.7, 'crimson'])[0], jewels = thing('jewelbag', [2, 3], -0.5, { scale: 0.6 }); lady.face('side'); void jewels; const people3 = folk(['man', [-0.4, -1], -1.4, 'dim'], ['mother', [0.4, 0.2], -1.6, 'dim'], ['youth', [2.8, 4.6], -1.5, 'dim']); await arrive(CENTRE, '走進沒有人的城');
  await tell(29, 30, { '響聲就都逃跑': () => { people3.forEach((person, index) => { person.sp = 3.6; bg(walkTo(person, at(-9, -17), person.p.z - index * 0.3, true)); }); play('step'); play('rumble'); }, '無人住在其中': 'wind', '朱紅衣服': () => { lady.face('down'); glint(lady.p.x, 1.8, 0, '#fff0a0', 26); play('chime'); }, '是枉然的': () => { lady.face('glum'); play('low'); } });
  await tell(31, 31, { '婦人產難': () => { lady.garb = 'dim'; lady.face('sit'); play('breath'); }, '挓挲手': () => { lady.face('pray'); play('flute'); }, '我的心發昏了': () => { skyTo('night', 4, { stars: 1.2 }); setMood('silent'); scrollLine(4); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [breakUpYourFallowGround, aLionFromTheThicket, aScorchingWind, mySoulIsInAnguish, theHeavensHadNoLight, citiesLeftBehind];
