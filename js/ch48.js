// 耶利米書第四十八章：毀滅的哀聲；渣滓上的酒；從高位下來；高傲的摩押；我為你哀哭；大鷹和網羅；到末後歸回
import { Actor, bg, fire, glint, later, petals, play, setMood } from './kit.js';
import { greatEagle, scrollLine } from './jeremiahstage.js';
import { perfumeAt } from './garden.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, land, thing } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { birdFlight, shades, skyTo, tune } from './psalmthings.js';
import { growingVine } from './psalmstories.js';
import { wither } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, home } from './town.js';
import { rainfall } from './kingdom.js';
import { quake } from './battle.js';

async function runForYourLives() {
  // 尼波、希實本、何羅念，摩押的城，一座一座傳出哭聲。快跑吧！像曠野裡一棵孤單的小樹那樣，躲起來。給她一對翅膀，讓她飛走吧
  land('dust', 'moabhills', 'war', { hill: 1.8, grass: 100, flowers: 0, trees: ['acacia', 'stump'] }); const town = farTown(at(2.8, 5.4), -8, { scale: fit(0.54, 0.74), wings: 1, seed: 48 }); void town; await arrive(CENTRE, '走到摩押的山路');
  await tell(1, 3, { '尼波有禍了': () => { play('horn'); quake(0.14); }, '默默無聲': 'breath', '哀聲：': 'flute' });
  await tell(4, 6, { '孩童': 'low', '隨走隨哭': () => { passAcross([['mother', 'plum'], ['boy', 'clay'], ['father', 'crimson'], ['elder', 'wool'], ['girl', 'rose'], ['widow', 'sack']], { from: fit(7, 13), to: fit(-7, -13), speed: 1.4, gap: fit(1, 1.4), z: -0.8 }); play('step'); }, '曠野的杜松': 'wind' });
  await tell(7, 10, { '基抹和屬他的': () => { const idol = thing('woodidol', [2, 3], -1.2, { scale: 0.7, hidden: true }); idol.show(0.6, 'thud'); later(2, () => { idol.tip(1.4, 1); play('crash'); }); }, '將翅膀給摩押': () => { [0, 1, 2].forEach(index => later(index * 0.4, () => birdFlight([at(1, 1.4), 2.4, -1], [at(-6, -13) + index, fit(9, 7), -3], { seconds: 4, scale: 0.5 }))); play('wind'); }, '必受咒詛': 'thunder' }, { endHold: 3 }); await close();
}

async function wineSettledOnItsLees() {
  // 摩押從來沒有被搬動過，像一罈放了好久的酒，香香的，沉沉的，沒有換過瓶子。有一天，倒酒的人來了，把它倒出來，把罈子打破
  home({ hemiI: 0.9, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [at(-3, -6.4), at(3.8, 7.4)] }); const jars = [[0.8, 0.8], [1.8, 2.6], [2.8, 4.4]].map(spot => thing('clayflask:0', spot, -0.8, { scale: 0.9 })), pourer = folk(['servant', [-6, -12], -0.6, 'clay'])[0]; await arrive(CENTRE, '走進放酒的屋子');
  await tell(11, 11, { '常享安逸': () => { perfumeAt([1.8, 2.6], -0.5, { kind: 'wine', y: 1.8 }); play('harp'); }, '原味尚存': 'chime' });
  await tell(12, 13, { '倒酒的': () => { pourer.sp = 3; bg(walkTo(pourer, at(0, -0.8), pourer.p.z)); play('step'); }, '倒空她的器皿': () => { jars[0].tip(1.5, 1); play('splash'); glint(jars[0].p.x + 0.8, 0.9, -0.4, '#a02848', 40); }, '打碎她的罈子': () => { jars.forEach((jar, index) => later(index * 0.5, () => { jar.mesh.rotation.z = 0; jar.setArt('clayflask:1'); play('crash'); })); quake(0.18); }, '倚靠伯特利': 'low' });
  await tell(14, 17, { '我們是勇士': 'drum', '遭了殺戮': () => { setMood('silent'); play('breath'); }, '何竟折斷了呢': () => { const staff = thing('splitlog', [1.8, 2.6], 0, { scale: 0.5, hidden: true }); staff.show(0.4, 'crack'); pourer.face('down'); } }, { endHold: 3 }); await close();
}

