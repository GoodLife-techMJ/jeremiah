// 耶利米書第四十四章：都忘了嗎；歸回的人很少；我們必不聽從；豈不記念；誰的話立得住
import { bg, glint, later, play, setMood, vanish } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { nileRiver } from './isaiahlands.js';
import { perfumeAt } from './garden.js';
import { CENTRE, at, fit, folk, heart, lampOn, role, thing, words } from './proverbstage.js';
import { skyTo } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { quake } from './battle.js';

async function haveYouForgotten() {
  // 在埃及，耶利米又把大家叫來：耶路撒冷怎麼變成空城的，你們都親眼看見了啊！現在，你們又在這裡，向別的神燒香？你們都忘了嗎？
  nileRiver(SKY.dust, { mood: 'hold' }); const prophet = role('耶利米', [0, -0.8], { pose: 'side' }), crowd = folk(['father', [1.6, 2.4], -0.7, 'clay'], ['mother', [2.4, 3.8], -0.9, 'plum'], ['woman', [3.2, 5.2], -0.7, 'rose'], ['man', [4, 6.6], -0.9, 'ochre']), smoke = perfumeAt([2.8, 4.5], -1.2, { kind: 'spice', y: 1.4 }); void smoke; crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到尼羅河邊的人群');
  await tell(1, 3, { '住在埃及地': 'horn', '你們都看見了': () => { prophet.named(2.2); pictureRow(['cityoutline'], CENTRE, fit(5.8, 5), { size: fit(2.4, 2.8), colour: '#c0b8d0' }); play('low'); }, '無人居住': 'wind' });
  await tell(4, 6, { '從早起來差遣': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '不側耳而聽': 'breath', '如火著起': () => { skyTo('ember', 3); play('fire'); } });
  await tell(7, 10, { '自害己命': () => { prophet.face('pray'); play('heart'); }, '向別神燒香': () => { crowd.forEach(person => person.face('down')); play('low'); }, '你們都忘了嗎': () => { setMood('silent'); prophet.face('side'); play('breath'); }, '沒有懼怕': 'thud' }, { endHold: 3 }); await close();
}

async function onlyAFewShallReturn() {
  // 一個人晚上坐在河邊，看著北邊的天空。他很想家，很想很想。來的時候一大群人，回去的時候，只會有幾個
  nileRiver(SKY.night, { mood: 'grief' }); const homesick = folk(['elder', [0.8, 0.8], -0.5, 'wool'])[0], others = folk(['father', [2, 2.8], -0.8, 'dim'], ['mother', [2.8, 4.2], -0.7, 'dim'], ['youth', [3.6, 5.6], -0.9, 'dim']); homesick.face('sit'); others.forEach(person => person.face('sit')); await arrive(CENTRE, '走到想家的人身邊');
  await tell(11, 13, { '變臉降災': () => { play('thunder'); quake(0.14); }, '從最小的到至大': 'low', '照樣刑罰': 'drum' });
  await tell(14, 14, { '甚想歸回': () => { heart(homesick, { power: 1.2 }).beat(); homesick.face('up'); pictureRow(['cityoutline'], homesick.p.x, fit(6, 5), { size: fit(2.2, 2.6), colour: '#ffe2a0' }); play('flute'); }, '一個都不能歸回': () => { others.forEach((person, index) => later(index * 0.6, () => bg(vanish(person, 1.2)))); setMood('silent'); play('breath'); } }, { endHold: 3.6 }); await close();
}

