// 耶利米書登記表（由建置工具產生）：一章 = 一份經文檔 scriptureNN.js ＋ 一份劇本檔 chNN.js
import './cast.js';
import './wares.js';
import './props.js';
import './relics.js';
import './regalia.js';
import './elah.js';
import './wild.js';
import './citadel.js';
import './temple.js';
import './prophets.js';
import './choir.js';
import './persia.js';

import './wildlife.js';
import './ashheap.js';
import './wonders.js';
import './psaltery.js';
import './psalmland.js';
import './psalmthings.js';
import './psalmstage.js';
import './psalmstories.js';
import './psalmseasons.js';
import './psalmroads.js';
import './proverbthings.js';
import './preacherthings.js';
import './gardenthings.js';
import './isaiahthings.js';
import './jeremiahthings.js';
import * as text1 from './scripture01.js';
import { SCENES as scenes1 } from './ch01.js';
import * as text2 from './scripture02.js';
import { SCENES as scenes2 } from './ch02.js';
import * as text3 from './scripture03.js';
import { SCENES as scenes3 } from './ch03.js';
import * as text4 from './scripture04.js';
import { SCENES as scenes4 } from './ch04.js';
import * as text5 from './scripture05.js';
import { SCENES as scenes5 } from './ch05.js';
import * as text6 from './scripture06.js';
import { SCENES as scenes6 } from './ch06.js';
import * as text7 from './scripture07.js';
import { SCENES as scenes7 } from './ch07.js';
import * as text8 from './scripture08.js';
import { SCENES as scenes8 } from './ch08.js';
import * as text9 from './scripture09.js';
import { SCENES as scenes9 } from './ch09.js';
import * as text10 from './scripture10.js';
import { SCENES as scenes10 } from './ch10.js';
import * as text11 from './scripture11.js';
import { SCENES as scenes11 } from './ch11.js';
import * as text12 from './scripture12.js';
import { SCENES as scenes12 } from './ch12.js';
import * as text13 from './scripture13.js';
import { SCENES as scenes13 } from './ch13.js';
import * as text14 from './scripture14.js';
import { SCENES as scenes14 } from './ch14.js';
import * as text15 from './scripture15.js';
import { SCENES as scenes15 } from './ch15.js';
import * as text16 from './scripture16.js';
import { SCENES as scenes16 } from './ch16.js';
import * as text17 from './scripture17.js';
import { SCENES as scenes17 } from './ch17.js';
import * as text18 from './scripture18.js';
import { SCENES as scenes18 } from './ch18.js';
import * as text19 from './scripture19.js';
import { SCENES as scenes19 } from './ch19.js';
import * as text20 from './scripture20.js';
import { SCENES as scenes20 } from './ch20.js';
import * as text21 from './scripture21.js';
import { SCENES as scenes21 } from './ch21.js';
import * as text22 from './scripture22.js';
import { SCENES as scenes22 } from './ch22.js';
import * as text23 from './scripture23.js';
import { SCENES as scenes23 } from './ch23.js';
import * as text24 from './scripture24.js';
import { SCENES as scenes24 } from './ch24.js';
import * as text25 from './scripture25.js';
import { SCENES as scenes25 } from './ch25.js';
import * as text26 from './scripture26.js';
import { SCENES as scenes26 } from './ch26.js';
import * as text27 from './scripture27.js';
import { SCENES as scenes27 } from './ch27.js';
import * as text28 from './scripture28.js';
import { SCENES as scenes28 } from './ch28.js';
import * as text29 from './scripture29.js';
import { SCENES as scenes29 } from './ch29.js';
import * as text30 from './scripture30.js';
import { SCENES as scenes30 } from './ch30.js';
import * as text31 from './scripture31.js';
import { SCENES as scenes31 } from './ch31.js';
import * as text32 from './scripture32.js';
import { SCENES as scenes32 } from './ch32.js';
import * as text33 from './scripture33.js';
import { SCENES as scenes33 } from './ch33.js';
import * as text34 from './scripture34.js';
import { SCENES as scenes34 } from './ch34.js';
import * as text35 from './scripture35.js';
import { SCENES as scenes35 } from './ch35.js';
import * as text36 from './scripture36.js';
import { SCENES as scenes36 } from './ch36.js';
import * as text37 from './scripture37.js';
import { SCENES as scenes37 } from './ch37.js';
import * as text38 from './scripture38.js';
import { SCENES as scenes38 } from './ch38.js';
import * as text39 from './scripture39.js';
import { SCENES as scenes39 } from './ch39.js';
import * as text40 from './scripture40.js';
import { SCENES as scenes40 } from './ch40.js';
import * as text41 from './scripture41.js';
import { SCENES as scenes41 } from './ch41.js';
import * as text42 from './scripture42.js';
import { SCENES as scenes42 } from './ch42.js';
import * as text43 from './scripture43.js';
import { SCENES as scenes43 } from './ch43.js';
import * as text44 from './scripture44.js';
import { SCENES as scenes44 } from './ch44.js';
import * as text45 from './scripture45.js';
import { SCENES as scenes45 } from './ch45.js';
import * as text46 from './scripture46.js';
import { SCENES as scenes46 } from './ch46.js';
import * as text47 from './scripture47.js';
import { SCENES as scenes47 } from './ch47.js';
import * as text48 from './scripture48.js';
import { SCENES as scenes48 } from './ch48.js';
import * as text49 from './scripture49.js';
import { SCENES as scenes49 } from './ch49.js';
import * as text50 from './scripture50.js';
import { SCENES as scenes50 } from './ch50.js';
import * as text51 from './scripture51.js';
import { SCENES as scenes51 } from './ch51.js';
import * as text52 from './scripture52.js';
import { SCENES as scenes52 } from './ch52.js';
import { G, abortAll, bg, flash, tweenEnv } from './engine.js';
import { S, wipeUI } from './story.js';
import { BLUE, open } from './stagecraft.js';
import { input } from './hero.js';
import { SKY } from './skies.js';

