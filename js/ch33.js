// 耶利米書第三十三章：求告我；可喜可樂的城；再聽見歌聲；數點羊群；長起來的苗裔；白日和黑夜
import { Actor, Beast, G, R, bg, glint, later, petals, play, setMood, stage, tally, wind } from './kit.js';
import { guardCourt, scrollLine } from './jeremiahstage.js';
import { lightsRise } from './isaiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing } from './proverbstage.js';
import { daysGoBy, moonByNight, stirDust, toss } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, village } from './town.js';
import { cheer } from './kingdom.js';
import { farLights, quake } from './battle.js';
import { stoneAltar } from './gathering.js';

async function callToMe() {
  // 耶利米還關在院子裡，上帝第二次對他說話：你叫我，我就回答你，還要告訴你，你不知道的、又大又難的事
  guardCourt('night', { mood: 'strings' }); const prophet = role('耶利米', [0.6, 0.6], { pose: 'pray' }), light = heaven(prophet.p.x, { rest: 0.3 }); await arrive(CENTRE, '走進夜裡的院子');
  await tell(1, 3, { '第二次臨到他': () => { light.pulse(6); prophet.named(2.2); play('light'); }, '你求告我': () => { prophet.face('up'); heart(prophet, { power: 1.3 }).beat(); play('heart'); }, '又大又難的事': () => { lightsRise([0.6, 0.6], { count: 50, wide: 3 }); play('star'); } });
  await tell(4, 5, { '就是拆毀': () => { quake(0.2, 2); play('crash'); stirDust(at(3.4, 7), 30, 3); }, '與迦勒底人爭戰': 'drum', '掩面不顧這城': () => { setMood('silent'); prophet.face('glum'); play('breath'); } }, { endHold: 3 }); await close();
}

async function aCityOfJoy() {
  // 上帝要醫好這座城，把髒的都洗乾淨。以後別的國家聽到它的名字，就會想到「高興」和「快樂」
  land('dusk', 'salem', 'hold', { hill: 1, grass: 300, flowers: 0.2, trees: ['olive', 'fig'] }); const city = farTown(at(2.6, 4.6), -7.6, { scale: fit(0.66, 0.9), wings: 2, seed: 33 }), family = folk(['mother', [0, -0.6], -0.6, 'teal'], ['boy', [0.8, 0.6], -0.4, 'sun', 0.66], ['father', [1.6, 1.8], -0.7, 'clay']); void city; family.forEach(person => person.face('glum')); await arrive(CENTRE, '走到城外的一家人身邊');
  await tell(6, 8, { '痊癒安舒': () => { heaven(at(2.6, 4.6), { rest: 0.6 }).pulse(9); family.forEach(person => person.face('up')); skyTo('dawn', 5); play('light'); }, '被擄的歸回': 'step', '除淨他們': () => { petals(60, CENTRE, 20, ['#bfe4ff', '#e4f4ff', '#a8d8f8']); play('rain'); }, '赦免他們': () => { family.forEach(person => heart(person, { power: 1.3 }).beat()); play('heart'); } });
  await tell(9, 9, { '使我得頌讚': 'horn', '可喜可樂之城': () => { cheer(family, at(0.8, 0.6), { flowers: 60 }); tune([0, 4, 7, 9, 12], 0.24); play('cymbal'); }, '懼怕戰兢': 'chime' }, { endHold: 3.4 }); await close();
}

async function voicesOfBrideAndBridegroom() {
  // 街上空空的，只有風。慢慢地，遠遠有笑聲，有歌聲，新郎和新娘走過來了！以前耶利米說，這些聲音會停掉；現在上帝說，會再聽見
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'still', spacing: 5.6 }); wind(40, 16); const lamps = [[-1.6, -4], [2.6, 4.6], [4, 7.6]].map(([phone, wide], index) => lampOn([phone, wide], -1.8, { lit: false, main: index === 1 })); await arrive(CENTRE, '走到空空的街上');
  await tell(10, 10, { '荒廢無人民': 'wind', '耶路撒冷的街上': 'breath' });
  await tell(11, 11, { '歡喜和快樂的聲音': () => { setMood('pipe'); lamps.forEach((lamp, index) => later(index * 0.5, () => { lamp.light?.(); play('chime'); })); }, '新郎和新婦': () => { passAcross([['dancer', 'sun'], ['bride', 'crimson'], ['youth', 'ochre'], ['mother', 'teal'], ['girl', 'plum'], ['father', 'clay']], { from: fit(-7, -12.5), to: fit(2.8, 4.6), speed: 1.7, gap: fit(0.9, 1.2) }); play('cymbal'); tune([0, 4, 7, 4, 9, 7, 12], 0.24); }, '他的慈愛永遠長存': () => { heaven(CENTRE, { rest: 0.5 }).pulse(8); petals(60, CENTRE, 20); play('light'); }, '和起初一樣': 'harp' }, { endHold: 4 }); await close();
}

