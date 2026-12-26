// 耶利米書第三章：停止的甘霖；兩個姊妹；向北方宣告；合我心的牧者；高處的哭聲
import { Actor, bg, glint, later, lerp, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { holyMount } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { way } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { inHands } from './land.js';
import { grazing } from './ashheap.js';

async function theRainHasStopped() {
  // 很久沒有下雨了，地裂成一塊一塊。有一扇門一直開著，屋裡點著燈，等一個走掉的人。上帝說：你還是可以回來呀
  land('scorch', 'judea', 'dust', { hill: 1.4, grass: 90, flowers: 0, trees: ['stump', 'acacia'] }); const house = new Actor('house:1', at(2.6, 4.2), -2.8, { scale: fit(0.76, 0.9) }), lamp = lampOn([1.2, 1.8], -1.4, { lit: true, main: false }), wanderer = folk(['woman', [-1, -2.6], -0.6, 'dim'])[0], prophet = role('耶利米', [0.2, -0.2], { pose: 'side', left: true }); void house; void lamp; wanderer.face('side', true); await arrive(CENTRE, '走到一扇開著的門前');
  await tell(1, 2, { '妻離他而去': () => { wanderer.sp = 0.8; bg(walkTo(wanderer, at(-1.6, -4), -0.6, true)); play('step'); }, '還可以歸向我': () => { lamp.light?.(); glint(at(1.2, 1.8), 2.8, -1, '#ffe2a0', 40); play('light'); heart(prophet, { power: 1 }).beat(); }, '舉目觀看': () => { prophet.face('up'); play('wind'); }, '坐在道旁': () => { wanderer.face('sit'); play('low'); } });
  await tell(3, 5, { '甘霖停止': () => { wind(40, 18); setMood('silent'); play('wind'); }, '春': 'breath', '我父啊': () => { wanderer.face('up'); play('flute'); }, '永遠懷怒': () => { heaven(CENTRE, { rest: 0.4 }).pulse(4); play('light'); }, '又行壞事': () => { wanderer.face('glum'); play('low'); } }, { endHold: 2.8 }); await close();
}

async function twoSisters() {
  // 有兩個姊妹。姊姊叫以色列，她走遠了，再也沒有回來。妹妹叫猶大，她全都看見了，卻也跟著走了同樣的路
  land('dusk', 'ephraimhills', 'grief', { hill: 1.6, grass: 380, flowers: 0.1, trees: ['oak', 'olive'] }); const elder = folk(['shulammite', [1.6, 2.4], -0.7, 'plum'])[0], younger = folk(['maid', [-0.4, -1.2], -0.6, 'rose'])[0], king = role('約西亞', [3.2, 5.6], { pose: 'side', left: true, z: -1.4 }), paper = thing('sealedletter', [2.4, 3.8], -0.4, { scale: 0.6, y: 2.6, hidden: true }); elder.face('side'); younger.face('side'); await arrive(CENTRE, '走到兩個姊妹旁邊');
  await tell(6, 7, { '約西亞王在位': () => { king.named(2.4); play('horn'); }, '背道的以色列': () => { callOut(elder, '以色列', 2.6); play('low'); }, '她必歸向我': () => { heaven(elder.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '卻不歸向我': () => { elder.sp = 1; bg(walkTo(elder, at(4.6, 8), -1)); play('step'); }, '妹妹猶大': () => { callOut(younger, '猶大', 2.6); play('chime'); } });
  await tell(8, 10, { '給她休書': () => { paper.show(0.8, 'breath'); later(2, () => { paper.to(elder.p.x, 1.6, 1.6); }); play('flute'); }, '還不懼怕': () => { younger.sp = 0.9; bg(walkTo(younger, at(1.4, 2.4), -0.6)); play('step'); }, '和石頭木頭': () => { thing('woodidol:2', [4, 6.8], -2.4, { scale: 0.6, hidden: true }).show(0.8, 'thud'); }, '地就被玷污': 'low', '不過是假意': () => { younger.face('pray'); glint(younger.p.x, 1.8, 0, '#8878a0', 16); play('breath'); } }, { endHold: 2.8 }); await close();
}

async function proclaimToTheNorth() {
  // 耶利米站在山頂，對著北邊很遠、很遠的地方大聲喊：回來吧！我不會一直生氣。聲音飛過一座一座的山
  land('gold', 'highland', 'hold', { hill: 2, grass: 420, flowers: 0.2, trees: ['oak', 'pine'] }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'side' }), far = exiles([[3.6, 6.6], [4.3, 7.8], [5, 9]], { z: -3.4 }), path = way((t, bend) => [lerp(at(0.4, 0.2), at(10, 17), t), lerp(-0.6, -5, t) + Math.sin(t * 6) * 0.5 * bend], { wide: 1.1 }); far.forEach(person => person.face('up')); await arrive(CENTRE, '走上向北的山頂');
  await tell(11, 11, { '還顯為義': 'low' });
  await tell(12, 13, { '向北方宣告': () => { prophet.named(2.4); play('horn'); }, '回來吧': () => { words(prophet, far[1], 'kind', { count: 40, seconds: 2.6, high: 2 }); play('light'); bg(path.lit(1, 4)); }, '我是慈愛的': () => { heaven(at(2, 3.4), { rest: 0.5 }).pulse(6); far.comfort('side'); play('harp'); }, '承認你的罪孽': () => { far.forEach(person => person.face('pray')); play('flute'); }, '沒有聽從': 'breath' }, { endHold: 3.2 }); await close();
}

async function shepherdsAfterMyHeart() {
  // 從這座城找到一個，從那一家找到兩個，上帝把他們一個一個帶回錫安。好的牧人在路口等著，帶他們去吃草、喝水
  land('morning', 'pasture', 'psalm', { hill: 1.4, grass: 520, flowers: 0.6, trees: ['olive', 'fig'] }); const hill = holyMount([2.8, 5.2], -9, { scale: fit(0.72, 0.9) }), shepherd = role('牧童大衛', [0.6, 0.6], { pose: 'side', left: true, garb: 'moss' }), flock = grazing(['sheep', 'sheepb', 'goat'], [[at(1.8, 2.8), -1], [at(2.7, 4.2), -1.4], [at(3.5, 5.8), -0.9]]); inHands(shepherd, 'crutch', { scale: 0.6 }); void flock; await arrive(CENTRE, '走到青草地上');
  const comers = folk(['father', [-7, -13], -0.7, 'clay'], ['mother', [-8, -15], -0.8, 'teal'], ['youth', [-9, -17], -0.6, 'ochre']);
  await tell(14, 15, { '背道的兒女': () => { hill.shine(2, 0.7); play('light'); }, '從一城取一人': () => { comers[0].sp = 2.4; bg(walkTo(comers[0], at(-0.4, -1))); play('step'); }, '從一族取兩人': () => { comers.slice(1).forEach((person, index) => { person.sp = 2.6; bg(walkTo(person, at(-1.2 - index * 0.7, -2.6 - index * 1.4))); }); play('step'); }, '合我心的牧者': () => { heart(shepherd, { power: 1.3 }).beat(); play('heart'); }, '以知識和智慧': 'chime' });
  await tell(16, 18, { '生養眾多': () => { folk(['boy', [-0.1, 0], -0.2, 'sky', 0.7], ['girl', [1.2, 1.6], -0.3, 'sun', 0.68]).forEach(person => person.face('down')); play('pop'); }, '不再提說': 'breath', '耶和華的寶座': () => { hill.shine(3, 1); play('horn'); skyTo('glory', 3); }, '萬國必到': () => { passAcross([['cushite', 'sun'], ['egypt', 'linen'], ['merchant', 'plum'], ['envoy', 'coloured']], { speed: 2.2, gap: 1, z: -3 }); play('drum'); }, '一同來到': () => { comers.forEach(person => { person.face('up'); heart(person, { power: 1 }).beat(); }); play('harp'); } }, { endHold: 3 }); await close();
}

async function weepingOnTheHeights() {
  // 光光的山頂上，傳來哭的聲音。走錯路的孩子，坐在地上哭。上帝說：回來吧，我要醫治你們。他們說：看，我們來了
  land('mist', 'ridge', 'grief', { hill: 1.6, grass: 200, flowers: 0, trees: ['stump', 'stump'] }); const children = folk(['youth', [0.8, 1], -0.6, 'dim'], ['maid', [1.7, 2.6], -0.7, 'dim'], ['man', [2.6, 4.2], -0.6, 'dim'], ['boy', [0.1, -0.4], -0.5, 'dim', 0.74]), garbs = ['moss', 'rose', 'ochre', 'sky'], light = heaven(at(1.2, 1.8), { rest: 0.4 }); children.forEach((person, index) => person.face(index % 2 ? 'sit' : 'glum')); await arrive(CENTRE, '走上有哭聲的山頂');
  await tell(19, 20, { '安置在兒女之中': () => { light.pulse(4); play('light'); }, '稱我為父': () => { children[3].face('up'); play('heart'); }, '離開她丈夫': 'low' });
  await tell(21, 22, { '聽見人聲': () => { children.forEach(person => weep(person, 5)); play('flute'); }, '走彎曲之道': 'breath', '回來吧': () => { light.pulse(6); play('light'); children.forEach(person => person.face('up')); }, '醫治你們背道的病': () => { children.forEach((person, index) => later(index * 0.5, () => { person.garb = garbs[index]; heart(person, { power: 1.1 }).beat(); play('chime'); })); skyTo('dawn', 4); }, '來到你這裡': () => { children.forEach(person => { person.sp = 1; person.face('pray'); }); play('harp'); } });
  await tell(23, 25, { '真是枉然的': 'wind', '以色列得救': () => { play('horn'); }, '將我們列祖': 'low', '在羞恥中躺臥': () => { children.forEach(person => person.face('bow')); play('flute'); }, '得罪耶和華': () => { light.pulse(4); play('light'); scrollLine(3); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theRainHasStopped, twoSisters, proclaimToTheNorth, shepherdsAfterMyHeart, weepingOnTheHeights];
