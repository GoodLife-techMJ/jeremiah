// 耶利米書第十六章：空空的家；兩扇門；為甚麼；打魚的人；苦難的避難所
import { bg, glint, later, petals, play, setMood, vanish } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing } from './proverbstage.js';
import { way } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { fishPass } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home, village } from './town.js';
import { rainfall } from './kingdom.js';
import { riverside } from './citadel.js';

async function anEmptyHouse() {
  // 別人家的窗戶裡，有媽媽、有孩子。耶利米的家裡，只有一張椅子。上帝說：你不要結婚，也不要生小孩，因為很難過的日子快要來了
  home({ hemiI: 0.72, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [at(2.4, 4)] }); const prophet = role('耶利米', [0.8, 1], { pose: 'sit', z: -0.8 }), stool = thing('emptychair', [2, 3], -1, { scale: fit(0.72, 0.84) }); void stool; await arrive(CENTRE, '走進只有一個人的家');
  await tell(1, 2, { '臨到我說': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); prophet.face('up'); play('light'); }, '不可娶妻': () => { prophet.named(2.2); prophet.face('glum'); play('flute'); } });
  await tell(3, 4, { '生養他們的父母': 'low', '無人哀哭': () => { setMood('silent'); play('wind'); }, '刀劍和饑荒': () => { weep(prophet, 7); play('flute'); }, '空中的飛鳥': 'breath' }, { endHold: 3 }); await close();
}

async function twoDoors() {
  // 一扇門裡在哭，是喪家；一扇門裡在笑，是喜宴。上帝說：這兩扇門，你都不要進去。他站在街上，聽見兩邊的聲音，慢慢地，都停了
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 6 }); const prophet = role('耶利米', [0.4, 0.4], { pose: 'side' }), mourners = folk(['widow', [-0.8, -2.4], -2, 'sack'], ['elder', [-1.6, -3.8], -2.1, 'dim']), couple = folk(['youth', [2.6, 4.2], -2, 'azure'], ['bride', [3.4, 5.6], -2.1, 'linen']); mourners.forEach(person => person.face('glum')); couple[0].face('side'); couple[1].face('side', true); lampOn([4.2, 7], -2, { lit: true, main: false }); await arrive(CENTRE, '走到兩扇門中間');
  await tell(5, 7, { '不要進入喪家': () => { prophet.face('side', true); weep(mourners[0], 8); play('flute'); }, '慈愛、憐憫': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '不為他們擘餅': () => { thing('bread', [-1.2, -3.2], -1.6, { scale: 0.4, y: 1.2, hidden: true }).show(0.8, 'breath'); }, '一杯酒安慰': 'low' });
  await tell(8, 9, { '宴樂的家': () => { prophet.face('side'); setMood('city'); petals(20, at(3, 5), 4); tune([0, 4, 7, 9, 7, 4], 0.22); }, '新郎和新婦': () => { couple.forEach(person => heart(person, { power: 0.8 }).beat()); play('harp'); }, '從這地方止息': () => { setMood('silent'); couple.forEach(person => person.leave?.(1.4) || bg(vanish(person, 1.4))); mourners.forEach(person => bg(vanish(person, 1.4))); skyTo('night', 3, { stars: 1 }); play('breath'); } }, { endHold: 3.2 }); await close();
}

