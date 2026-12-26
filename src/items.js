// 家具與庭院物件的清單，造型在 models/ 裡。原點在中心、背面朝 -z、正面朝 +z，單位公尺
// top：可放小物的桌面高度　small：會自動放到桌面上　wall：掛牆　light：夜晚會亮的高度
import * as living from './models/living.js';
import * as kitchen from './models/kitchen.js';
import * as study from './models/study.js';
import * as deco from './models/deco.js';
import * as garden from './models/garden.js';
import * as yard from './models/yard.js';
import { STYLES } from './styles/index.js';

export const ITEMS = {
  // 客廳
  sofa1: { n: '單人沙發', g: 'living', w: 0.95, d: 0.85, c: '#a9bba0', b: living.sofa(0.95) },
  sofa2: { n: '雙人沙發', g: 'living', w: 1.7, d: 0.85, c: '#a9c0cb', b: living.sofa(1.7) },
  sofa3: { n: '三人沙發', g: 'living', w: 2.35, d: 0.85, c: '#e3bdb8', b: living.sofa(2.35) },
  sofaL: { n: 'L 型沙發', g: 'living', w: 2.4, d: 1.7, c: '#cdb59a', b: living.sofaL },
  egg: { n: '蛋殼椅', g: 'living', w: 0.8, d: 0.8, c: '#ebd59b', b: living.egg },
  pouf: { n: '懶骨頭', g: 'living', w: 0.7, d: 0.7, c: '#bdb2cb', b: living.pouf },
  coffee: { n: '圓茶几', g: 'living', w: 0.9, d: 0.9, c: '#cda780', top: 0.4, b: living.coffee },
  coffee2: { n: '長茶几', g: 'living', w: 1.2, d: 0.6, c: '#b98f68', top: 0.4, b: living.coffee2 },
  tv: { n: '電視櫃', g: 'living', w: 1.8, d: 0.42, c: '#cda780', b: living.tv },
  shelf: { n: '書櫃', g: 'living', w: 1, d: 0.32, c: '#cda780', b: living.shelf },
  fire: { n: '壁爐', g: 'living', w: 1.4, d: 0.45, c: '#f7f3ec', top: 1.12, light: 0.5, b: living.fire },
  piano: { n: '鋼琴', g: 'living', w: 1.45, d: 0.65, c: '#7d5e48', top: 1.15, b: living.piano },
  rug: { n: '方地毯', g: 'living', w: 2.4, d: 1.6, c: '#e6d8c3', flat: 1, b: living.rug },
  rug2: { n: '圓地毯', g: 'living', w: 2, d: 2, c: '#e3bdb8', flat: 1, b: living.rug2 },
  // 臥室
  bed1: { n: '單人床', g: 'bed', w: 1.1, d: 2.05, c: '#a9c0cb', b: living.bed(1.1) },
  bed2: { n: '雙人床', g: 'bed', w: 1.7, d: 2.05, c: '#a9bba0', b: living.bed(1.7, 1) },
  canopy: { n: '紗帳床', g: 'bed', w: 1.7, d: 2.05, c: '#e3bdb8', b: living.canopy },
  bunk: { n: '上下舖', g: 'bed', w: 1.1, d: 2.05, c: '#ebd59b', b: living.bunk },
  night: { n: '床頭櫃', g: 'bed', w: 0.48, d: 0.42, c: '#cda780', top: 0.5, b: living.night },
  ward: { n: '衣櫃', g: 'bed', w: 1.4, d: 0.6, c: '#e6d8c3', b: living.ward },
  dresser: { n: '梳妝台', g: 'bed', w: 1, d: 0.45, c: '#f7f3ec', top: 0.74, b: living.dresser },
  drawer: { n: '斗櫃', g: 'bed', w: 1, d: 0.45, c: '#a9c0cb', top: 0.92, b: living.drawer },
  crib: { n: '嬰兒床', g: 'bed', w: 0.75, d: 1.25, c: '#ebd59b', b: living.crib },
  // 廚房餐廳
  counter: { n: '流理台', g: 'kitchen', w: 1, d: 0.62, c: '#a9bba0', top: 0.89, b: kitchen.counter },
  sink: { n: '水槽', g: 'kitchen', w: 1, d: 0.62, c: '#a9bba0', b: kitchen.sink },
  stove: { n: '瓦斯爐', g: 'kitchen', w: 1, d: 0.62, c: '#a9bba0', b: kitchen.stove },
  oven: { n: '烤箱', g: 'kitchen', w: 0.7, d: 0.62, c: '#f7f3ec', top: 0.9, b: kitchen.oven },
  fridge: { n: '冰箱', g: 'kitchen', w: 0.75, d: 0.68, c: '#a9c0cb', b: kitchen.fridge },
  island: { n: '中島', g: 'kitchen', w: 1.8, d: 0.85, c: '#e6d8c3', top: 0.95, b: kitchen.island },
  dine: { n: '長餐桌', g: 'kitchen', w: 1.7, d: 0.85, c: '#cda780', top: 0.74, b: kitchen.table(1.7, 0.85) },
  round: { n: '圓餐桌', g: 'kitchen', w: 1.15, d: 1.15, c: '#f7f3ec', top: 0.74, b: kitchen.round },
  chair: { n: '餐椅', g: 'kitchen', w: 0.48, d: 0.48, c: '#ebd59b', b: kitchen.chair },
  stool: { n: '吧台椅', g: 'kitchen', w: 0.4, d: 0.4, c: '#c98f8a', b: kitchen.stool },
  cup: { n: '吊櫃', g: 'kitchen', w: 1, d: 0.35, c: '#a9bba0', wall: 1.5, b: kitchen.cup },
  hood: { n: '抽油煙機', g: 'kitchen', w: 0.8, d: 0.45, c: '#f7f3ec', wall: 1.55, b: kitchen.hood },
  // 衛浴
  tub: { n: '浴缸', g: 'bath', w: 1.7, d: 0.8, c: '#f7f3ec', b: kitchen.tub },
  shower: { n: '淋浴間', g: 'bath', w: 1, d: 1, c: '#e6d8c3', b: kitchen.shower },
  toilet: { n: '馬桶', g: 'bath', w: 0.42, d: 0.7, c: '#f7f3ec', b: kitchen.toilet },
  basin: { n: '洗手台', g: 'bath', w: 0.8, d: 0.5, c: '#cda780', b: kitchen.basin },
  wash: { n: '洗衣機', g: 'bath', w: 0.62, d: 0.6, c: '#f7f3ec', top: 0.86, b: kitchen.wash },
  towel: { n: '毛巾架', g: 'bath', w: 0.7, d: 0.12, c: '#e3bdb8', wall: 1.1, b: kitchen.towel },
  // 書房
  desk: { n: '書桌', g: 'study', w: 1.3, d: 0.6, c: '#cda780', top: 0.74, b: study.desk },
  pc: { n: '電腦桌', g: 'study', w: 1.4, d: 0.65, c: '#f7f3ec', b: study.pc },
  ochair: { n: '辦公椅', g: 'study', w: 0.6, d: 0.6, c: '#6f8a72', b: study.ochair },
  lowshelf: { n: '矮書櫃', g: 'study', w: 1.2, d: 0.34, c: '#cda780', top: 0.82, b: study.lowshelf },
  easel: { n: '畫架', g: 'study', w: 0.7, d: 0.6, c: '#a9c0cb', b: study.easel },
  globe: { n: '地球儀', g: 'study', w: 0.25, d: 0.25, c: '#a9c0cb', small: 1, b: study.globe },
  laptop: { n: '筆電', g: 'study', w: 0.36, d: 0.28, c: '#b9b7b2', small: 1, b: study.laptop },
  books: { n: '一疊書', g: 'study', w: 0.28, d: 0.22, c: '#c98f8a', small: 1, b: study.book },
  // 童趣寵物
  cat: { n: '貓咪', g: 'kids', w: 0.35, d: 0.5, c: '#e6d8c3', small: 1, b: study.cat },
  dog: { n: '小狗', g: 'kids', w: 0.35, d: 0.6, c: '#cda780', b: study.dog },
  bunny: { n: '兔子', g: 'kids', w: 0.28, d: 0.36, c: '#f7f3ec', small: 1, b: study.bunny },
  cattree: { n: '貓跳台', g: 'kids', w: 0.7, d: 0.55, c: '#cdb59a', b: study.cattree },
  petbed: { n: '寵物窩', g: 'kids', w: 0.7, d: 0.7, c: '#a9c0cb', b: study.petbed },
  teddy: { n: '大熊', g: 'kids', w: 0.6, d: 0.6, c: '#cda780', b: study.teddy },
  teepee: { n: '小帳篷', g: 'kids', w: 1.2, d: 1.2, c: '#f7f3ec', b: study.teepee },
  blocks: { n: '積木', g: 'kids', w: 0.5, d: 0.4, c: '#ebd59b', b: study.blocks },
  horse: { n: '搖搖馬', g: 'kids', w: 0.4, d: 0.9, c: '#e3bdb8', b: study.horse },
  // 裝飾
  lamp: { n: '落地燈', g: 'deco', w: 0.42, d: 0.42, c: '#f7f3ec', light: 1.45, b: deco.lamp },
  tlamp: { n: '桌燈', g: 'deco', w: 0.26, d: 0.26, c: '#a9bba0', small: 1, light: 0.35, b: deco.tlamp },
  pend: { n: '吊燈', g: 'deco', w: 0.45, d: 0.45, c: '#cfa85a', hang: 1.75, light: 0, b: deco.pend },
  pend2: { n: '紙燈籠', g: 'deco', w: 0.55, d: 0.55, c: '#f7f3ec', hang: 1.75, light: 0, b: deco.pend2 },
  plant: { n: '龜背芋', g: 'deco', w: 0.7, d: 0.7, c: '#f7f3ec', b: deco.plant },
  fig: { n: '小樹盆栽', g: 'deco', w: 0.6, d: 0.6, c: '#d9b59c', b: deco.fig },
  cactus: { n: '仙人掌', g: 'deco', w: 0.2, d: 0.2, c: '#d9b59c', small: 1, b: deco.cactus },
  vase: { n: '花瓶', g: 'deco', w: 0.25, d: 0.25, c: '#a9c0cb', small: 1, b: deco.vase },
  candle: { n: '蠟燭', g: 'deco', w: 0.2, d: 0.2, c: '#f7f3ec', small: 1, light: 0.2, b: deco.candle },
  tea: { n: '茶具', g: 'deco', w: 0.4, d: 0.3, c: '#a9bba0', small: 1, b: deco.tea },
  cake: { n: '草莓蛋糕', g: 'deco', w: 0.3, d: 0.3, c: '#f7f3ec', small: 1, b: deco.cake },
  fruit: { n: '水果盤', g: 'deco', w: 0.32, d: 0.32, c: '#cda780', small: 1, b: deco.fruit },
  record: { n: '唱盤', g: 'deco', w: 0.42, d: 0.34, c: '#b98f68', small: 1, b: deco.record },
  paint1: { n: '風景畫', g: 'wallart', w: 0.8, d: 0.05, c: '#cda780', wall: 1.15, b: deco.paint1 },
  paint2: { n: '三連畫', g: 'wallart', w: 1.3, d: 0.05, c: '#f7f3ec', wall: 1.2, b: deco.paint2 },
  photo: { n: '照片牆', g: 'wallart', w: 1, d: 0.05, c: '#b98f68', wall: 1.1, b: deco.photo },
  mirror: { n: '圓鏡', g: 'wallart', w: 0.7, d: 0.05, c: '#cda780', wall: 1.15, b: deco.mirror },
  clock: { n: '時鐘', g: 'wallart', w: 0.4, d: 0.05, c: '#6f8a72', wall: 1.65, b: deco.clock },
  wshelf: { n: '層板', g: 'wallart', w: 1, d: 0.25, c: '#cda780', wall: 1.35, b: deco.wshelf },
  curtain: { n: '窗簾', g: 'wallart', w: 1.5, d: 0.15, c: '#e3bdb8', wall: 0.12, b: deco.curtain },
  wlamp: { n: '壁燈', g: 'wallart', w: 0.2, d: 0.25, c: '#cfa85a', wall: 1.55, light: 0.1, b: deco.wlamp },
  ac: { n: '冷氣', g: 'wallart', w: 0.9, d: 0.25, c: '#f7f3ec', wall: 2.05, b: deco.ac },
  garland: { n: '小旗串', g: 'wallart', w: 1.8, d: 0.05, c: '#ebd59b', wall: 1.7, b: deco.garland },
  // 節慶
  xmas: { n: '聖誕樹', g: 'fest', w: 1.1, d: 1.1, c: '#6f8a72', light: 1, b: deco.xmas },
  gift: { n: '禮物', g: 'fest', w: 0.6, d: 0.45, c: '#c98f8a', b: deco.gift },
  wreath: { n: '花圈', g: 'fest', w: 0.5, d: 0.1, c: '#6f8a72', wall: 1.35, b: deco.wreath },
  snowman: { n: '雪人', g: 'fest', w: 0.7, d: 0.7, c: '#c98f8a', b: deco.snowman },
  pumpkin: { n: '南瓜燈', g: 'fest', w: 0.4, d: 0.4, c: '#dba36c', small: 1, light: 0.2, b: deco.pumpkin },
  // 庭院：植物
  tree: { n: '大樹', g: 'green', w: 1.5, d: 1.5, c: '#a3b88c', b: garden.tree },
  cherry: { n: '櫻花樹', g: 'green', w: 1.5, d: 1.5, c: '#ecc9c8', b: garden.cherry },
  apple: { n: '蘋果樹', g: 'green', w: 1.5, d: 1.5, c: '#8fa983', b: garden.apple },
  pine: { n: '松樹', g: 'green', w: 1.3, d: 1.3, c: '#7f9a83', b: garden.pine },
  palm: { n: '椰子樹', g: 'green', w: 1.4, d: 1.4, c: '#9db382', b: garden.palm },
  bush: { n: '灌木', g: 'green', w: 0.9, d: 0.7, c: '#9db38a', b: garden.bush },
  topiary: { n: '圓球樹', g: 'green', w: 0.55, d: 0.55, c: '#8fa983', b: garden.topiary },
  tulip: { n: '鬱金香', g: 'green', w: 0.9, d: 0.5, c: '#e3aeb0', b: garden.tulip },
  daisy: { n: '小雛菊', g: 'green', w: 0.8, d: 0.6, c: '#fbf9f3', b: garden.daisy },
  sunf: { n: '向日葵', g: 'green', w: 0.9, d: 0.4, c: '#ebc868', b: garden.sunf },
  lav: { n: '薰衣草', g: 'green', w: 0.9, d: 0.5, c: '#b3a5c9', b: garden.lav },
  bedf: { n: '花圃', g: 'green', w: 1.4, d: 0.5, c: '#b98f68', b: garden.bedf },
  veg: { n: '菜園', g: 'green', w: 1.4, d: 0.9, c: '#b98f68', b: garden.veg },
  rock: { n: '石頭', g: 'green', w: 0.8, d: 0.6, c: '#c2beb6', b: garden.rock },
  // 庭院：設施
  bench: { n: '長椅', g: 'yard', w: 1.4, d: 0.55, c: '#b98f68', b: yard.bench },
  parasol: { n: '陽傘桌椅', g: 'yard', w: 1.9, d: 1.9, c: '#e3bdb8', b: yard.parasol },
  lounge: { n: '躺椅', g: 'yard', w: 0.7, d: 1.8, c: '#a9c0cb', b: yard.lounge },
  swing: { n: '鞦韆', g: 'yard', w: 1.9, d: 1.1, c: '#cda780', b: yard.swing },
  slide: { n: '溜滑梯', g: 'yard', w: 0.75, d: 2.3, c: '#ebd59b', b: yard.slide },
  slamp: { n: '庭園燈', g: 'yard', w: 0.35, d: 0.35, c: '#6f8a72', light: 1.9, b: yard.slamp },
  pathl: { n: '小地燈', g: 'yard', w: 0.2, d: 0.2, c: '#55534f', light: 0.35, b: yard.pathl },
  mail: { n: '信箱', g: 'yard', w: 0.3, d: 0.45, c: '#c98f8a', b: yard.mail },
  fount: { n: '噴水池', g: 'yard', w: 1.8, d: 1.8, c: '#d8d4cb', b: yard.fount },
  pool: { n: '泳池', g: 'yard', w: 3.6, d: 2.2, c: '#f7f3ec', b: yard.pool },
  bbq: { n: '烤肉架', g: 'yard', w: 0.8, d: 0.55, c: '#c98f8a', b: yard.bbq },
  camp: { n: '營火', g: 'yard', w: 0.8, d: 0.8, c: '#c2beb6', light: 0.5, b: yard.camp },
  doghouse: { n: '狗屋', g: 'yard', w: 0.9, d: 1, c: '#c98f8a', b: yard.doghouse },
  car: { n: '小車', g: 'yard', w: 1.7, d: 3.3, c: '#a9c0cb', b: yard.car },
  bike: { n: '腳踏車', g: 'yard', w: 0.5, d: 1.6, c: '#a9bba0', b: yard.bike },
  laundry: { n: '曬衣架', g: 'yard', w: 1.7, d: 0.5, c: '#e3bdb8', b: yard.laundry },
  gtent: { n: '露營帳', g: 'yard', w: 2, d: 2, c: '#cfc39a', light: 0.6, b: yard.gtent },
  arch: { n: '花拱門', g: 'yard', w: 1.4, d: 0.5, c: '#e3bdb8', b: yard.arch },
  awning: { n: '遮陽棚', g: 'yard', w: 1.6, d: 0.8, c: '#a9bba0', wall: 2.05, b: yard.awning },
  plate: { n: '木招牌', g: 'yard', w: 0.8, d: 0.08, c: '#b98f68', wall: 1.75, b: yard.plate },
  // 結構
  stair: { n: '樓梯', g: 'struct', w: 1, d: 3, c: '#cda780', stair: 1, b: yard.stair },
  pillar: { n: '柱子', g: 'struct', w: 0.35, d: 0.35, c: '#f7f3ec', b: yard.pillar },
};

// v：可以選的款式，第 0 款是原本的樣子
for (const k in ITEMS) ITEMS[k].v = [['經典', ITEMS[k].b], ...(STYLES[k] || [])];
export const styleOf = (it) => ITEMS[it.t].v[it.v] || ITEMS[it.t].v[0];

export const GROUPS = {
  indoor: [['living', '客廳'], ['bed', '臥室'], ['kitchen', '餐廚'], ['bath', '衛浴'], ['study', '書房'], ['kids', '童趣寵物'], ['deco', '燈與小物'], ['wallart', '牆飾'], ['fest', '節慶']],
  garden: [['green', '植栽'], ['yard', '設施']],
};
