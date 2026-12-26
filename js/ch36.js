// 耶利米書第三十六章：取一書卷；趁禁食的日子；坐下念給我聽；丟進火盆；再取一卷
import { bg, glint, later, lerp, play, setMood, tally, tween, vanish } from './kit.js';
import { scrollLine, winterHouse } from './jeremiahstage.js';
import { CENTRE, at, fit, folk, heart, lampOn, role, thing, words } from './proverbstage.js';
import { nightRoom } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { insideTheCave } from './wild.js';
import { cedarPorch } from './citadel.js';
import { templeCourt } from './temple.js';
import { quake } from './battle.js';

async function takeAScroll() {
  // 上帝說：拿一卷書，把二十三年來我說過的話，全部寫下來。耶利米一句一句地說，巴錄一筆一筆地寫，油燈亮了一個又一個晚上
  nightRoom(CENTRE, { mood: 'strings', bed: 40, lamp: at(3, 5.2) - CENTRE, dim: 1, extras: false }); thing('writingtable', [1.8, 2.6], -1.1, { scale: fit(0.64, 0.78) }); const prophet = role('耶利米', [0.2, -0.4], { pose: 'side', z: -0.8 }), scribe = role('巴錄', [1.1, 1.4], { pose: 'side', z: -0.7 }), scroll = thing('openscroll', [1.8, 2.6], -0.6, { scale: 0.46, y: 2.2 }); await arrive(CENTRE, '走進亮著燈的屋子');
  await tell(1, 3, { '臨到耶利米': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(6); prophet.face('up'); play('light'); }, '取一書卷': () => { glint(scroll.p.x, 2.8, -0.4, '#ffe2a0', 30); play('chime'); }, '直到今日': () => { bg(tally('二十三年', 0, 23, '年', 2.4)); }, '赦免他們': () => { heart(prophet, { power: 1.2 }).beat(); play('heart'); } });
  await tell(4, 4, { '巴錄來': () => { scribe.named(2.8); scribe.face('down'); play('horn'); }, '從耶利米口中': () => { prophet.face('side'); words(prophet, scribe, 'kind', { count: 30, seconds: 2 }); }, '寫在書卷上': () => { scribe.face('dig'); for (let i = 0; i < 5; i++) later(i * 0.6, () => play('scribble')); } }, { endHold: 4 }); await close();
}

async function readOnTheFastDay() {
  // 耶利米不能去聖殿，就叫巴錄替他去。禁食的日子，好多人從各個城來了。巴錄站在新門口，打開書卷，大聲地念，手有一點發抖
  templeCourt(SKY.mist, { stage: 4, centre: at(4, 7), pillars: true, mood: 'still' }); const scribe = role('巴錄', [2, 3], { pose: 'down', z: -0.9 }), scroll = thing('openscroll', [2, 3], -0.5, { scale: 0.24, y: 1.36, hidden: true }), crowd = folk(['father', [-6, -12], -0.6, 'sack'], ['mother', [-7, -13.4], -0.8, 'sack'], ['elder', [-8, -14.8], -0.6, 'sack'], ['youth', [-9, -16.2], -0.9, 'sack'], ['woman', [-10, -17.6], -0.7, 'sack']); await arrive(CENTRE, '走到聖殿的新門口');
  await tell(5, 7, { '我被拘管': 'creak', '趁禁食的日子': () => { crowd.forEach((person, index) => { person.sp = 3; later(index * 0.2, () => bg(walkTo(person, at(1 - index * 0.75, 1.4 - index * 1.4), person.p.z))); }); play('step'); }, '懇求': () => { crowd.forEach(person => person.face('pray')); play('flute'); } });
  await tell(8, 10, { '就照先知耶利米': () => { scribe.named(2.4); scroll.show(0.8, 'scribble'); }, '第五年九月': () => { snowfall({ width: 26, centre: CENTRE, high: fit(15, 10) }); play('wind'); }, '念書上耶利米的話': () => { words(scribe, crowd[0], 'good', { count: 36, seconds: 2.4 }); crowd.forEach(person => person.face('side')); play('horn'); } }, { endHold: 3.4 }); await close();
}

async function sitDownAndReadToUs() {
  // 消息傳進王宮，大官們把巴錄請來：請坐，念給我們聽。他們越聽越害怕，你看我，我看你。最後小聲說：你和耶利米，快點躲起來
  cedarPorch(SKY.mist, { mood: 'hold', centre: CENTRE }); const chiefs = [role('以利沙瑪', [2.2, 3.2], { pose: 'sit', z: -1 }), role('基瑪利雅', [3, 4.6], { pose: 'sit', z: -1.1 }), ...folk(['officer', [3.8, 6], -1, 'azure'], ['judge', [4.6, 7.4], -1.1, 'plum'])], scribe = role('巴錄', [-7, -13], { pose: 'side' }), scroll = thing('openscroll', [0.8, 0.8], -0.3, { scale: 0.24, y: 1.2, hidden: true }), runner = role('猶底', [-0.4, -1.4], { pose: 'side', hidden: true }); await arrive(CENTRE, '走進王宮的廊子');
  await tell(11, 13, { '米該亞': () => { const boy = folk(['youth', [0.4, 0.2], -0.8, 'moss'])[0]; callOut(boy, '米該亞', 2.4); play('step'); later(9, () => bg(vanish(boy, 1))); }, '以利沙瑪': () => { chiefs[0].named(2); play('chime'); }, '首領都坐在': 'low' });
  await tell(14, 16, { '猶底': () => { runner.appear(0.8); runner.named(2.2); play('step'); }, '手拿書卷': () => { scribe.sp = 3.4; bg(walkTo(scribe, at(0.8, 0.8), scribe.p.z)); runner.leave(1); }, '請你坐下': () => { scribe.face('sit'); scroll.show(0.7, 'scribble'); }, '面面相觀': () => { chiefs.forEach((person, index) => person.face('side', index % 2 > 0)); quake(0.08); setMood('silent'); play('breath'); } });
  await tell(17, 19, { '怎樣從他口中': 'chime', '用筆墨寫': () => { scribe.named(2.2); glint(scroll.p.x, 1.8, 0, '#ffe2a0', 26); play('scribble'); }, '要去藏起來': () => { chiefs[1].face('down'); play('low'); }, '你們在哪裡': () => { scroll.hide(0.4); scribe.sp = 3; bg(walkTo(scribe, at(-8, -15), scribe.p.z, true)); play('step'); } }, { endHold: 3 }); await close();
}