async function flocksUnderTheCountersHand() {
  // 牧人又回來了。羊群一隻一隻，從牧人的手底下走過去：一、二、三……他摸摸每一隻的頭，一隻都沒有少
  land('morning', 'pasture', 'land', { hill: 1.4, grass: 620, flowers: 0.6, trees: ['acacia', 'olive'] }); const fold = thing('palisade', [3.2, 5.6], -1.8, { scale: fit(0.8, 1) }), herdsman = folk(['neighbour', [1.4, 2], -0.9, 'wool'])[0]; void fold; herdsman.face('down'); await arrive(CENTRE, '走到牧人身邊');
  await tell(12, 12, { '牧人的住處': 'flute', '羊群躺臥': 'sheep' });
  await tell(13, 13, { '在山地的城邑': () => { for (let i = 0; i < fit(9, 14); i++) { const sheep = new Beast('sheep', at(-5, -11) - i * 1.3, -0.3 - i % 2 * 0.2, { s: 0.56 }); sheep.sp = 2; sheep.rest = true; bg(sheep.go(at(6, 12) + 2, sheep.p.z)); } play('sheep'); bg(tally('羊', 1, 100, '隻', 9)); }, '數點的人手下經過': () => { herdsman.face('dig'); heart(herdsman, { power: 1.1 }).beat(); play('chime'); } }, { endHold: 5 }); await close();
}

async function theBranchSpringsUp() {
  // 被砍掉的樹，又長出一根新的枝子，越長越高。他會做對的事，保護大家。那座城會有一個新的名字：耶和華我們的義
  land('dusk', 'judea', 'hold', { hill: 1.1, grass: 320, flowers: 0.2, trees: ['olive', 'stump'] }); const stump = new Actor('jessetree:0', at(1.4, 2), -1.2, { scale: fit(0.8, 1) }), light = heaven(at(1.4, 2), { rest: 0.4 }); await arrive(CENTRE, '走到被砍過的樹旁');
  await tell(14, 16, { '必然成就': () => { light.pulse(6); play('light'); }, '苗裔長起來': () => { [1, 2, 3].forEach((stage, index) => later(index * 1, () => { stump.setArt('jessetree:' + stage); play('rise'); glint(stump.p.x, 2 + stage, 0, '#c8f0a0', 30); })); skyTo('dawn', 5); }, '安然居住': 'harp', '我們的義': () => { petals(50, CENTRE, 20); lightsRise([1.4, 2], { count: 50, wide: 3 }); play('horn'); } });
  await tell(17, 18, { '不斷人坐在': () => { const throne = thing('emptychair', [3.4, 5.4], -1.4, { scale: 0.7, hidden: true, glow: 0.3 }); throne.show(0.8, 'chime'); }, '獻燔祭': () => { const altar = stoneAltar(at(-2.4, -5.4), -2.4, { scale: 0.7, burning: 1 }); void altar; play('fire'); } }, { endHold: 3.4 }); await close();
}

async function covenantWithDayAndNight() {
  // 早上會來，晚上也會來，這件事誰也擋不住。上帝說：我答應的事就像這樣。抬頭看，星星數得完嗎？低頭看，沙子量得完嗎？
  land('night', 'coast', 'strings', { hill: 0.6, grass: 60, flowers: 0, trees: ['palm', 'palm'], stars: 3 }); moonByNight(-0.14); const prophet = role('耶利米', [0.8, 0.8], { pose: 'up' }); await arrive(CENTRE, '走到海邊的沙灘');
  await tell(19, 21, { '白日黑夜的約': () => { bg(daysGoBy([SKY.dawn, SKY.noon, SKY.dusk, SKY.night], 1)); play('star'); }, '與我僕人大衛': 'harp' });
  await tell(22, 24, { '天上的萬象': () => { const stars = farLights(400); for (let i = 0; i < 360; i++) stars.add(at(-6, -17) + R() * fit(12, 34), fit(8, 6.2) + R() * fit(9, 4.4), -11 - i % 5, i % 7 ? '#fff4d8' : '#cfe8ff', G.time + i * 0.01, 0.07 + (i % 5) * 0.02); play('star'); tune([0, 4, 7, 12, 16, 19], 0.3); }, '海邊的塵沙': () => { prophet.face('dig'); toss(prophet.p.x + 0.5, 1.2, 0, { count: 60 }); play('wind'); }, '這百姓的話嗎': 'low', '已經棄絕了': 'thud' });
  await tell(25, 26, { '安排天地的定例': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.4 }).pulse(7); play('light'); }, '也必憐憫他們': () => { heart(prophet, { power: 1.4 }).beat(); play('heart'); scrollLine(33); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [callToMe, aCityOfJoy, voicesOfBrideAndBridegroom, flocksUnderTheCountersHand, theBranchSpringsUp, covenantWithDayAndNight];