const makeChapter = (text, scenes) => ({ ...text.CHAPTER, verses: text.VERSES, parts: text.PARTS, fin: SKY[text.CHAPTER.sky], scenes });
export const CHAPTERS = [
  makeChapter(text1, scenes1),
  makeChapter(text2, scenes2),
  makeChapter(text3, scenes3),
  makeChapter(text4, scenes4),
  makeChapter(text5, scenes5),
  makeChapter(text6, scenes6),
  makeChapter(text7, scenes7),
  makeChapter(text8, scenes8),
  makeChapter(text9, scenes9),
  makeChapter(text10, scenes10),
  makeChapter(text11, scenes11),
  makeChapter(text12, scenes12),
  makeChapter(text13, scenes13),
  makeChapter(text14, scenes14),
  makeChapter(text15, scenes15),
  makeChapter(text16, scenes16),
  makeChapter(text17, scenes17),
  makeChapter(text18, scenes18),
  makeChapter(text19, scenes19),
  makeChapter(text20, scenes20),
  makeChapter(text21, scenes21),
  makeChapter(text22, scenes22),
  makeChapter(text23, scenes23),
  makeChapter(text24, scenes24),
  makeChapter(text25, scenes25),
  makeChapter(text26, scenes26),
  makeChapter(text27, scenes27),
  makeChapter(text28, scenes28),
  makeChapter(text29, scenes29),
  makeChapter(text30, scenes30),
  makeChapter(text31, scenes31),
  makeChapter(text32, scenes32),
  makeChapter(text33, scenes33),
  makeChapter(text34, scenes34),
  makeChapter(text35, scenes35),
  makeChapter(text36, scenes36),
  makeChapter(text37, scenes37),
  makeChapter(text38, scenes38),
  makeChapter(text39, scenes39),
  makeChapter(text40, scenes40),
  makeChapter(text41, scenes41),
  makeChapter(text42, scenes42),
  makeChapter(text43, scenes43),
  makeChapter(text44, scenes44),
  makeChapter(text45, scenes45),
  makeChapter(text46, scenes46),
  makeChapter(text47, scenes47),
  makeChapter(text48, scenes48),
  makeChapter(text49, scenes49),
  makeChapter(text50, scenes50),
  makeChapter(text51, scenes51),
  makeChapter(text52, scenes52),
];
export const chapter = number => CHAPTERS.find(item => item.num === number);

export async function playFrom(number, part = 1) { // 從某一章的某一幕開始，走到那一章結束
  abortAll(); wipeUI(); flash.white = 0; flash.black = 1; input.lock = false; const run = G.run, current = S.ch = chapter(number), last = current.parts.length;
  try {
    for (let i = part; i <= last; i++) { S.part = i; await current.scenes[i - 1](); if (run !== G.run) return; if (i < last) G.updates.clear(); wipeUI(); }
    S.day = last + 1; S.onDay?.(S.day); S.onEnd?.(); bg(tweenEnv({ ...BLUE, rays: 0.1, ...current.fin }, 4)); await open(3);
  } catch (error) { if (typeof error !== 'symbol') throw error; }
}
