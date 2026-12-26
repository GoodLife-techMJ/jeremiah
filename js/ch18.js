// 耶利米書第十八章：下到窯匠家；窯匠手中的泥；這是枉然；黎巴嫩的雪；挖坑害我
import { bg, glint, later, lerp, play, setMood, wind } from './kit.js';
import { pottersHouse, scrollLine } from './jeremiahstage.js';
import { CENTRE, at, folk, heart, land, role, thing, words } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { inHands } from './land.js';

async function downToThePottersHouse() {
  // 走進窯匠的家，輪子呼呼地轉，一團泥在他手裡慢慢長高，變成一個瓶子。哎呀，歪了，裂了！窯匠沒有把泥丟掉。他把它揉一揉，再捏一次，變成一個更好的
  const shop = pottersHouse({ mood: 'still', clay: 0, wheel: [1.4, 2] }), potter = role('窯匠', [2.4, 3.6], { pose: 'side', left: true, z: -0.9 }), prophet = role('耶利米', [-0.4, -1.2], { pose: 'side' }); await arrive(CENTRE, '走進窯匠的家');
  await tell(1, 3, { '下到窯匠的家': () => { prophet.named(2.2); play('light'); }, '我就下到': 'step', '正遇他轉輪': () => { potter.named(2.4); shop.spin(1); later(2, () => shop.shape(1, 'pop')); } });
  await tell(4, 4, { '做壞了': () => { shop.spin(0); shop.shape(2, 'crack'); potter.face('glum'); prophet.face('down'); }, '他又用這泥': () => { potter.face('side', true); shop.spin(1.4); later(0.8, () => shop.shape(0, 'thud')); }, '就怎樣做': () => { later(0.6, () => { shop.shape(3, 'chime'); shop.spin(0); heart(potter, { power: 1.1 }).beat(); play('harp'); }); } }, { endHold: 4 }); await close();
}

async function clayInThePottersHand() {
  // 上帝說：以色列啊，泥在窯匠手裡怎樣，你們在我手裡也怎樣。一個國家如果肯回頭，我就不降災禍；如果又去做壞事，福氣也會收回來
  const shop = pottersHouse({ mood: 'strings', clay: 1, wheel: [1.6, 2.4] }), prophet = role('耶利米', [0, -0.8], { pose: 'side' }), light = heaven(at(1.6, 2.4), { rest: 0.5, z: -1.2 }); shop.spin(0.6); await arrive(CENTRE, '走到轉輪旁邊');
  await tell(5, 6, { '臨到我說': () => { light.pulse(5); play('light'); }, '照這窯匠弄泥': () => { shop.spin(1.2); prophet.face('up'); play('rumble'); }, '泥在窯匠的手中': () => { light.pulse(7); shop.shape(3, 'chime'); shop.spin(0.4); }, '你們在我的手中': () => { heart(prophet, { power: 1.4 }).beat(); play('harp'); } });
  await tell(7, 10, { '要拔出': () => { shop.shape(2, 'crack'); play('low'); }, '轉意離開': () => { shop.spin(1); play('breath'); }, '不將我想要施行': () => { shop.shape(1, 'pop'); }, '要建立': () => { shop.shape(3, 'chime'); }, '不聽從我的話': () => { shop.shape(2, 'crack'); shop.spin(0); play('low'); } }, { endHold: 3 }); await close();
}