async function comeDownFromYourGlory() {
  // 坐在高高位子上的人啊，下來吧，坐在乾乾的地上。路邊有人問逃跑的人：發生什麼事了？只聽見一個一個城的名字，像在點名
  land('ash', 'moabhighland', 'grief', { hill: 1.6, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); const seat = thing('emptychair', [1.6, 2.2], -1, { scale: 0.9 }), lady = folk(['princess', [1.6, 2.2], -0.8, 'purple'])[0], asker = folk(['elder', [-0.4, -1.4], -0.7, 'wool'])[0]; void seat; lady.face('sit'); asker.face('side'); await arrive(CENTRE, '走到高高的座位前面');
  await tell(18, 18, { '從你榮耀的位上': () => { lady.wake?.('down'); lady.sp = 1.2; bg(walkTo(lady, at(0.8, 0.8), -0.4, true).then(() => { lady.wear?.('sack'); lady.face('sit'); })); play('thud'); }, '坐受乾渴': 'breath' });
  await tell(19, 20, { '站在道旁觀望': () => { passAcross([['mother', 'dim'], ['boy', 'dim'], ['father', 'sack'], ['elder', 'dim']], { from: fit(7, 13), to: fit(-7, -13), speed: 2, gap: 1.2, z: -1.6 }); play('step'); }, '甚麼事呢': () => { asker.face('down'); }, '變為荒場': 'wind' });
  await tell(21, 25, { '何倫、雅雜': 'drum', '底本、尼波': 'drum', '基列亭、伯': 'drum', '加略、波斯拉': 'drum', '摩押的角砍斷': () => { quake(0.24); play('crack'); skyTo('dusk', 3); } }, { endHold: 3 }); await close();
}

async function thePrideOfMoab() {
  // 摩押很驕傲，非常非常驕傲。以前看見以色列有難，還搖著頭笑。現在，他自己要躲到山崖裡，像鴿子在懸崖邊做窩
  land('noon', 'moabhighland', 'hold', { hill: 1.8, grass: 120, flowers: 0, trees: ['acacia', 'stump'] }); const cliff = new Actor('highrock', at(3.4, 6.2), -3, { scale: fit(1, 1.3) }), proud = shades([['prince', at(0.8, 0.8), -0.8]], { colour: '#4c3c58' })[0]; cliff.top = 3; proud.face('up'); await arrive(CENTRE, '走到山崖底下');
  await tell(26, 27, { '沉醉': () => { play('low'); proud.face('glum'); }, '便搖頭': () => { for (let i = 0; i < 4; i++) later(i * 0.35, () => proud.face('side', i % 2 > 0)); play('creak'); } });
  await tell(28, 30, { '像鴿子在深淵口': () => { birdFlight([at(-4, -10), 3, -2], [at(3.2, 5.8), fit(4.6, 5), -2.8], { seconds: 3.4, scale: 0.6 }); play('bird'); }, '極其驕傲': () => { proud.face('up'); play('horn'); }, '一無所成': () => { proud.face('bow'); setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function iWeepForYou() {
  // 可是說話的那一位，也哭了。他為摩押的葡萄樹哭，為沒有人唱歌的收成哭。我的心為摩押難過，像吹笛子一樣，嗚嗚地響
  land('dusk', 'vineland', 'grief', { hill: 1.2, grass: 260, flowers: 0, trees: ['stump', 'fig'] }); const vine = growingVine(at(2.6, 4.4), -2.2, { stage: 4 }), press = thing('winepress', [0.4, 0.2], -1.2, { scale: 0.8 }), piper = folk(['widow', [1.4, 1.8], -0.5, 'sack'])[0]; void press; await arrive(CENTRE, '走進沒有人的葡萄園');
  await tell(31, 33, { '我要為摩押哀號': () => { heaven(at(1.6, 2.2), { rest: 0.4 }).pulse(6); setMood('grief'); play('flute'); }, '我為你哀哭': () => { rainfall(); play('rain'); }, '夏天的果子': () => { wither(vine, 3); play('wind'); }, '無人踹酒歡呼': () => { setMood('silent'); play('breath'); } });
  await tell(34, 36, { '必然乾涸': 'low', '都斷絕了': 'thud', '哀鳴如簫': () => { piper.face('flute'); play('flute'); tune([7, 5, 3, 2, 0], 0.5, 0.6); } });
  await tell(37, 39, { '腰束麻布': 'breath', '無人喜悅的器皿': () => { const jar = thing('clayflask:0', [2.4, 3.8], -0.2, { scale: 0.5, hidden: true }); jar.show(0.3, null); later(0.8, () => { jar.setArt('clayflask:1'); play('crash'); }); }, '嗤笑驚駭': () => { piper.face('glum'); weep(piper, 5); play('low'); } }, { endHold: 3.2 }); await close();
}

async function eagleAndSnare() {
  // 大鷹張開翅膀，從天上衝下來。躲過了可怕的事，又掉進坑裡；從坑裡爬出來，又被網子纏住。跑到哪裡都躲不掉
  land('storm', 'moabhills', 'war', { hill: 1.8, grass: 90, flowers: 0, trees: ['stump', 'acacia'] }); const runner = shades([['soldier', at(0.4, 0), -0.7]], { colour: '#3c3448' })[0], snare = thing('huntnet:0', [2.6, 4.2], -0.3, { scale: fit(0.44, 0.56) }), pit = thing('pit', [1.4, 2], -0.4, { scale: 0.7 }); void pit; runner.face('side'); await arrive(CENTRE, '走到起風的山坡');
  await tell(40, 42, { '如大鷹飛起': () => { greatEagle([-5, -12], [5, 12], { seconds: 4.4 }); runner.face('up'); }, '保障也被佔據': 'crash', '不再成國': 'thunder' });
  await tell(43, 46, { '陷坑、網羅': 'low', '必墜入陷坑': () => { runner.sp = 3; bg(walkTo(runner, at(1.4, 2), runner.p.z).then(() => { play('thud'); runner.face('bow'); })); }, '被網羅纏住': () => { runner.sp = 2.4; bg(walkTo(runner, at(2.6, 4.2), runner.p.z).then(() => { snare.setArt('huntnet:1'); play('creak'); })); }, '有火從希實本': () => { fire(at(4, 7.6), -5, 1, 1, 1); skyTo('ember', 3); play('fire'); }, '你有禍了': () => { setMood('silent'); play('breath'); } }, { endHold: 3 }); await close();
}

async function inTheLatterDays() {
  // 天亮了。說了那麼多難過的話，最後只有一句：到末後，我還要讓摩押被抓走的人，回家
  land('dusk', 'moabhills', 'still', { hill: 1.8, grass: 300, flowers: 0.2, trees: ['acacia', 'fig'] }); await arrive(CENTRE, '走到安靜下來的山路');
  await tell(47, 47, { '到末後': () => { sunrise(5); skyTo('dawn', 5); setMood('hold'); heaven(CENTRE, { rest: 0.4 }).pulse(8); play('light'); }, '摩押人歸回': () => { passAcross([['father', 'crimson'], ['mother', 'plum'], ['boy', 'clay'], ['girl', 'rose'], ['elder', 'wool']], { from: fit(-7, -13), to: fit(4, 6), speed: 1.8, gap: fit(0.9, 1.2) }); play('harp'); petals(36, CENTRE, 18); }, '到此為止': () => { play('chime'); scrollLine(48); } }, { endHold: 7.4 }); await close(2);
}

export const SCENES = [runForYourLives, wineSettledOnItsLees, comeDownFromYourGlory, thePrideOfMoab, iWeepForYou, eagleAndSnare, inTheLatterDays];
