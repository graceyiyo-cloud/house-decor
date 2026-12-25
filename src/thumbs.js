// 選單小圖：一組一張拼圖 img/t-<組>.webp，每列 4 格。用 tools/thumbs.mjs 重拍，順序由這裡決定
import { ITEMS } from './items.js';
import { OPENINGS } from './openings.js';

export const SHEETS = { rail: ['wall', 'half', 'rail', 'glass', 'iron', 'fence', 'hedge'], roof: ['hip', 'gx', 'gz', 'steep', 'flat'] }, COLS = 4;
for (const L of [ITEMS, OPENINGS]) for (const k in L) (SHEETS[L[k].g] ||= []).push(k);
export const RAILC = { hedge: '#8fa983', iron: '#55534f', glass: '#cdb59a' };
export function sprite(g, k) {
  const i = SHEETS[g].indexOf(k), rows = Math.ceil(SHEETS[g].length / COLS); if (i < 0) return '';
  return `<i class="sp" style="background:url(img/t-${g}.webp) ${(i % COLS) / (COLS - 1) * 100}% ${rows > 1 ? Math.floor(i / COLS) / (rows - 1) * 100 : 0}%/${COLS * 100}% ${rows * 100}%"></i>`;
}
