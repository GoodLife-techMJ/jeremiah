// 耶利米書第五章：街上找人；葡萄園的枝子；話如火；遠方的民；沙作界限；滿籠的雀鳥
import { Actor, Beast, G, bg, later, onUpdate, petals, play, setMood, wind } from './kit.js';
import { prowler, scrollLine } from './jeremiahstage.js';
import { arcOfLight } from './isaiahstage.js';
import { hoard } from './undersun.js';
import { CENTRE, at, collapse, fit, folk, heart, land, market, role, sparks, thing, words } from './proverbstage.js';
import { way } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { growingVine } from './psalmstories.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { wheatRows } from './land.js';
import { cheer, rainfall } from './kingdom.js';
import { bolt, lampFor } from './citadel.js';
import { greatSea } from './wonders.js';
import { army, quake } from './battle.js';

async function searchTheStreets() {
  // 提著燈，在耶路撒冷的大街小巷跑來跑去，看看有沒有一個人，說真話、做公平的事。只要有一個，上帝就要赦免全城。他先去問窮人，又去問有錢的人
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'city', spacing: 5.4 }); const prophet = role('耶利米', [-1, -2.6], { pose: 'side' }), poor = folk(['man', [0.4, 0.4], -0.8, 'dim'], ['widow', [1.2, 1.8], -0.9, 'dim']), great = folk(['prince', [2.5, 4.2], -0.8, 'purple'], ['wealthy', [3.4, 5.8], -0.9, 'crimson']); lampFor(prophet, { strength: 1.1 }); poor.forEach(person => person.face('side')); great.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進耶路撒冷的街上');
  await tell(1, 2, { '跑來跑去': () => { prophet.named(2.2); prophet.sp = 2.6; bg((async () => { await walkTo(prophet, at(-0.2, -0.8)); prophet.face('up'); })()); play('step'); }, '在寬闊處尋找': () => { poor.forEach((person, index) => later(index * 0.4, () => person.face('down'))); }, '就赦免這城': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '實在是假的': 'low' });
  await tell(3, 4, { '看顧誠實': 'chime', '剛硬過於磐石': () => { poor.forEach(person => person.face('up')); play('thud'); }, '實在是貧窮的': () => { prophet.face('glum'); play('breath'); } });
  await tell(5, 6, { '去見尊大的人': () => { prophet.sp = 2; bg(walkTo(prophet, at(1.8, 3), -0.7)); play('step'); }, '將軛折斷': () => { const yoke = thing('woodyoke:0', [2.9, 5], -0.3, { scale: 0.7, y: 2.4 }); later(0.6, () => { yoke.setArt('woodyoke:1'); play('crack'); later(1.4, () => yoke.hide(0.8)); }); }, '林中的獅子': () => { prowler('lion', [7, 13], [4.4, 7.6], { z: -2.2 }); }, '晚上': () => { skyTo('night', 3, { stars: 1 }); prowler('wolf', [-7, -14], [-3.4, -7.6], { z: -2.2, sound: 'low' }); }, '豹子要在城外': 'rumble' }, { endHold: 2.8 }); await close();
}

async function onlyItsBranches() {
  // 他們吃得飽飽的，像養肥的馬，到處亂跑。上帝叫人去拆葡萄園的牆，可是又說：不要全部拆光，只把壞枝子剪掉
  land('gold', 'vineland', 'hold', { hill: 1, grass: 440, flowers: 0.1, trees: ['olive', 'fig'] }); const hedge = thing('thornhedge', [2.4, 3.8], -2.4, { scale: fit(0.8, 1) }), vines = [[-1.4, -3.6], [0.6, 0.4], [2.8, 4.8]].map(([phone, wide]) => growingVine(at(phone, wide), -1.8, { scale: fit(0.5, 0.7), stage: 3 })), pruner = folk(['cutter', [1.6, 2.4], -0.6, 'moss'])[0]; void hedge; void vines; pruner.face('side', true); await arrive(CENTRE, '走進葡萄園');
  await tell(7, 9, { '我怎能赦免你': () => { heaven(CENTRE, { rest: 0.4 }).pulse(4); play('light'); }, '我使他們飽足': 'pop', '餵飽的馬': () => { [0, 1].forEach(index => { const horse = new Beast('horse', at(-8 - index * 1.4, -15 - index * 2.4), -3.2 - index * 0.6, { s: 0.8 }); horse.sp = 5; bg(horse.go(at(11, 19), horse.p.z)); }); play('rumble'); }, '因這些事討罪': 'thunder' });
  await tell(10, 11, { '施行毀壞': () => { bg(hedge.tip(0.1, 0.4)); collapse(hedge, 1.2); }, '不可毀壞淨盡': () => { heart(pruner, { power: 1 }).beat(); play('harp'); }, '除掉她的枝子': () => { pruner.face('dig', true); play('crack'); petals(20, at(0.8, 1), 5, ['#5c7c34', '#88ac4c']); }, '行詭詐攻擊我': 'low' }, { endHold: 2.8 }); await close();
}