async function whyAllThis() {
  // 大家問：我們做錯了什麼？上帝說：你們的祖先離開我，你們比他們走得更遠。一條長長的隊伍，走向一個誰也沒去過的地方
  land('dust', 'judea', 'grief', { hill: 1.4, grass: 160, flowers: 0, trees: ['stump', 'olive'] }); const askers = folk(['man', [1.2, 1.8], -0.6, 'ochre'], ['woman', [2, 3.2], -0.7, 'plum'], ['youth', [2.8, 4.6], -0.6, 'moss']), prophet = role('耶利米', [-0.4, -1.2], { pose: 'side' }); askers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到問問題的人那裡');
  await tell(10, 11, { '為甚麼說': () => { askers[0].face('up'); play('breath'); }, '甚麼罪孽呢': () => { askers.forEach(person => person.face('up')); play('low'); }, '離棄我': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); } });
  await tell(12, 13, { '頑梗的惡心': () => { askers.forEach(person => person.face('side')); play('thud'); }, '從這地趕出': () => { askers.forEach((person, index) => { person.garb = 'dim'; person.sp = 1.2; later(index * 0.4, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); }, '素不認識的地': () => { skyTo('dusk', 4); play('flute'); }, '必不向你們施恩': 'low' }, { endHold: 3 }); await close();
}

async function manyFishermen() {
  // 有一天，人們會說一個新的故事：上帝把我們從北方帶回來了！他要叫好多打魚的人，把以色列人一個一個撈上來；叫打獵的人，從每一座山、每一個石縫裡，把他們找出來
  riverside({ ...SKY.dawn }, { mood: 'life', wide: 12, near: 1.6, place: 'lakes', reeds: 12, grass: 420 }); const boat = thing('boat', [2.6, 4.4], -3.6, { scale: fit(0.7, 0.86), y: 0.4 }), fishers = folk(['sailor', [0.6, 0.6], -0.6, 'teal'], ['youth', [1.5, 2.2], -0.7, 'moss']), net = thing('fishnet', [1.1, 1.4], 0.1, { scale: 0.34, hidden: true }); void boat; fishers.forEach(person => person.face('side')); await arrive(CENTRE, '走到清晨的湖邊');
  await tell(14, 15, { '日子將到': () => { play('horn'); skyTo('morning', 4); }, '從埃及地上來': 'step', '從北方之地': () => { way((t, bend) => [at(9, 16) - t * fit(18, 32), 0.6 + Math.sin(t * 5) * 0.2 * bend], { wide: 1 }).lit(1, 3); play('light'); }, '再入我從前': 'harp' });
  await tell(16, 18, { '打魚的': () => { net.show(0.8, 'splash'); fishers.forEach(person => person.face('dig')); fishPass(at(-6, -11), at(8, 14), { seconds: 6 }); }, '打獵的': () => { const hunter = folk(['nimrod', [-7, -13], -0.9, 'moss'])[0]; hunter.sp = 3; bg(walkTo(hunter, at(-0.8, -2.2), -0.9)); play('step'); }, '不能在我面前遮掩': () => { heaven(CENTRE, { rest: 0.5 }).pulse(6); play('light'); }, '加倍報應': 'thunder' }, { endHold: 2.8 }); await close();
}

async function myRefugeInTrouble() {
  // 上帝啊，祢是我的力量，是我躲雨的地方。以後，全世界的人都會來，說：我們拿的那些都是假的。原來人做出來的，不是神
  land('storm', 'twomountains', 'hold', { hill: 2, grass: 320, flowers: 0, trees: ['pine', 'olive'] }); const tower = thing('strongtower', [1.8, 3], -3, { scale: fit(0.68, 0.84) }), prophet = role('耶利米', [0, -0.8], { pose: 'side' }), shower = rainfall(); shower.fall(0.6, 1); await arrive(CENTRE, '走到暴風雨中的高臺');
  await tell(19, 19, { '我的保障': () => { prophet.sp = 1.6; bg(walkTo(prophet, at(1.8, 3), -1)); glint(tower.p.x, 4, -2.6, '#ffe2a0', 40); play('light'); }, '避難所': () => { shower.fall(0.1, 3); heart(prophet, { power: 1.4 }).beat(); play('harp'); }, '從地極來到': () => { const comers = folk(['cushite', [-7, -13], -0.6, 'sun'], ['envoy', [-8, -14.6], -0.8, 'coloured'], ['merchant', [-9, -16.4], -0.6, 'plum']); comers.forEach((person, index) => { person.sp = 3; later(index * 0.3, () => bg(walkTo(person, at(0.2 - index * 0.8, -0.2 - index * 1.4), person.p.z))); }); play('step'); }, '虛空無益之物': () => { [0, 1, 2].forEach(index => later(index * 0.3, () => { const idol = thing('idol', [-0.4 + index * 0.9, -1.2 + index * 1.5], 0.1, { scale: 0.4, y: 2.4 }); bg(idol.to(idol.p.x, 0.76, 0.4).then(() => { idol.tip(1.4, 0.2); play('thud'); })); })); } });
  await tell(20, 21, { '其實這不是神': 'low', '使他們知道': () => { skyTo('morning', 4); heaven(CENTRE, { rest: 0.6 }).pulse(8); play('light'); }, '我的名是耶和華': () => { play('horn'); play('harp'); scrollLine(16); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [anEmptyHouse, twoDoors, whyAllThis, manyFishermen, myRefugeInTrouble];
