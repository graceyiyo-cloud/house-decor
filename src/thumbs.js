// 選單小圖：一組一張拼圖，每列 4 格。img/t-<組>.webp 是品項，img/s-<組>.webp 是同一品項的其他樣式。用 tools/thumbs.mjs 重拍，順序由這裡決定
import { ITEMS } from './items.js';
import { OPENINGS } from './openings.js';

export const SHEETS = { rail: ['wall', 'half', 'rail', 'glass', 'iron', 'fence', 'hedge'], roof: ['hip', 'gx', 'gz', 'steep', 'flat'] }, STYLED = {}, COLS = 4;
for (const L of [ITEMS, OPENINGS]) for (const k in L) (SHEETS[L[k].g] ||= []).push(k);
for (const k in ITEMS) ITEMS[k].v.forEach((_, v) => v && (STYLED[ITEMS[k].g] ||= []).push(k + ':' + v));
export const RAILC = { hedge: '#8fa983', iron: '#55534f', glass: '#cdb59a' };
const cell = (file, l, k) => {
  const i = l.indexOf(k), rows = Math.ceil(l.length / COLS); if (i < 0) return '';
  return `<i class="sp" style="background:url(img/${file}.webp) ${(i % COLS) / (COLS - 1) * 100}% ${rows > 1 ? Math.floor(i / COLS) / (rows - 1) * 100 : 0}%/${COLS * 100}% ${rows * 100}%"></i>`;
};
export const sprite = (g, k) => cell('t-' + g, SHEETS[g], k);
const got = new Set();
export function preload(g) { if (STYLED[g] && !got.has(g)) { got.add(g); new Image().src = `img/s-${g}.webp`; } } // 打開目錄時先載好，選了家具就看得到樣式
export const styled = (t, v) => (v ? cell('s-' + ITEMS[t].g, STYLED[ITEMS[t].g], t + ':' + v) : sprite(ITEMS[t].g, t));
