// 這一卷書的基本資料：書名、存檔名稱、封面經文
export const BOOK = {
  id: 'jeremiah', // 和目錄 books.js、網址用同一個代號
  name: '耶利米書',
  chapterCount: 52,
  saveKey: 'jeremiah-journey',
  cover: { text: '泥在窯匠的手中怎樣，你們在我的手中也怎樣。', ref: '耶利米書 18:6' }, // 信望愛站 FHL和合本
  closing: '耶利米書五十二章，到這裡走完了',
};
// 五十二章照內容分成五段，章節頁先選哪一段
export const SECTIONS = [['呼喚', 1, 10], ['眼淚', 11, 20], ['盼望', 21, 33], ['城破', 34, 45], ['列國', 46, 52]].map(([name, first, last]) => ({ name, first, last }));