async function wordsLikeFire() {
  // 大家笑著說：不會啦，災禍不會來的，先知說的話只是一陣風。上帝對耶利米說：我要讓我的話在你的嘴裡像火一樣
  land('dusk', 'salem', 'hold', { hill: 1, grass: 340, flowers: 0, trees: ['olive', 'olive'] }); const prophet = role('耶利米', [-0.8, -2], { pose: 'side' }), crowd = folk(['man', [1, 1.4], -0.8, 'ochre'], ['scoffer', [1.9, 2.9], -0.9, 'plum'], ['prophetb', [2.8, 4.5], -0.8, 'saffron'], ['youth', [3.6, 6], -1, 'moss']); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到吵鬧的人群旁邊');
  await tell(12, 13, { '災禍必不臨到': () => { cheer(crowd, at(2.4, 3.6), { flowers: 0 }); play('flute'); }, '刀劍和饑荒': 'breath', '必成為風': () => { words(crowd[2], prophet, 'false', { count: 20 }); wind(60, 18); play('wind'); } });
  await tell(14, 14, { '在你口中為火': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(5); prophet.face('up'); arcOfLight([prophet.p.x + 1.4, 7, -0.6], [prophet.p.x + 0.1, 1.9, -0.3], { high: 0.5, colour: '#ff9838' }); play('fire'); }, '使他們為柴': () => { for (let i = 0; i < 40; i++) later(i * 0.04, () => sparks().emit({ x: prophet.p.x + 0.4, y: 1.8, z: 0, vx: 1.6 + Math.random() * 2.4, vy: 0.3 + Math.random() * 0.8, life: 1.4, size: 0.12, color: ['#ffb040', '#ff7a24', '#fff0a0'][i % 3], bright: 2 })); play('fire'); }, '燒滅': () => { crowd.forEach(person => { person.sp = 2; bg(walkTo(person, person.p.x + fit(0.6, 1.2), person.p.z)); person.rest = ['glum', true]; }); play('crackle'); } }, { endHold: 3 }); await close();
}

async function aNationFromFar() {
  // 有一個很老、很強的國家，要從遠遠的地方來。他們說的話，你一句也聽不懂。你種的麥子、養的牛羊，他們都要吃光
  land('dust', 'wheat', 'war', { hill: 0.8, grass: 300, flowers: 0, trees: ['fig', 'olive'] }); const rows = wheatRows(at(-3, -8), at(5, 11), { z: -3, rows: 2 }), host = army('babylon', fit(4, 7), at(6, 11), { faceLeft: true, spacing: fit(0.95, 1.1), z: -1 }), farmer = folk(['father', [-0.6, -1.4], -0.7, 'clay'], ['boy', [-1.4, -2.8], -0.6, 'sky', 0.72]); void rows; farmer.forEach(person => person.face('side')); await arrive(CENTRE, '走到麥田旁邊');
  await tell(15, 17, { '從遠方來攻擊你': () => { host.forEach(person => { person.sp = 1.5; bg(walkTo(person, person.p.x - fit(3.4, 7), person.p.z, true)); }); play('step'); play('horn'); }, '言語你不曉得': () => { words(host[0], farmer[0], 'harsh', { count: 24 }); play('low'); }, '敞開的墳墓': 'drum', '吃盡你的莊稼': () => { wind(40, 16); play('wind'); }, '吃盡你的葡萄': () => { farmer.forEach(person => person.face('glum')); play('low'); }, '堅固城': () => { quake(0.2); play('crash'); } });
  await tell(18, 19, { '毀滅淨盡': () => { heaven(farmer[0].p.x, { rest: 0.4 }).pulse(5); play('light'); }, '為甚麼': () => { farmer[1].face('up'); play('breath'); }, '事奉外邦人': 'flute' }, { endHold: 2.8 }); await close();
}

