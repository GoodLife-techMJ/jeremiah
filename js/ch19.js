// 耶利米書第十九章：買一個瓦瓶；殺戮谷；打碎那瓶；站在殿的院中
import { bg, glint, later, play, setMood, wind } from './kit.js';
import { pottersHouse, scrollLine } from './jeremiahstage.js';
import { desolateCity } from './isaiahlands.js';
import { CENTRE, at, folk, land, pay, role, sparks, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { templeCourt } from './temple.js';
import { quake } from './battle.js';

async function buyAClayFlask() {
  // 上帝叫耶利米再去找窯匠。這一次，買一個已經燒得硬硬的瓶子。他帶著幾位長老，走出城門，往欣嫩子谷去
  const shop = pottersHouse({ mood: 'hold', clay: 3, wheel: [3, 5] }), potter = role('窯匠', [2, 3], { pose: 'side', left: true, z: -0.9 }), prophet = role('耶利米', [0.2, -0.4], { pose: 'side' }), flask = thing('clayflask:0', [1.2, 1.4], -0.4, { scale: 0.62, y: 1.5 }); void shop; await arrive(CENTRE, '走進窯匠的家');
  await tell(1, 1, { '窯匠的瓦瓶': () => { prophet.named(2.2); potter.named(2.2); glint(flask.p.x, 2.4, -0.2, '#ffe2a0', 26); play('chime'); later(0.6, () => { pay(prophet, potter, 3); flask.to(prophet.p.x + 0.3, 1.4, 1.2); }); }, '百姓中的長老': 'step' }, { endHold: 0.6 });
  const gate = await changeScene(() => { land('ash', 'ridge', 'grief', { hill: 2.2, grass: 80, flowers: 0, trees: ['stump', 'stump'] }); const speaker = role('耶利米', [0.6, 0.6], { pose: 'down' }), elders = folk(['elder', [1.9, 2.9], -0.8, 'wool'], ['judge', [2.7, 4.3], -1, 'azure'], ['priest', [3.5, 5.7], -0.8, 'linen']), jar = inHands(speaker, 'clayflask:0', { scale: 0.46 }); [[-2.6, -6.4], [4.6, 9]].forEach(spot => thing('potsherd', spot, -0.4, { scale: 0.6 })); elders.forEach(person => person.face('side', true)); standBy(CENTRE); return { speaker, elders, jar }; });
  await tell(2, 5, { '瓦片的意思': () => { glint(at(-2.6, -6.4), 1, -0.2, '#e8a070', 14); play('crack'); }, '都必耳鳴': () => { play('thunder'); quake(0.16); gate.elders.forEach(person => person.face('glum')); }, '別神燒香': 'low', '無辜人的血': () => { setMood('silent'); play('breath'); }, '不是我所吩咐的': () => { heaven(gate.speaker.p.x, { rest: 0.5 }).pulse(7); play('thunder'); weep(gate.speaker, 6); } }, { endHold: 2.8 }); await close();
}

async function theValleyOfSlaughter() {
  // 山谷裡一點聲音也沒有。上帝說：這裡會有一個新的名字，一個很傷心的名字。經過的人都會停下來，搖搖頭，說不出話
  desolateCity('dusk', 'burnt', { mood: 'grief', grass: 60, seed: 6 }); const passer = folk(['merchant', [-7, -13], -0.4, 'plum'])[0], prophet = role('耶利米', [1, 1.2], { pose: 'glum', garb: 'sack' }); await arrive(CENTRE, '走進安靜的山谷');
  await tell(6, 7, { '反倒稱為': () => { setMood('silent'); play('low'); }, '計謀落空': () => { wind(40, 16); play('wind'); }, '空中的飛鳥': () => { [0, 1, 2].forEach(index => later(index * 0.4, () => birdFlight([at(-6, -12), 8 + index * 0.5, -7], [at(8, 14), 7 + index * 0.5, -8], { seconds: 7, scale: 0.8 }))); } });
  await tell(8, 9, { '驚駭嗤笑': () => { passer.sp = 2; bg(walkTo(passer, at(-0.6, -1.6), -0.4).then(() => passer.face('glum'))); play('step'); }, '圍困窘迫': () => { skyTo('deepnight', 3, { stars: 0.4 }); play('low'); }, '自己兒女': () => { setMood('silent'); prophet.face('bow'); weep(prophet, 10); play('flute'); } }, { endHold: 3.4 }); await close();
}

async function breakTheFlask() {
  // 他高高舉起瓶子，用力摔在地上。啪！碎片飛得到處都是，再也拼不回去了。長老們一句話也說不出來
  land('storm', 'ridge', 'silent', { hill: 2.2, grass: 80, flowers: 0, trees: ['stump', 'stump'] }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'up' }), elders = folk(['elder', [2.2, 3.4], -0.8, 'wool'], ['judge', [3, 4.8], -1, 'azure'], ['priest', [3.8, 6.2], -0.8, 'linen']), flask = thing('clayflask:0', [0.7, 0.8], -0.2, { scale: 0.66, y: 2.5 }); elders.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到長老們旁邊');
  await tell(10, 11, { '打碎那瓶': () => { bg((async () => { await flask.to(flask.p.x + 0.2, 3.3, 0.7); await flask.to(flask.p.x + 0.5, 0.9, 0.28); flask.setArt('clayflask:1'); play('crash'); quake(0.26, 1.2); stirDust(flask.p.x, 30, 2.4); for (let i = 0; i < 26; i++) sparks().emit({ x: flask.p.x, y: 1.2, z: -0.1, vx: (Math.random() - 0.5) * 6, vy: 1.6 + Math.random() * 3, g: 8, life: 1.2, size: 0.12, color: ['#dc9c6c', '#b87048', '#8c4c30'][i % 3], bright: 1, solid: 1, floor: 0.8 }); elders.forEach(person => person.face('bow')); prophet.face('down'); })()); }, '不能再囫圇': () => { setMood('grief'); glint(flask.p.x, 1.2, 0, '#e8a070', 20); play('low'); }, '無處可葬': 'wind' });
  await tell(12, 13, { '與陀斐特一樣': () => { elders.forEach(person => person.face('glum')); play('drum'); }, '天上的萬象燒香': () => { skyTo('night', 3, { stars: 1.6 }); play('star'); }, '都必與陀斐特': 'thunder' }, { endHold: 3.2 }); await close();
}

async function inTheTempleCourt() {
  // 耶利米從山谷走回來，手上還有灰。他站在聖殿的院子裡，對所有的人，再說一次。殿的總管站在柱子後面，臉色很難看
  templeCourt(SKY.dusk, { stage: 4, centre: at(3.4, 6), pillars: true, mood: 'hold' }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'down', z: -0.8 }), listeners = folk(['father', [-1, -2.6], -0.5, 'clay'], ['mother', [2, 3], -0.6, 'teal'], ['man', [2.8, 4.4], -0.5, 'ochre']), overseer = role('巴施戶珥', [4.4, 7.6], { pose: 'side', left: true, z: -1.2 }); listeners.forEach((person, index) => person.face('side', index > 0)); await arrive(CENTRE, '走進聖殿的院子');
  await tell(14, 15, { '從陀斐特': () => { prophet.named(2.2); play('step'); }, '對眾人說': 'horn', '一切災禍臨到': () => { listeners.forEach(person => person.face('glum')); play('thunder'); }, '硬著頸項': () => { overseer.named(2.4); play('drum'); }, '不聽我的話': () => { prophet.face('glum'); play('breath'); scrollLine(19); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [buyAClayFlask, theValleyOfSlaughter, breakTheFlask, inTheTempleCourt];
