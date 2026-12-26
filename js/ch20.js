// 耶利米書第二十章：枷在高門內；骨中的火；可怕的勇士；最黑的夜
import { bg, later, onUpdate, petals, play, setMood, wind } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, sparks, thing, words } from './proverbstage.js';
import { shieldOfLight, stirDust } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { gateTower } from './citadel.js';
import { quake } from './battle.js';

async function inTheStocksAtTheGate() {
  // 殿的總管巴施戶珥很生氣，叫人把耶利米關在高高的門裡，用木頭夾住他的手腳，一整夜。第二天早上放他出來，耶利米說：你以後的名字，叫「四面驚嚇」
  gateTower({ ...SKY.night, place: 'salem' }, { centre: at(2.6, 4.4), mood: 'grief' }); const prophet = role('耶利米', [1, 1.2], { pose: 'sit' }), stocks = thing('woodyoke:0', [1, 1.2], -0.3, { scale: 0.62, y: 1.05, hidden: true }), overseer = role('巴施戶珥', [2.6, 4.2], { pose: 'side', left: true }), guard = folk(['soldier', [3.6, 6], -0.9, 'iron'])[0]; guard.face('side', true); await arrive(CENTRE, '走到便雅憫高門');
  await tell(1, 2, { '巴施戶珥作': () => { overseer.named(2.6); play('drum'); }, '將他枷在那裡': () => { stocks.show(0.8, 'thud'); prophet.face('glum'); play('creak'); } });
  await tell(3, 4, { '次日': () => { skyTo('dawn', 3); play('chime'); }, '開枷釋放': () => { stocks.hide(0.8); prophet.face('down'); prophet.named(2); play('pop'); }, '瑪歌珥‧米撒畢': () => { overseer.face('glum'); play('thunder'); quake(0.14); }, '巴比倫王的手中': 'drum' });
  await tell(5, 6, { '一切貨財': () => { [0, 1, 2].forEach(index => later(index * 0.3, () => { const treasure = thing(['goldvessel', 'silverbowl', 'goldchest'][index], [1.8 + index * 0.8, 2.8 + index * 1.4], -0.3, { scale: 0.44, hidden: true }); treasure.show(0.4, 'clang'); later(1.4, () => { treasure.to(at(9, 16), 1.4, 2); }); })); }, '必到巴比倫去': () => { overseer.sp = 1.2; bg(walkTo(overseer, at(9, 16), overseer.p.z)); play('step'); }, '葬在那裡': 'low' }, { endHold: 2.8 }); await close();
}

async function fireInMyBones() {
  // 大家都笑他。他說：我不要再講了，我不要再提上帝了！可是，心裡好像有一團火，關在骨頭裡，燒呀燒，忍也忍不住
  village({ ...SKY.night, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'still', spacing: 6 }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'glum' }), mockers = shades([['man', at(2.6, 4.2), -1], ['youth', at(3.4, 5.6), -1.2], ['woman', at(4.2, 7), -1]], { colour: '#343054' }); mockers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到被取笑的耶利米旁');
  await tell(7, 8, { '你曾勸導我': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); prophet.face('up'); play('light'); }, '終日成為笑話': () => { words(mockers[0], prophet, 'harsh', { count: 20 }); words(mockers[2], prophet, 'false', { count: 16 }); play('low'); }, '凌辱、譏刺': 'breath' });
  const ember = heart(prophet, { power: 1, colour: 'gold' });
  await tell(9, 10, { '不再提耶和華': () => { prophet.face('sit'); setMood('silent'); play('breath'); }, '燒著的火': () => { ember.beat(); play('fire'); const burn = { k: 1 }; onUpdate(dt => { if (burn.k > 0 && Math.random() < dt * 26) sparks().emit({ x: prophet.p.x + (Math.random() - 0.5) * 0.5, y: prophet.p.y + 0.7 + Math.random() * 0.7, z: prophet.p.z + 0.2, vx: (Math.random() - 0.5) * 0.3, vy: 0.9 + Math.random(), life: 0.9, size: 0.1, color: ['#ff7a24', '#ffb040', '#fff0a0'][Math.floor(Math.random() * 3)], bright: 2 }); }); later(14, () => { burn.k = 0; }); }, '不能自禁': () => { prophet.face('up'); setMood('hold'); lightsRise([0.6, 0.6], { count: 40, wide: 1.4, colour: '#ffb050' }); play('horn'); }, '四圍都是驚嚇': 'drum', '窺探我': () => { mockers.forEach(person => { person.sp = 0.8; bg(walkTo(person, person.p.x - fit(0.5, 0.9), person.p.z, true)); }); play('low'); } }, { endHold: 3 }); await close();
}