async function theSandAndTheSea() {
  // 海浪好高、好大聲，衝過來，衝到沙灘上，就退回去了。上帝說：沙就是海的邊界，它一步也不能過來。海都聽話，人怎麼不聽呢
  greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'flood', near: 0.8 }); const prophet = role('耶利米', [0.2, -0.4], { pose: 'up', z: 0.2 }); const waves = [[-2.6, -6.4], [1, 1.6], [4, 9]].map(([phone, wide], index) => { const wave = new Actor('wavecrest:' + (1 + index), at(phone, wide), -4 - index * 0.3, { scale: fit(0.5, 0.66), sink: 0, y: -1.4, shadow: false }), own = index * 1.7; onUpdate(() => { const beat = Math.max(0, Math.sin(G.time * 0.9 + own)); wave.p.y = -1.6 + beat * 1.5; wave.p.z = -4 - index * 0.3 + beat * 1.4; }); return wave; }); void waves; await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(20, 21, { '有眼不看': 'low', '現在當聽這話': 'horn' });
  await tell(22, 23, { '不懼怕我呢': () => { bolt(at(3, 6)); play('thunder'); }, '用沙為海的界限': () => { bg(way((t, bend) => [at(-9, -16) + t * fit(18, 32), -0.6 + Math.sin(t * 8) * 0.12 * bend], { wide: 0.5 }).lit(1, 2)); play('chime'); }, '波浪雖然翻騰': () => { play('bigsplash'); quake(0.14, 2); }, '卻不能過去': () => { play('splash'); prophet.named(2); }, '叛我而去': 'wind' });
  await tell(24, 25, { '他按時賜雨': () => { rainfall().fall(0.4, 1); play('rain'); }, '收割的節令': () => { skyTo('harvest', 3); play('harp'); }, '不能得福': 'low' }, { endHold: 2.8 }); await close();
}

async function aCageFullOfBirds() {
  // 捕鳥的人躲在草叢裡。他的籠子裡擠滿了小鳥；有錢人的房子裡，也這樣塞滿了騙來的東西。門外站著一個沒有爸爸的孩子，沒有人幫他說話
  market('dusk', 'salem', 'hold', { stalls: [2, 0, 1], clear: 0 }); const cages = [[1.2, 1.6], [2.4, 3.8]].map(([phone, wide], index) => thing('birdcage', [phone, wide], -0.9 - index * 0.3, { scale: fit(0.62, 0.74) })), rich = folk(['wealthy', [3.4, 5.6], -0.8, 'purple'])[0], orphan = folk(['orphan', [-0.6, -1.6], -0.6, 'dim'], ['widow', [-1.4, -3], -0.8, 'dim']); void cages; rich.face('side', true); orphan.forEach(person => person.face('glum')); await arrive(CENTRE, '走到掛著鳥籠的攤子');
  await tell(26, 27, { '捕鳥的人': () => { const net = thing('huntnet:0', [0.2, 0], -0.4, { scale: 0.6, hidden: true }); net.show(0.6, 'pop'); }, '籠內怎樣': () => { play('bird'); cages.forEach(cage => { bg(cage.tip(0.06, 0.2).then(() => cage.tip(-0.06, 0.2)).then(() => cage.tip(0, 0.2))); }); }, '充滿詭詐': () => { rich.face('down'); hoard([4.2, 7], -1.2, { stage: 4 }); play('clang'); } });
  await tell(28, 29, { '不為孤兒伸冤': () => { orphan[0].face('up'); weep(orphan[0], 5); play('flute'); }, '為窮人辨屈': 'breath', '討罪呢': () => { play('thunder'); heaven(orphan[0].p.x, { rest: 0.4 }).pulse(5); } });
  await tell(30, 31, { '可驚駭': 'low', '先知說假預言': () => { const liar = folk(['prophetb', [8, 14], -0.6, 'saffron'])[0]; liar.sp = 2.6; bg(walkTo(liar, at(2, 2.8), -0.4, true).then(() => words(liar, rich, 'false', { count: 16 }))); }, '到了結局': () => { setMood('silent'); skyTo('night', 3, { stars: 1.4 }); play('breath'); scrollLine(5); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [searchTheStreets, onlyItsBranches, wordsLikeFire, aNationFromFar, theSandAndTheSea, aCageFullOfBirds];
