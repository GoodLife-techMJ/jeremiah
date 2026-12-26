# 耶利米書：泥在窯匠的手中

走進耶利米書的像素體驗遊戲（HD-2D 風格）。你是一位旅人，跟著先知耶利米，走過亞拿突的杏樹、窯匠的家、耶路撒冷的城門，走進有淤泥的牢獄，一直走到巴比倫和埃及的河邊。做壞的泥重新做成器皿，王把書卷割破丟進火盆，朋友用舊布和繩子把人拉出泥坑，買地的契約封進瓦罐，新的約寫在心上。第一章，巴錄的書卷上只有一行字；每走完一章，就多寫一行，五十二章，五十二行，最後整卷發亮。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/jeremiah/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)、[歷代志上](https://goodlife-techmj.github.io/1-chronicles/)、[歷代志下](https://goodlife-techmj.github.io/2-chronicles/)、[以斯拉記](https://goodlife-techmj.github.io/ezra/)、[尼希米記](https://goodlife-techmj.github.io/nehemiah/)、[以斯帖記](https://goodlife-techmj.github.io/esther/)、[約伯記](https://goodlife-techmj.github.io/job/)、[詩篇](https://goodlife-techmj.github.io/psalms/)、[箴言](https://goodlife-techmj.github.io/proverbs/)、[傳道書](https://goodlife-techmj.github.io/ecclesiastes/)、[雅歌](https://goodlife-techmj.github.io/song-of-songs/)、[以賽亞書](https://goodlife-techmj.github.io/isaiah/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 已經做好的

全卷 52 章、1364 節都走得到。

- 第一章「杏樹枝」
- 第二章「活水的泉源」
- 第三章「回來吧」
- 第四章「空虛混沌的地」
- 第五章「尋找一個人」
- 第六章「訪問古道」
- 第七章「殿的門口」
- 第八章「基列的乳香」
- 第九章「淚的泉源」
- 第十章「永遠的王」
- 第十一章「這約的話」
- 第十二章「與馬賽跑」
- 第十三章「麻布腰帶」
- 第十四章「乾旱的時候」
- 第十五章「當食物吃了」
- 第十六章「一個人的家」
- 第十七章「栽於水旁的樹」
- 第十八章「窯匠的家」
- 第十九章「打碎的瓦瓶」
- 第二十章「骨中的火」
- 第二十一章「兩條路」
- 第二十二章「施行公平公義」
- 第二十三章「公義的苗裔」
- 第二十四章「兩筐無花果」
- 第二十五章「七十年」
- 第二十六章「一字不可刪減」
- 第二十七章「頸項上的軛」
- 第二十八章「木軛和鐵軛」
- 第二十九章「給被擄的信」
- 第三十章「醫好你的傷痕」
- 第三十一章「寫在心上」
- 第三十二章「買一塊地」
- 第三十三章「又大又難的事」
- 第三十四章「放了又抓回來」
- 第三十五章「利甲族的人」
- 第三十六章「燒掉的書卷」
- 第三十七章「每天一個餅」
- 第三十八章「淤泥裡的繩子」
- 第三十九章「城破的那一天」
- 第四十章「留在民中」
- 第四十一章「米斯巴的血」
- 第四十二章「求你為我們問」
- 第四十三章「藏在灰泥裡」
- 第四十四章「誰的話立得住」
- 第四十五章「給巴錄的話」
- 第四十六章「尼羅河的水」
- 第四十七章「非利士的海邊」
- 第四十八章「為摩押哀哭」
- 第四十九章「五個國家」
- 第五十章「要回錫安」
- 第五十一章「沉到河底」
- 第五十二章「抬起頭來」

## 帶學生讀之前

這卷書有很多眼淚，說到戰爭、饑荒和耶路撒冷被攻破。經文照原樣呈現，畫面只用影子、煙、空了的房子、遠去的背影來表現，沒有殺人和受刑的畫面，也不畫出上帝的樣子，只有光、雲和聲音。比較沉重的章節，開始前會先提醒。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/jeremiahstage.js`：每章多寫一行字的書卷、從北方來的馬隊、窯匠的家、護衛兵的院子、有淤泥的牢獄、過冬的房屋、從天上飛下來的大鷹
- `js/jeremiahthings.js`：杏樹枝、裂開的池子、轉輪上的泥、兩筐無花果、木軛、裝契約的瓦器、火盆、忿怒的杯、折斷的大錘、綁著石頭的書
- `js/isaiahlands.js`、`js/isaiahstage.js`：從《以賽亞書》借來的尼羅河、法老的王宮、巴比倫的河邊、大旗
- `js/kingdom.js`、`elah.js`、`wild.js`：人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