async function thrownIntoTheBrazier() {
  // 冬天，王坐在火盆前面。猶底念三四行，王就拿小刀割下一條，丟進火裡。再念，再割，再丟。整卷書都燒掉了，王一點也不害怕。只有三個人說：王啊，求你不要燒
  const room = winterHouse({ mood: 'hold' }), king = role('約雅敬', [3.2, 5.4], { pose: 'sit', z: -1.5 }), reader = role('猶底', [0.2, -0.2], { pose: 'side' }), scroll = thing('openscroll', [0.4, 0.2], -0.3, { scale: 0.26, y: 1.36 }), pleaders = folk(['officer', [4.3, 7.4], -0.9, 'azure'], ['scribe', [5, 8.8], -1, 'sky']); pleaders.forEach(person => person.face('side', true)); await arrive(CENTRE, '走進過冬的房屋');
  const cut = delay => later(delay, () => { const strip = thing('scrollstrip', [0.6, 0.6], -0.2, { scale: 0.5, y: 2 }); play('crack'); bg(tween(1.3, t => { strip.p.x = lerp(at(0.6, 0.6), room.pan.p.x, t); strip.p.y = 2 + Math.sin(t * Math.PI) * 1.2 + t * 0.2; strip.mesh.rotation.z = t * 2.4; }).then(() => { play('fire'); room.flame.k = 1.7; glint(room.pan.p.x, 2.6, -0.3, '#ffb060', 34); later(0.6, () => { room.flame.k = 1; }); strip.hide(0.5); })); });
  await tell(20, 22, { '進院見王': 'step', '打發猶底': () => { reader.named(2.2); play('horn'); }, '過冬的房屋': () => { king.named(2.4); snowfall({ width: 10, centre: at(-3, -8), high: 6 }); play('wind'); }, '燒著的火': 'fire' });
  await tell(23, 24, { '念了三四篇': () => { reader.face('down'); play('scribble'); }, '割破': () => { cut(0); cut(1.7); cut(3.4); }, '燒盡了': () => { cut(0); later(1.4, () => { scroll.hide(0.8); setMood('silent'); }); play('low'); }, '都不懼怕': () => { king.face('sit'); play('breath'); } });
  await tell(25, 26, { '懇求王': () => { pleaders.forEach(person => person.face('bow')); play('flute'); }, '他卻不聽': 'thud', '去捉拿': 'drum', '將他們隱藏': () => { heaven(at(-1.4, -4), { rest: 0.4 }).pulse(7); play('light'); } }, { endHold: 3.2 }); await close();
}

async function takeAnotherScroll() {
  // 火可以燒掉紙，燒不掉上帝的話。耶利米又拿了一卷新的書，從第一行開始，再說一次；巴錄從第一行開始，再寫一次。最後，還多寫了好多
  insideTheCave({ mouth: at(-3, -7), mood: 'strings', warm: at(3.4, 6), light: 0.9 }); const prophet = role('耶利米', [1.2, 1.4], { pose: 'side', z: -0.7 }), scribe = role('巴錄', [2.4, 3.6], { pose: 'side', left: true, z: -0.7 }), light = heaven(at(1.8, 2.5), { rest: 0.3 }); lampOn([3.4, 5.6], -0.9, { lit: true, main: true }); await arrive(CENTRE, '走進他們躲藏的地方');
  await tell(27, 29, { '王燒了書卷': () => { play('low'); prophet.face('glum'); }, '你再取一卷': () => { light.pulse(8); prophet.face('up'); scribe.face('up'); play('light'); }, '寫在其上。': 'scribble', '你為甚麼': 'breath' });
  await tell(30, 32, { '沒有人坐在大衛': () => { play('thunder'); quake(0.12); }, '一切災禍': 'low', '又取一書卷': () => { scribe.face('dig'); play('scribble'); scrollLine(36, { spot: [-0.4, -2.4], z: -1.6 }); }, '就從耶利米': () => { words(prophet, scribe, 'good', { count: 40, seconds: 2.6 }); }, '另外又添了': () => { for (let i = 0; i < 5; i++) later(i * 0.4, () => { play('scribble'); glint(at(-0.4, -2.4) + (i - 2) * 0.3, 2.6, -1.4, '#ffe48c', 16); }); light.pulse(9); play('harp'); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [takeAScroll, readOnTheFastDay, sitDownAndReadToUs, thrownIntoTheBrazier, takeAnotherScroll];