async function weWillNotListen() {
  // 婦女們端著印了天后像的餅，說：我們不聽你的！以前拜天后，有飯吃；後來不拜了，才倒楣。丈夫們站在旁邊，也點點頭
  village({ ...SKY.dusk, place: 'egyptfarm' }, { start: CENTRE - 14, well: null, mood: 'city', spacing: 5.8 }); const prophet = role('耶利米', [-0.4, -1.4], { pose: 'side' }), women = folk(['woman', [0.9, 1], -0.6, 'rose'], ['mother', [1.8, 2.5], -0.8, 'plum'], ['widow', [2.7, 4], -0.6, 'saffron']), men = folk(['man', [3.6, 5.6], -1, 'ochre'], ['father', [4.4, 7], -1.1, 'clay']), cakes = thing('starcakes', [1.4, 1.8], -0.2, { scale: 0.5, y: 1.3 }); void cakes; [...women, ...men].forEach(person => person.face('side', true)); await arrive(CENTRE, '走到端著餅的婦女面前');
  await tell(15, 16, { '聚集成群': 'step', '我們必不聽從': () => { women.forEach((person, index) => later(index * 0.4, () => words(person, prophet, 'harsh', { count: 16 }))); play('drum'); } });
  await tell(17, 18, { '向天后燒香': () => { perfumeAt([2.2, 3.2], -1, { kind: 'spice', y: 1.4 }); play('fire'); }, '吃飽飯': 'pop', '缺乏一切': () => { women.forEach(person => person.face('glum')); play('low'); } });
  await tell(19, 19, { '天后像的餅': () => { glint(at(1.4, 1.8), 1.9, 0, '#ffd890', 24); play('chime'); }, '我們的丈夫嗎': () => { men.forEach(person => person.face('down')); prophet.face('glum'); setMood('silent'); play('breath'); } }, { endHold: 3.2 }); await close();
}

async function didHeNotRemember() {
  // 耶利米輕輕地說：你們燒的香，上帝都看見了，都記得。家鄉為什麼變成空地？不是因為天后生氣，是因為你們不聽上帝的話
  village({ ...SKY.night, place: 'egyptfarm' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.8 }); const prophet = role('耶利米', [0.2, -0.4], { pose: 'side' }), crowd = folk(['woman', [1.6, 2.4], -0.7, 'rose'], ['father', [2.4, 3.8], -0.9, 'clay'], ['mother', [3.2, 5.2], -0.7, 'plum']); lampOn([0.9, 1], -1.2, { lit: true, main: true }); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到油燈旁的耶利米身邊');
  await tell(20, 21, { '對一切那樣回答': () => { prophet.named(2.2); play('breath'); }, '豈不記念': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(8); play('light'); } });
  await tell(22, 23, { '不能再容忍': () => { play('thunder'); quake(0.12); }, '無人居住': () => { crowd.forEach(person => person.face('glum')); play('wind'); }, '沒有聽從他的話': () => { weep(prophet, 6); play('flute'); } }, { endHold: 3.2 }); await close();
}

async function whoseWordWillStand() {
  // 你們說你們的話，我說我的話，到底誰的話站得住？以後就知道了。人都走光了，只剩耶利米一個人，坐在埃及的河邊。聖經沒有說他後來怎麼樣，只留下他的話
  nileRiver(SKY.dusk, { mood: 'still' }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'side' }), crowd = folk(['woman', [1.8, 2.8], -0.7, 'rose'], ['father', [2.6, 4.2], -0.9, 'clay'], ['mother', [3.4, 5.6], -0.7, 'plum'], ['man', [4.2, 7], -0.9, 'ochre']); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到耶利米和眾人之間');
  await tell(24, 25, { '當聽耶和華的話': 'horn', '堅定所許的願': () => { crowd.forEach(person => person.face('side')); play('low'); } });
  await tell(26, 28, { '指著我的大名起誓': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(6); play('light'); }, '降禍不降福': () => { crowd.forEach((person, index) => { person.sp = 1.2; later(index * 0.4, () => bg(walkTo(person, at(10, 18), person.p.z))); }); play('step'); }, '是誰的話立得住': () => { setMood('silent'); prophet.face('up'); play('breath'); } });
  await tell(29, 30, { '必有預兆': 'chime', '法老合弗拉': 'drum', '手中一樣': () => { prophet.face('sit'); skyTo('night', 4, { stars: 2 }); play('flute'); scrollLine(44); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [haveYouForgotten, onlyAFewShallReturn, weWillNotListen, didHeNotRemember, whoseWordWillStand];
