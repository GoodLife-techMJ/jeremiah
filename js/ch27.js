// 耶利米書第二十七章：繩索與軛；各國的使臣；對西底家說；剩下的器皿
import { Beast, bg, later, play, setMood } from './kit.js';
import { scrollLine } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, role, thing, words } from './proverbstage.js';
import { shades } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { village } from './town.js';
import { onHead } from './land.js';
import { cheer } from './kingdom.js';
import { cedarHall, cedarPorch } from './citadel.js';
import { goldenHall } from './temple.js';
import { quake } from './battle.js';

const wearYoke = person => onHead(person, 'woodyoke:0', { scale: 0.5, dy: 1.28 }); // 戴在肩上的木軛

async function thongsAndYokes() {
  // 上帝叫耶利米做一個牛的軛，把它戴在自己的脖子上，走來走去。鄰居都嚇了一跳。他說：大地是上帝造的，祂現在把這些地方，都交給巴比倫王了
  village({ ...SKY.dust, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.8 }); const prophet = role('耶利米', [0.4, 0.4], { pose: 'dig' }), frame = thing('woodyoke:0', [1.2, 1.6], -0.4, { scale: 0.7 }), watchers = folk(['man', [2.8, 4.6], -0.8, 'ochre'], ['woman', [3.6, 6], -0.9, 'plum']); watchers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到正在做軛的耶利米旁');
  await tell(1, 3, { '做繩索與軛': () => { prophet.named(2.2); for (let i = 0; i < 4; i++) later(i * 0.4, () => play('thud')); }, '自己的頸項上': () => { frame.hide(0.5); wearYoke(prophet); prophet.face('down'); play('creak'); watchers.forEach(person => person.face('up')); }, '以東王': 'horn' });
  await tell(4, 7, { '創造大地': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); play('light'); }, '就把地給誰': 'chime', '尼布甲尼撒的手': () => { play('drum'); quake(0.12, 2); }, '田野的走獸': () => { const lion = new Beast('lion', at(8, 14), -2.6, { s: 0.7, flip: true }); lion.sp = 1.6; lion.rest = true; bg(lion.go(at(4.6, 8), -2.6)); play('low'); }, '遭報的日期': 'thunder' }, { endHold: 2.8 }); await close();
}

async function envoysOfFiveKings() {
  // 五個國家的使臣，拿著軛，聽耶利米說話：不要相信那些說「沒事」的人。肯低下頭的國家，可以留在自己的家鄉，種自己的田
  cedarPorch(SKY.dust, { mood: 'city', centre: CENTRE }); const prophet = role('耶利米', [-0.4, -1.2], { pose: 'side' }); wearYoke(prophet); const envoys = folk(['edomite', [1, 1.2], -0.8, 'clay'], ['mesha', [1.8, 2.6], -1, 'crimson'], ['ammonite', [2.6, 4], -0.8, 'plum'], ['hiram', [3.4, 5.4], -1, 'teal'], ['merchant', [4.2, 6.8], -0.8, 'azure']), names = ['以東', '摩押', '亞捫', '泰爾', '西頓']; envoys.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進王宮的廊子');
  await tell(8, 10, { '無論哪一邦': () => { envoys.forEach((person, index) => later(index * 0.5, () => callOut(person, names[index], 1.6))); play('horn'); }, '必用刀劍': 'thunder', '圓夢的': () => { const seer = shades([['elder', at(4.8, 8.4), -2.2]])[0]; seer.face('pray'); play('low'); }, '將你們趕出去': 'wind' });
  await tell(11, 11, { '放在巴比倫王的軛下': () => { envoys.forEach(person => person.face('bow')); play('creak'); }, '耕種居住': () => { envoys.forEach(person => { person.face('down'); heart(person, { power: 0.8 }).beat(); }); play('harp'); } }, { endHold: 3 }); await close();
}

async function heSpokeToZedekiah() {
  // 耶利米也對自己的王說：低下頭來，就能活。為什麼要讓大家餓死、戰死呢？西底家王看著他的軛，不敢點頭，也不敢搖頭
  cedarHall({ mood: 'hold', throne: at(3.6, 6.2) }); const king = role('西底家王', [3.6, 6.2], { pose: 'sit', z: -1.4 }), prophet = role('耶利米', [0.8, 1], { pose: 'side', z: -0.7 }), liar = role('假先知', [4.6, 8], { pose: 'side', left: true, z: -1 }); wearYoke(prophet); await arrive(CENTRE, '走到王的面前');
  await tell(12, 13, { '猶大王西底家': () => { king.named(2.4); play('horn'); }, '便得存活': () => { heart(prophet, { power: 1.2 }).beat(); play('heart'); }, '為何要因刀劍': () => { prophet.face('pray'); play('flute'); } });
  await tell(14, 15, { '不致服事巴比倫王': () => { words(liar, king, 'false', { count: 20 }); king.face('side'); play('low'); }, '沒有打發他們': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '一同滅亡': () => { king.face('glum'); setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function theVesselsThatRemain() {
  // 聖殿裡的金碗、銀盆，已經被搬走好多了。剩下的銅柱、銅海，也要被搬走。可是上帝說：我沒有忘記。有一天，我會把它們帶回來
  goldenHall({ centre: CENTRE + fit(1, 2), mood: 'still', light: 0.8 }); const priests = folk(['priest', [1.4, 2], -0.7, 'linen'], ['priestb', [2.4, 3.8], -0.8, 'linen']), prophet = role('耶利米', [-0.4, -1.2], { pose: 'side' }), vessels = [['goldvessel', [0.4, 0.4]], ['silverbowl', [1, 1.2]], ['goldvessel', [3.2, 5.2]]].map(([art, spot]) => thing(art, spot, -0.3, { scale: 0.5 })); wearYoke(prophet); priests.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進聖殿裡面');
  await tell(16, 18, { '快要從巴比倫': () => { cheer(priests, at(1.8, 2.8), { flowers: 0 }); play('flute'); }, '何致變為荒場': 'low', '祈求萬軍': () => { priests.forEach(person => person.face('pray')); play('chime'); } });
  await tell(19, 22, { '柱子、銅海': () => { play('clang'); }, '所沒有掠去': 'breath', '必被帶到巴比倫': () => { vessels.forEach((vessel, index) => later(index * 0.4, () => { vessel.to(at(9, 16), 1.6, 2.4); play('clang'); })); priests.forEach(person => person.face('glum')); }, '直到我眷顧': () => { heaven(CENTRE, { rest: 0.6 }).pulse(8); play('light'); }, '交還此地': () => { vessels.forEach((vessel, index) => later(index * 0.4, () => vessel.to(at(0.4 + index, 0.4 + index * 1.8), 1, 2))); play('harp'); scrollLine(27); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [thongsAndYokes, envoysOfFiveKings, heSpokeToZedekiah, theVesselsThatRemain];