async function itIsHopeless() {
  // 耶利米拿著一塊碎陶片，走到街上喊：回頭吧，現在還來得及！大家擺擺手：沒用的啦，我們要照自己的意思過日子
  village({ ...SKY.gold, place: 'salem' }, { start: CENTRE - 14, well: at(3.4, 6), mood: 'city', spacing: 5.8 }); const prophet = role('耶利米', [0, -0.8], { pose: 'side' }), crowd = folk(['man', [1.6, 2.4], -0.6, 'crimson'], ['woman', [2.4, 3.8], -0.8, 'plum'], ['youth', [3.2, 5.2], -0.6, 'moss']), shard = inHands(prophet, 'potsherd', { scale: 0.5 }); void shard; crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到街上');
  await tell(11, 12, { '造出災禍': 'thunder', '當回頭離開': () => { words(prophet, crowd[1], 'kind', { count: 28 }); heaven(prophet.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '這是枉然': () => { crowd.forEach(person => person.face('up')); play('low'); }, '自己的計謀': () => { crowd.forEach((person, index) => { person.sp = 1.6; later(index * 0.2, () => bg(walkTo(person, at(9, 16), person.p.z))); }); play('step'); }, '頑梗的惡心': () => { prophet.face('glum'); play('breath'); } }, { endHold: 3 }); await close();
}

async function theSnowOfLebanon() {
  // 黎巴嫩山頂的雪，一年到頭都不會化完；從山上流下來的涼水，也不會乾。雪和水都記得自己該做什麼，我的百姓，卻把我忘記了
  land('mist', 'snowland', 'still', { hill: 2.4, grass: 160, flowers: 0, trees: ['cedar', 'pine', 'cedar'] }); const snow = snowfall({ width: 28, centre: CENTRE }), walker = folk(['man', [0.8, 0.8], -0.6, 'ochre'])[0], stream = way((t, bend) => [lerp(at(4, 8), at(-3, -8), t) + Math.sin(t * 7) * 0.3 * bend, lerp(-8, 0.4, t)], { wide: 0.8, colour: '#9cd0e8', gold: '#d8f4ff' }); walker.face('side'); snow.fall(0.3, 1); await arrive(CENTRE, '走到下雪的黎巴嫩');
  await tell(13, 14, { '往各國訪問': 'step', '黎巴嫩的雪': () => { snow.fall(0.6, 1); play('star'); }, '流下的涼水': () => { bg(stream.lit(1, 3)); play('splash'); } });
  await tell(15, 17, { '忘記我': () => { setMood('grief'); heaven(CENTRE, { rest: 0.4 }).pulse(5); play('flute'); }, '在古道上絆跌': () => { walker.face('bow'); play('thud'); }, '驚駭搖頭': () => { walker.face('glum'); play('low'); }, '用東風吹散': () => { wind(140, 26); play('wind'); walker.sp = 1.4; bg(walkTo(walker, at(-6, -13), -0.6, true)); }, '以背向他們': 'breath' }, { endHold: 2.8 }); await close();
}

async function theyDugAPit() {
  // 來，我們一起想辦法害耶利米！他們在路上挖了一個坑，還用樹枝蓋起來。耶利米說：上帝啊，我替他們求過情，祢記得嗎？他很生氣，也很傷心，把心裡的話全都告訴上帝
  land('dusk', 'judea', 'hold', { hill: 1.2, grass: 240, flowers: 0, trees: ['olive', 'acacia'] }); const pit = thing('pit', [1.4, 2.2], -0.6, { scale: 0.86 }), plotters = shades([['priest', at(2.8, 4.6), -1.2], ['elder', at(3.6, 6), -1.4], ['prophetb', at(4.4, 7.4), -1.2]], { colour: '#2c2440' }), prophet = role('耶利米', [-0.6, -1.8], { pose: 'side' }); plotters.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到一個坑旁邊');
  await tell(18, 18, { '設計謀害耶利米': () => { words(plotters[0], plotters[1], 'false', { count: 18 }); play('low'); }, '祭司講律法': 'breath', '用舌頭擊打他': () => { words(plotters[2], prophet, 'harsh', { count: 22 }); play('drum'); } });
  await tell(19, 20, { '理會我': () => { prophet.face('pray'); play('flute'); }, '以惡報善': 'low', '挖坑': () => { stirDust(pit.p.x, 24, 2); glint(pit.p.x, 1, -0.3, '#5c4838', 10); play('dig'); }, '為他們代求': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(6); heart(prophet, { power: 1.2 }).beat(); play('light'); } });
  await tell(21, 23, { '饑荒和刀劍': 'thunder', '聽見哀聲': () => { prophet.face('bow'); weep(prophet, 7); play('flute'); }, '暗設網羅': 'creak', '你都知道': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '罰辦他們': () => { plotters.forEach(person => person.leave(1.6)); skyTo('night', 4, { stars: 1.2 }); setMood('silent'); scrollLine(18); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [downToThePottersHouse, clayInThePottersHand, itIsHopeless, theSnowOfLebanon, theyDugAPit];