async function likeADreadWarrior() {
  // 可是，上帝跟我在一起，像一位很有力量的勇士。追我的人，自己都絆倒了。來，向上帝唱歌！祂救了一個可憐人
  land('dawn', 'highland', 'hold', { hill: 1.8, grass: 420, flowers: 0.4, trees: ['pine', 'olive'] }); const prophet = role('耶利米', [0.4, 0.2], { pose: 'side' }), chasers = shades([['man', at(3.2, 5.6), -0.8], ['youth', at(4, 7), -1], ['officer', at(4.8, 8.4), -0.8]], { colour: '#2c2848' }); chasers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走上天亮的山');
  await tell(11, 12, { '與我同在': () => { heaven(prophet.p.x, { rest: 0.6 }).pulse(8); shieldOfLight(prophet, { daylight: true }); play('light'); }, '必都絆跌': () => { chasers.forEach((person, index) => later(index * 0.3, () => { person.face('bow'); play('thud'); stirDust(person.p.x, 12, 1.6); })); quake(0.12); }, '試驗義人': () => { heart(prophet, { power: 1.2 }).beat(); play('heart'); }, '稟明了': () => prophet.face('pray') });
  await tell(13, 13, { '唱歌': () => { setMood('psalm'); prophet.face('up'); tune([0, 4, 7, 9, 12, 14, 12, 9], 0.26); petals(50, CENTRE, 18); chasers.forEach(person => person.leave(1.2)); }, '窮人的性命': () => { lightsRise([0.4, 0.2], { count: 50, wide: 2.4 }); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function theDarkestNight() {
  // 才剛剛唱完歌，天又黑了。耶利米難過得不得了，他說：真希望我沒有出生。他沒有把這些話藏起來，他說給上帝聽。天很黑，可是有一點光，一直沒有離開他
  land('deepnight', 'burnt', 'silent', { hill: 1.4, grass: 40, flowers: 0, trees: ['stump', 'stump'], stars: 0.4 }); const prophet = role('耶利米', [0.8, 1], { pose: 'sit', garb: 'sack' }), light = heaven(at(1.6, 2.4), { rest: 0.24, width: 0.3 }); await arrive(CENTRE, '走進很黑很黑的夜');
  await tell(14, 16, { '受咒詛': () => { prophet.face('glum'); play('low'); }, '你得了兒子': () => { play('flute'); }, '早晨聽見哀聲': () => { wind(30, 14); play('wind'); } });
  await tell(17, 18, { '我母親': () => { prophet.face('bow'); weep(prophet, 12); setMood('grief'); play('flute'); }, '勞碌愁苦': () => { light.to && bg(light.to(0.5, 3)); play('breath'); }, '因羞愧消滅呢': () => { bg(light.to(0.9, 4)); lightsRise([1.6, 2.4], { count: 16, wide: 0.6 }); play('heart'); later(2, () => prophet.face('up')); scrollLine(20); } }, { endHold: 8 }); await close(2);
}

export const SCENES = [inTheStocksAtTheGate, fireInMyBones, likeADreadWarrior, theDarkestNight];
